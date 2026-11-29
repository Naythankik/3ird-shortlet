import {useEffect, useState} from "react";
import {Link} from "react-router-dom";
import {FiTrash2} from "react-icons/fi";
import {toast, ToastContainer} from "react-toastify";
import wishlistService from "../../../services/wishlistService.js";
import ApartmentCard from "../../../components/ApartmentCard.jsx";
import CardSkeletons from "../../../components/ui/CardSkeletons.jsx";
import NoDataComponent from "../../../components/helpers/NoDataComponent.jsx";

const Wishlist = () => {
    const [apartments, setApartments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [removing, setRemoving] = useState(null);

    useEffect(() => {
        document.title = '3ird Shortlet | Wishlists';

        (async () => {
            try {
                const {wishlists, message} = await wishlistService.getWishlist();
                if (!wishlists) throw new Error(message || 'Could not load your wishlist');
                const saved = Array.isArray(wishlists) ? wishlists[0]?.apartments : [];
                setApartments(Array.isArray(saved) ? saved : []);
            } catch (err) {
                toast.error(err.message || String(err));
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const remove = async (id) => {
        setRemoving(id);
        try {
            const {status, data} = await wishlistService.deleteAnApartment(id);
            if (status !== 200) throw new Error(data?.message || 'Could not remove this apartment');
            setApartments((current) => current.filter((apartment) => apartment.id !== id));
            toast.success('Removed from your wishlist');
        } catch (err) {
            toast.error(err.message || String(err));
        } finally {
            setRemoving(null);
        }
    };

    return (
        <div>
            <ToastContainer />
            <header className="mb-6">
                <h1 className="text-3xl font-semibold text-brand-800">Saved places</h1>
                {!loading && <p className="mt-1 text-sm text-gray-500">{apartments.length} {apartments.length === 1 ? 'apartment' : 'apartments'}</p>}
            </header>

            {loading ? <CardSkeletons /> : apartments.length > 0 ? (
                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {apartments.map((apartment) => (
                        <li key={apartment.id} className="relative flex">
                            <ApartmentCard apartment={apartment} />
                            <button
                                type="button"
                                onClick={() => remove(apartment.id)}
                                disabled={removing === apartment.id}
                                aria-label={`Remove ${apartment.name} from your wishlist`}
                                title="Remove from wishlist"
                                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-600 shadow hover:bg-red-50 disabled:opacity-50"
                            >
                                <FiTrash2 />
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="text-center">
                    <NoDataComponent title="Nothing saved yet" description="Use the Save button on an apartment to keep it here." />
                    <Link to="/apartments" className="btn-primary mt-5">Browse apartments</Link>
                </div>
            )}
        </div>
    );
};

export default Wishlist;
