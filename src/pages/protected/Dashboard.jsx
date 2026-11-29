import {useEffect, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {FiCalendar, FiHeart, FiMessageSquare, FiSearch} from "react-icons/fi";
import {toast, ToastContainer} from "react-toastify";
import apartmentService from "../../services/apartmentService.js";
import authService from "../../services/authService.js";
import ApartmentCard from "../../components/ApartmentCard.jsx";
import Carousel from "../../components/ui/Carousel.jsx";
import CardSkeletons from "../../components/ui/CardSkeletons.jsx";
import NoDataComponent from "../../components/helpers/NoDataComponent.jsx";

const sections = [
    {key: 'luxuryListing', title: 'Luxury stays'},
    {key: 'popularListings', title: 'Popular right now'},
    {key: 'specialOffers', title: 'Special offers'},
    {key: 'rareListings', title: 'Rare finds'},
];

const shortcuts = [
    {to: '/bookings', label: 'My bookings', icon: <FiCalendar />},
    {to: '/wishlists', label: 'Saved places', icon: <FiHeart />},
    {to: '/message', label: 'Messages', icon: <FiMessageSquare />},
];

const Dashboard = () => {
    const navigate = useNavigate();
    const [listings, setListings] = useState({});
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState('');
    const firstName = authService.getUser()?.split(' ')[0];

    useEffect(() => {
        document.title = '3ird Shortlet | Dashboard';

        const fetchListings = async () => {
            try {
                const {data, message} = await apartmentService.getApartments('/user/dashboard');
                if (!data) throw new Error(message || 'Failed to fetch apartments');
                setListings(data);
            } catch (err) {
                toast.error(err.message || 'Failed to fetch apartments');
            } finally {
                setLoading(false);
            }
        };
        fetchListings();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        navigate(query.trim() ? `/apartments?search=${encodeURIComponent(query.trim())}` : '/apartments');
    };

    // The API returns an object rather than an empty array when a section has no listings.
    const visible = sections.filter(({key}) => Array.isArray(listings[key]) && listings[key].length > 0);

    return (
        <>
        <ToastContainer />
        <div className="space-y-10">

            <section className="rounded-3xl bg-brand-800 px-5 py-8 text-white md:px-10 md:py-12">
                <p className="text-sm text-accent-300">{firstName ? `Welcome back, ${firstName}` : 'Welcome back'}</p>
                <h1 className="mt-1 text-3xl font-semibold md:text-4xl">Where would you like to stay?</h1>
                <form onSubmit={handleSearch} role="search" className="mt-6 flex max-w-xl flex-col gap-2 rounded-2xl bg-white p-2 sm:flex-row sm:rounded-full">
                    <label className="flex flex-1 items-center gap-3 px-3 text-gray-400">
                        <FiSearch />
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search by apartment name"
                            aria-label="Search by apartment name"
                            className="w-full bg-transparent py-2 text-sm text-ink focus:outline-none"
                        />
                    </label>
                    <button type="submit" className="btn-accent">Search</button>
                </form>
            </section>

            <nav aria-label="Shortcuts" className="grid gap-3 sm:grid-cols-3">
                {shortcuts.map((item) => (
                    <Link key={item.to} to={item.to} className="flex items-center gap-3 rounded-2xl border border-sand-200 bg-white p-4 font-semibold transition hover:border-brand-300 hover:shadow">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-lg text-brand-600">{item.icon}</span>
                        {item.label}
                    </Link>
                ))}
            </nav>

            {loading && <CardSkeletons />}

            {!loading && visible.length === 0 && (
                <NoDataComponent title="Nothing to show yet" description="New apartments will appear here." />
            )}

            {visible.map(({key, title}) => (
                <section key={key}>
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <h2 className="text-2xl font-semibold text-brand-800">{title}</h2>
                        <Link to="/apartments" className="text-sm font-semibold text-accent-600 hover:underline">View all apartments</Link>
                    </div>
                    <Carousel label={title.toLowerCase()} itemClassName="w-[85%] sm:w-[46%] lg:w-[31.5%] xl:w-[23.8%]">
                        {listings[key].map((apartment) => <ApartmentCard key={apartment.id} apartment={apartment} />)}
                    </Carousel>
                </section>
            ))}
        </div>
        </>
    );
};

export default Dashboard;
