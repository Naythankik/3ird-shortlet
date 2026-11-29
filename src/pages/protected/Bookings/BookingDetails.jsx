import {Link, useParams} from 'react-router-dom';
import {useEffect} from 'react';
import {FiArrowLeft, FiDownload, FiMapPin} from "react-icons/fi";
import {jsPDF} from "jspdf";
import Spinner from "../../../components/Spinner.jsx";
import NoDataComponent from "../../../components/helpers/NoDataComponent.jsx";
import StatusBadge from "../../../components/ui/StatusBadge.jsx";
import PriceSummary from "../../../components/ui/PriceSummary.jsx";
import CancelBooking from "../../../components/CancelBooking.jsx";
import ReviewForm from "../../../components/ReviewForm.jsx";
import useBooking from "../../../utils/useBooking.js";
import {canCancel, canPay, canReview, formatDay, paymentLink} from "../../../utils/booking.js";

const BookingDetails = () => {
    const {bookingId} = useParams();
    const {booking, loading, error, reload} = useBooking(bookingId);

    useEffect(() => {
        document.title = '3ird Shortlet | Booking Details';
    }, []);

    const downloadInvoice = () => {
        const doc = new jsPDF();

        // Title
        doc.setFontSize(20);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(40, 40, 40);
        doc.text("3ird Shortlet - Booking Invoice", 20, 25);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(12);
        doc.setTextColor(80, 80, 80);

        // Booking Info
        doc.text(`Booking ID: ${booking.id}`, 20, 45);
        doc.text(`Apartment: ${booking.apartment.name.slice(0, 40)}`, 20, 55);
        doc.text(`Check In: ${formatDay(booking.checkInDate)}`, 20, 65);
        doc.text(`Check Out: ${formatDay(booking.checkOutDate)}`, 20, 75);
        doc.text(`Guests: ${booking.guests.toLocaleString()}`, 20, 85);

        // The PDF font has no naira sign, so the invoice uses the currency code.
        const formattedPrice = `NGN ${Number(booking.totalPrice).toLocaleString("en-NG", {minimumFractionDigits: 2})}`;

        doc.text(`Total Price: ${formattedPrice}`, 20, 95);
        doc.text(`Payment Status: ${booking.paymentStatus.toUpperCase()}`, 20, 105);
        doc.text(`Booking Status: ${booking.bookingStatus.toUpperCase()}`, 20, 115);

        // Special Requests
        if (booking.specialRequests) {
            doc.text("Special Requests:", 20, 130);
            doc.setFontSize(10);
            const requests = doc.splitTextToSize(booking.specialRequests.slice(0, 300), 170);
            doc.text(requests, 20, 140);
        }

        // Footer
        doc.setFontSize(10);
        doc.setTextColor(120);
        doc.text("Thank you for booking with 3ird Shortlet!", 20, 280);
        doc.text("Visit us: www.3irdshortlet.ng", 20, 287);

        // Save as PDF
        doc.save(`invoice_${booking.apartment.name}_3ird-shortlet_${booking.apartment.id}.pdf`);
    };

    if (loading) return <Spinner />;
    if (!booking) return <NoDataComponent title="Booking not found" description={error} />;

    const apartment = booking.apartment || {};

    return (
        <article className="mx-auto max-w-5xl">
            <Link to="/bookings" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline">
                <FiArrowLeft /> My bookings
            </Link>

            <header className="my-4">
                <h1 className="text-3xl font-semibold text-brand-800">{apartment.name}</h1>
                {apartment.address?.city && <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-600"><FiMapPin /> {apartment.address.city}, {apartment.address.country}</p>}
                <div className="mt-3 flex gap-2">
                    <StatusBadge value={booking.bookingStatus} />
                    <StatusBadge type="payment" value={booking.paymentStatus} />
                </div>
            </header>

            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
                <div className="space-y-6">
                    <img src={apartment.images?.[0]} alt={apartment.name} className="h-64 w-full rounded-3xl bg-sand-100 object-cover md:h-80" />

                    <section className="rounded-2xl border border-sand-200 bg-white p-5">
                        <h2 className="mb-4 text-xl font-semibold text-brand-800">Your stay</h2>
                        <dl className="grid gap-4 text-sm sm:grid-cols-2">
                            <div><dt className="text-gray-500">Check in</dt><dd className="font-bold">{formatDay(booking.checkInDate)}</dd></div>
                            <div><dt className="text-gray-500">Check out</dt><dd className="font-bold">{formatDay(booking.checkOutDate)}</dd></div>
                            <div><dt className="text-gray-500">Guests</dt><dd className="font-bold">{booking.guests}</dd></div>
                            <div><dt className="text-gray-500">Booking ID</dt><dd className="break-all font-bold">{booking.id}</dd></div>
                        </dl>
                        {booking.specialRequests && (
                            <div className="mt-4 border-t border-sand-200 pt-4 text-sm">
                                <p className="text-gray-500">Special requests</p>
                                <p className="whitespace-pre-line">{booking.specialRequests}</p>
                            </div>
                        )}
                    </section>

                    {canReview(booking) && apartment.id && <ReviewForm apartmentId={apartment.id} />}
                </div>

                <aside className="space-y-4 rounded-2xl border border-sand-200 bg-white p-5 lg:sticky lg:top-6">
                    <h2 className="text-xl font-semibold text-brand-800">Price</h2>
                    <PriceSummary booking={booking} />
                    {canPay(booking) && <Link to={paymentLink(booking)} className="btn-accent w-full">Pay now</Link>}
                    <button type="button" onClick={downloadInvoice} className="btn-outline w-full"><FiDownload /> Download invoice</button>
                    {apartment.id && <Link to={`/apartment/${apartment.id}`} className="block text-center text-sm font-semibold text-brand-600 hover:underline">View apartment</Link>}
                    {canCancel(booking) && <CancelBooking booking={booking} onCancelled={reload} />}
                </aside>
            </div>
        </article>
    );
};

export default BookingDetails;
