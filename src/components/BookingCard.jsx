import {useState} from "react";
import {Link} from "react-router-dom";
import {addDays, differenceInCalendarDays, format, parseISO} from "date-fns";
import {toast} from "react-toastify";
import bookingService from "../services/bookingService.js";
import {formatNaira} from "../utils/currency.js";

const toInputDate = (date) => format(date, 'yyyy-MM-dd');
const dayAfter = (value) => toInputDate(addDays(parseISO(value), 1));
const inputClass = "mt-1 w-full min-w-0 rounded-xl border border-sand-200 bg-sand-50 px-3 py-2.5 text-sm font-medium normal-case tracking-normal text-ink focus:border-brand-500 focus:outline-none";
const labelClass = "block text-xs font-bold uppercase tracking-wider text-brand-700";

const BookingCard = ({apartment}) => {
    // The API requires check-in to be after the current moment.
    const tomorrow = toInputDate(addDays(new Date(), 1));

    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guests, setGuests] = useState(1);
    const [specialRequests, setSpecialRequests] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isBooked, setIsBooked] = useState(false);

    const nights = checkIn && checkOut ? Math.max(differenceInCalendarDays(parseISO(checkOut), parseISO(checkIn)), 0) : 0;
    const stayPrice = nights * Number(apartment.price);
    const cautionFee = Number(apartment.cautionFee) || 0;

    // Mirrors the API: an active discount applies to the stay, not to the caution fee.
    const {percentage, startDate, endDate} = apartment.discount || {};
    const now = new Date();
    const discount = percentage && now >= new Date(startDate) && now <= new Date(endDate)
        ? (percentage / 100) * stayPrice
        : 0;

    const handleCheckIn = (value) => {
        setCheckIn(value);
        if (value && checkOut && checkOut <= value) setCheckOut('');
    };

    const handleBooking = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setIsBooked(false);

        try {
            const result = await bookingService.createBooking(`bookings/create/${apartment.id}`, {
                guests: Number(guests),
                checkInDate: checkIn,
                checkOutDate: checkOut,
                specialRequests,
            });

            // Only a successful response includes the booking.
            if (result.booking) {
                setIsBooked(true);
                toast.success(result.message);
            } else {
                [result.message].flat().forEach((message) => toast.error(message || 'Booking failed'));
            }
        } catch (err) {
            toast.error(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const row = (label, value) => (
        <div className="flex justify-between gap-3">
            <dt className="text-gray-500">{label}</dt>
            <dd className="font-semibold">{value}</dd>
        </div>
    );

    return (
        <aside id="reserve" className="w-full scroll-mt-20 rounded-2xl border border-sand-200 bg-white p-5 shadow-lg shadow-brand-900/5 lg:sticky lg:top-6">
            <p className="text-sm text-gray-500">
                <span className="text-2xl font-bold text-brand-700">{formatNaira(apartment.price)}</span> / night
            </p>

            <form className="mt-4 space-y-3" onSubmit={handleBooking}>
                <div className="grid grid-cols-2 gap-3">
                    <label className={labelClass}>
                        Check in
                        <input type="date" value={checkIn} min={tomorrow} onChange={(e) => handleCheckIn(e.target.value)} className={inputClass} required />
                    </label>
                    <label className={labelClass}>
                        Check out
                        <input type="date" value={checkOut} min={checkIn ? dayAfter(checkIn) : dayAfter(tomorrow)} onChange={(e) => setCheckOut(e.target.value)} className={inputClass} required />
                    </label>
                </div>
                <label className={labelClass}>
                    Guests {apartment.maxGuests && `(max ${apartment.maxGuests})`}
                    <input type="number" min="1" max={apartment.maxGuests} value={guests} onChange={(e) => setGuests(e.target.value)} className={inputClass} required />
                </label>
                <label className={labelClass}>
                    Special requests
                    <textarea rows="3" value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} className={`${inputClass} resize-none`} />
                </label>
                <button type="submit" disabled={isLoading} className="btn-accent w-full disabled:opacity-60">
                    {isLoading ? 'Reserving…' : 'Reserve'}
                </button>
                {isBooked && (
                    <p role="status" className="text-center text-sm">
                        Reservation created. <Link to="/bookings" className="font-semibold text-brand-600 underline">Complete it in My bookings</Link>
                    </p>
                )}
            </form>

            <dl className="mt-5 space-y-2 border-t border-sand-200 pt-4 text-sm">
                {nights > 0 && row(`${formatNaira(apartment.price)} × ${nights} ${nights === 1 ? 'night' : 'nights'}`, formatNaira(stayPrice))}
                {discount > 0 && row(`Discount (${percentage}%)`, `− ${formatNaira(discount)}`)}
                {row('Caution fee', formatNaira(cautionFee))}
                {nights > 0
                    ? row('Total', formatNaira(stayPrice - discount + cautionFee))
                    : <p className="text-gray-500">Choose your dates to see the total.</p>}
            </dl>
        </aside>
    );
};

export default BookingCard;
