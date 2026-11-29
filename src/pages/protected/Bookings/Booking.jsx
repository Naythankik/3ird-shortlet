import {useEffect, useState} from "react";
import {Link, useSearchParams} from "react-router-dom";
import {FiCalendar, FiMapPin, FiUsers} from "react-icons/fi";
import bookingService from "../../../services/bookingService.js";
import NoDataComponent from "../../../components/helpers/NoDataComponent.jsx";
import StatusBadge from "../../../components/ui/StatusBadge.jsx";
import {formatNaira} from "../../../utils/currency.js";
import {canPay, canReview, countNights, formatDay, paymentLink} from "../../../utils/booking.js";

const LIMIT = 15;
const finished = ['cancelled', 'completed', 'checked_out', 'no_show'];

const Booking = () => {
    const [params, setParams] = useSearchParams();
    const page = Number(params.get('page')) || 1;
    const [state, setState] = useState({bookings: [], total: 0, loading: true, error: ''});

    useEffect(() => {
        document.title = '3ird Shortlet | Bookings';
    }, []);

    useEffect(() => {
        let stale = false;
        setState((previous) => ({...previous, loading: true, error: ''}));

        (async () => {
            try {
                const {booking, meta, message} = await bookingService.getBookings(`/bookings/read?page=${page}&limit=${LIMIT}`);
                if (!meta) throw new Error(message || 'Could not load your bookings');
                // The API returns an object rather than an empty array when there are none.
                if (!stale) setState({bookings: Array.isArray(booking) ? booking : [], total: meta.total, loading: false, error: ''});
            } catch (err) {
                if (!stale) setState({bookings: [], total: 0, loading: false, error: err.message});
            }
        })();

        return () => { stale = true; };
    }, [page]);

    const {bookings, total, loading, error} = state;
    const totalPages = Math.ceil(total / LIMIT);

    return (
        <div>
            <header className="mb-6">
                <h1 className="text-3xl font-semibold text-brand-800">My bookings</h1>
                {!loading && !error && <p className="mt-1 text-sm text-gray-500">{total} {total === 1 ? 'booking' : 'bookings'}</p>}
            </header>

            {loading && (
                <div role="status" aria-label="Loading bookings" className="space-y-4">
                    {[1, 2, 3].map((i) => <div key={i} className="h-40 animate-pulse rounded-2xl bg-sand-200" />)}
                </div>
            )}

            {error && <p role="alert" className="rounded-2xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}

            {!loading && !error && bookings.length === 0 && (
                <div className="text-center">
                    <NoDataComponent title="No bookings yet" description="Your reservations will appear here." />
                    <Link to="/apartments" className="btn-primary mt-5">Browse apartments</Link>
                </div>
            )}

            {!loading && (
                <ul className="space-y-4">
                    {bookings.map((booking) => {
                        const apartment = booking.apartment || {};
                        const nights = countNights(booking);
                        return (
                            <li key={booking.id}>
                                <article className="flex flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white sm:flex-row">
                                    <img src={apartment.images?.[0]} alt="" className="h-44 w-full bg-sand-100 object-cover sm:h-auto sm:w-52" />
                                    <div className="flex min-w-0 flex-1 flex-col gap-3 p-5">
                                        <div className="flex flex-wrap items-start justify-between gap-2">
                                            <div className="min-w-0">
                                                <h2 className="text-xl font-semibold text-brand-800">{apartment.name || 'Apartment unavailable'}</h2>
                                                {apartment.address?.city && <p className="flex items-center gap-1.5 text-sm text-gray-500"><FiMapPin /> {apartment.address.city}, {apartment.address.country}</p>}
                                            </div>
                                            <div className="flex gap-2">
                                                <StatusBadge value={booking.bookingStatus} />
                                                <StatusBadge type="payment" value={booking.paymentStatus} />
                                            </div>
                                        </div>
                                        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-600">
                                            <span className="flex items-center gap-1.5"><FiCalendar /> {formatDay(booking.checkInDate)} → {formatDay(booking.checkOutDate)} ({nights} {nights === 1 ? 'night' : 'nights'})</span>
                                            <span className="flex items-center gap-1.5"><FiUsers /> {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}</span>
                                        </div>
                                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-sand-200 pt-3">
                                            <p className="text-lg font-bold">{formatNaira(booking.totalPrice)}</p>
                                            <div className="flex flex-wrap gap-2">
                                                <Link to={`/bookings/${booking.id}`} className="btn-outline !px-4 !py-2">View details</Link>
                                                {canReview(booking) && apartment.id && <Link to={`/bookings/${booking.id}`} state={{review: true}} className="btn-outline !px-4 !py-2">Leave a review</Link>}
                                                {canPay(booking) && apartment.id && <Link to={paymentLink(booking)} className="btn-accent !px-4 !py-2">Pay now</Link>}
                                                {finished.includes(booking.bookingStatus) && apartment.id && <Link to={`/apartment/${apartment.id}`} className="btn-primary !px-4 !py-2">Book again</Link>}
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            </li>
                        );
                    })}
                </ul>
            )}

            {totalPages > 1 && (
                <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-4 text-sm font-semibold">
                    <button type="button" className="btn-outline !py-2 disabled:opacity-30" disabled={page <= 1} onClick={() => setParams({page: page - 1})}>Previous</button>
                    <span>Page {page} of {totalPages}</span>
                    <button type="button" className="btn-outline !py-2 disabled:opacity-30" disabled={page >= totalPages} onClick={() => setParams({page: page + 1})}>Next</button>
                </nav>
            )}
        </div>
    );
};

export default Booking;
