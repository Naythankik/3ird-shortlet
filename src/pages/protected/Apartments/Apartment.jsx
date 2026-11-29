import {useEffect, useState} from "react";
import {useSearchParams} from "react-router-dom";
import {FiChevronLeft, FiChevronRight, FiSearch} from "react-icons/fi";
import {toast, ToastContainer} from "react-toastify";
import apartmentService from "../../../services/apartmentService.js";
import ApartmentCard from "../../../components/ApartmentCard.jsx";
import CardSkeletons from "../../../components/ui/CardSkeletons.jsx";
import NoDataComponent from "../../../components/helpers/NoDataComponent.jsx";

// Values are the sort expressions the API passes to the database.
const sortOptions = [
    {value: '-createdAt', label: 'Newest'},
    {value: 'price', label: 'Price: low to high'},
    {value: '-price', label: 'Price: high to low'},
    {value: 'name', label: 'Name: A to Z'},
];

const pageButton = "flex h-10 min-w-10 items-center justify-center rounded-full border px-2 text-sm font-semibold transition disabled:opacity-30";

const Apartment = () => {
    // Filters live in the URL so that results can be shared and the back button works.
    const [params, setParams] = useSearchParams();
    const search = params.get('search') || '';
    const sort = params.get('sort') || '-createdAt';
    const page = Number(params.get('page')) || 1;

    const [apartments, setApartments] = useState([]);
    const [pagination, setPagination] = useState({totalPages: 1, totalItems: 0});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        document.title = '3ird Shortlet | Apartments';
    }, []);

    useEffect(() => {
        let stale = false;
        setLoading(true);

        // Debounced so that typing does not send a request for every keystroke.
        const timer = setTimeout(async () => {
            try {
                const query = new URLSearchParams({page, sortBy: sort, limit: 20, search});
                const data = await apartmentService.getApartments(`/apartments/read?${query}`);
                if (stale) return;
                if (!data.pagination) throw new Error(data.message || 'Failed to fetch apartments');
                // The API returns an object rather than an empty array when nothing matches.
                setApartments(Array.isArray(data.apartments) ? data.apartments : []);
                setPagination(data.pagination);
            } catch (err) {
                if (stale) return;
                setApartments([]);
                toast.error(err.message || 'Failed to fetch apartments');
            } finally {
                if (!stale) setLoading(false);
            }
        }, 400);

        return () => {
            stale = true;
            clearTimeout(timer);
        };
    }, [search, sort, page]);

    const update = (changes) => {
        const next = new URLSearchParams(params);
        Object.entries({page: '', ...changes}).forEach(([key, value]) => value ? next.set(key, value) : next.delete(key));
        setParams(next, {replace: !changes.page});
    };

    const {totalPages, totalItems} = pagination;
    // Show the first and last page, and the pages around the current one.
    const pages = Array.from({length: totalPages}, (_, i) => i + 1)
        .filter((n) => n === 1 || n === totalPages || Math.abs(n - page) <= 1);

    return (
        <div>
            <ToastContainer />
            <header>
                <h1 className="text-3xl font-semibold text-brand-800">Apartments</h1>
                <p className="mt-1 text-sm text-gray-500" aria-live="polite">
                    {loading ? 'Searching…' : `${totalItems || 0} ${totalItems === 1 ? 'place' : 'places'} to stay`}
                </p>
            </header>

            <div className="my-6 flex flex-col gap-3 sm:flex-row">
                <label className="flex flex-1 items-center gap-3 rounded-full border border-sand-200 bg-white px-4 text-gray-400 focus-within:border-brand-500">
                    <FiSearch />
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => update({search: e.target.value})}
                        placeholder="Search by apartment name"
                        aria-label="Search by apartment name"
                        className="w-full bg-transparent py-3 text-sm text-ink focus:outline-none"
                    />
                </label>
                <select
                    value={sort}
                    onChange={(e) => update({sort: e.target.value})}
                    aria-label="Sort apartments"
                    className="rounded-full border border-sand-200 bg-white px-4 py-3 text-sm font-semibold focus:border-brand-500 focus:outline-none"
                >
                    {sortOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
            </div>

            {loading ? <CardSkeletons count={8} /> : apartments.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {apartments.map((apartment) => <ApartmentCard key={apartment.id} apartment={apartment} />)}
                </div>
            ) : (
                <NoDataComponent title="No apartments found" description="Try a different search." />
            )}

            {totalPages > 1 && (
                <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center justify-center gap-2">
                    <button type="button" className={`${pageButton} border-sand-200 bg-white`} disabled={page <= 1} onClick={() => update({page: String(page - 1)})} aria-label="Previous page"><FiChevronLeft /></button>
                    {pages.map((n, i) => (
                        <span key={n} className="flex items-center gap-2">
                            {i > 0 && n - pages[i - 1] > 1 && <span className="text-gray-400">…</span>}
                            <button
                                type="button"
                                aria-current={n === page ? 'page' : undefined}
                                onClick={() => update({page: String(n)})}
                                className={`${pageButton} ${n === page ? 'border-brand-500 bg-brand-500 text-white' : 'border-sand-200 bg-white'}`}
                            >
                                {n}
                            </button>
                        </span>
                    ))}
                    <button type="button" className={`${pageButton} border-sand-200 bg-white`} disabled={page >= totalPages} onClick={() => update({page: String(page + 1)})} aria-label="Next page"><FiChevronRight /></button>
                </nav>
            )}
        </div>
    );
};

export default Apartment;
