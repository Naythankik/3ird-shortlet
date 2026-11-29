import {useEffect, useState} from "react";
import {Link} from "react-router-dom";
import adminService from "../../../services/adminService.js";
import Spinner from "../../../components/Spinner.jsx";
import StatusBadge from "../../../components/ui/StatusBadge.jsx";
import {formatNaira} from "../../../utils/currency.js";
import {formatDay} from "../../../utils/booking.js";

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        document.title = '3ird Shortlet | Admin';
        adminService.getStats().then(setStats).catch((err) => setError(err.message));
    }, []);

    if (error) return <p role="alert" className="rounded-2xl bg-red-50 p-4 text-red-700">{error}</p>;
    if (!stats) return <Spinner />;

    const cards = [
        {label: 'Guests', value: stats.users.total, to: '/admin/users'},
        {label: 'Apartments', value: stats.apartments, to: '/admin/apartments'},
        {label: 'Bookings', value: stats.bookings.total},
    ];

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-semibold text-brand-800">Overview</h1>
            <dl className="grid gap-4 sm:grid-cols-3">
                {cards.map((card) => (
                    <div key={card.label} className="rounded-2xl border border-sand-200 bg-white p-5">
                        <dt className="text-sm text-gray-500">{card.label}</dt>
                        <dd className="mt-1 text-4xl font-bold text-brand-700">{Number(card.value).toLocaleString()}</dd>
                        {card.to && <Link to={card.to} className="mt-3 inline-block text-sm font-semibold text-accent-600 hover:underline">Manage {card.label.toLowerCase()}</Link>}
                    </div>
                ))}
            </dl>

            <section>
                <h2 className="mb-3 text-xl font-semibold text-brand-800">Latest bookings</h2>
                {stats.bookings.recent.length === 0 ? <p className="text-sm text-gray-500">No bookings yet.</p> : (
                    <div className="overflow-x-auto rounded-2xl border border-sand-200 bg-white">
                        <table className="w-full min-w-[36rem] text-left text-sm">
                            <thead className="bg-sand-100 text-xs uppercase tracking-wider text-gray-500">
                                <tr>{['Apartment', 'Check in', 'Check out', 'Total', 'Status'].map((h) => <th key={h} scope="col" className="px-4 py-3">{h}</th>)}</tr>
                            </thead>
                            <tbody className="divide-y divide-sand-200">
                                {stats.bookings.recent.map((booking) => (
                                    <tr key={booking.id}>
                                        <td className="px-4 py-3 font-semibold">{booking.apartment?.name || 'Deleted apartment'}</td>
                                        <td className="px-4 py-3">{formatDay(booking.checkInDate)}</td>
                                        <td className="px-4 py-3">{formatDay(booking.checkOutDate)}</td>
                                        <td className="px-4 py-3">{formatNaira(booking.totalPrice)}</td>
                                        <td className="px-4 py-3">
                                            <div className="flex gap-2"><StatusBadge value={booking.bookingStatus} /><StatusBadge type="payment" value={booking.paymentStatus} /></div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </div>
    );
};

export default AdminDashboard;
