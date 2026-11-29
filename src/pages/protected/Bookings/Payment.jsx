import {useEffect, useState} from "react";
import {Link, useParams, useSearchParams} from "react-router-dom";
import {FiArrowLeft, FiCheckCircle, FiLock} from "react-icons/fi";
import Spinner from "../../../components/Spinner.jsx";
import NoDataComponent from "../../../components/helpers/NoDataComponent.jsx";
import StatusBadge from "../../../components/ui/StatusBadge.jsx";
import PriceSummary from "../../../components/ui/PriceSummary.jsx";
import paymentService from "../../../services/paymentService.js";
import useBooking from "../../../utils/useBooking.js";
import {formatNaira} from "../../../utils/currency.js";
import {canPay, formatDay} from "../../../utils/booking.js";

const MAX_CHECKS = 5;
const noticeClass = "rounded-2xl p-4 text-sm";

const Payment = () => {
    const {bookingId} = useParams();
    const {booking, loading, error, reload} = useBooking(bookingId);
    // Stripe sends the guest back with ?success or ?cancel.
    const [params] = useSearchParams();
    const returned = params.has('success');
    const cancelled = params.has('cancel');

    const [submitting, setSubmitting] = useState(false);
    const [payError, setPayError] = useState('');
    const [checks, setChecks] = useState(0);

    useEffect(() => {
        document.title = '3ird Shortlet | Payment';
    }, []);

    const paid = booking?.paymentStatus === 'paid';
    const confirming = returned && booking && !paid && checks < MAX_CHECKS;

    // Stripe notifies the server separately, so the booking may take a few seconds to show as paid.
    useEffect(() => {
        if (!confirming) return;
        const timer = setTimeout(async () => {
            await reload();
            setChecks((count) => count + 1);
        }, 3000);
        return () => clearTimeout(timer);
    }, [confirming, checks, reload]);

    const pay = async () => {
        setSubmitting(true);
        setPayError('');
        try {
            const response = await paymentService.createCheckoutSession(bookingId, {
                description: `Booking for ${booking.apartment.name}`,
                currency: 'ngn',
                method: 'card',
            });
            if (!response.data?.url) {
                throw new Error([response.message].flat().filter(Boolean).join('. ') || 'Could not start checkout');
            }
            // The button stays disabled while the browser leaves for Stripe.
            window.location.href = response.data.url;
        } catch (err) {
            setPayError(err.message || 'Could not start checkout');
            setSubmitting(false);
        }
    };

    if (loading) return <Spinner />;
    if (!booking) return <NoDataComponent title="Booking not found" description={error} />;

    const apartment = booking.apartment;

    return (
        <div className="mx-auto max-w-5xl">
            <Link to={`/bookings/${booking.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline">
                <FiArrowLeft /> Booking details
            </Link>
            <h1 className="my-4 text-3xl font-semibold text-brand-800">{paid ? 'Payment complete' : 'Confirm and pay'}</h1>

            <div role="status" className="mb-5 empty:hidden">
                {paid && <p className={`${noticeClass} flex items-center gap-2 bg-brand-50 text-brand-700`}><FiCheckCircle /> We have received your payment for this booking.</p>}
                {confirming && <p className={`${noticeClass} bg-accent-50 text-accent-700`}>Confirming your payment with the server…</p>}
                {returned && !paid && !confirming && (
                    <p className={`${noticeClass} bg-accent-50 text-accent-700`}>
                        Your payment is not confirmed yet. Please do not pay again if you were charged.{' '}
                        <button type="button" onClick={() => setChecks(0)} className="font-bold underline">Check again</button>
                    </p>
                )}
                {cancelled && !paid && <p className={`${noticeClass} bg-sand-100`}>Checkout was cancelled. You can try again when you are ready.</p>}
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
                <section className="overflow-hidden rounded-2xl border border-sand-200 bg-white">
                    <img src={apartment.images?.[0]} alt={apartment.name} className="h-56 w-full bg-sand-100 object-cover" />
                    <div className="p-5">
                        <h2 className="text-xl font-semibold text-brand-800">{apartment.name}</h2>
                        <p className="text-sm text-gray-500">{[apartment.address?.city, apartment.address?.country].filter(Boolean).join(', ')}</p>
                        <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-sand-200 pt-4 text-sm sm:grid-cols-3">
                            <div><dt className="text-gray-500">Check in</dt><dd className="font-bold">{formatDay(booking.checkInDate)}</dd></div>
                            <div><dt className="text-gray-500">Check out</dt><dd className="font-bold">{formatDay(booking.checkOutDate)}</dd></div>
                            <div><dt className="text-gray-500">Guests</dt><dd className="font-bold">{booking.guests}</dd></div>
                        </dl>
                        {apartment.rules?.length > 0 && (
                            <div className="mt-4 border-t border-sand-200 pt-4">
                                <h3 className="font-bold">House rules</h3>
                                <ul className="mt-2 list-inside list-disc text-sm text-gray-600">
                                    {apartment.rules.map((rule) => <li key={rule}>{rule}</li>)}
                                </ul>
                            </div>
                        )}
                    </div>
                </section>

                <aside className="space-y-4 rounded-2xl border border-sand-200 bg-white p-5 shadow-lg shadow-brand-900/5 lg:sticky lg:top-6">
                    <div className="flex items-center justify-between gap-2">
                        <h2 className="text-xl font-semibold text-brand-800">Summary</h2>
                        <StatusBadge type="payment" value={booking.paymentStatus} />
                    </div>
                    <PriceSummary booking={booking} />

                    {canPay(booking) && !confirming && !(returned && !paid) && (
                        <>
                            <button type="button" onClick={pay} disabled={submitting} className="btn-accent w-full disabled:opacity-60">
                                {submitting ? 'Opening checkout…' : `Pay ${formatNaira(booking.totalPrice)}`}
                            </button>
                            <p className="flex items-start gap-2 text-xs text-gray-500">
                                <FiLock className="mt-0.5 shrink-0" /> You will enter your card details on Stripe's checkout page.
                            </p>
                        </>
                    )}
                    {payError && <p role="alert" className="text-sm text-red-700">{payError}</p>}
                    {(paid || !canPay(booking)) && <Link to="/bookings" className="btn-primary w-full">Go to my bookings</Link>}
                </aside>
            </div>
        </div>
    );
};

export default Payment;
