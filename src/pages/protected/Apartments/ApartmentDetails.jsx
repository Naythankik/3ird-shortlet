import {Link, useParams} from "react-router-dom";
import {useCallback, useEffect, useState} from "react";
import {FiArrowLeft, FiCheck, FiHeart, FiMapPin, FiUser, FiUsers} from "react-icons/fi";
import {toast, ToastContainer} from 'react-toastify';
import apartmentService from "../../../services/apartmentService.js";
import wishlistService from "../../../services/wishlistService.js";
import Spinner from "../../../components/Spinner.jsx";
import NoDataComponent from "../../../components/helpers/NoDataComponent.jsx";
import FeatureDisplay from "../../../components/FeatureDisplay.jsx";
import BookingCard from "../../../components/BookingCard.jsx";
import Gallery from "../../../components/ui/Gallery.jsx";
import ReviewList from "../ReviewList.jsx";

const Section = ({title, children}) => (
    <section className="border-t border-sand-200 py-6">
        <h2 className="mb-4 text-xl font-semibold text-brand-800">{title}</h2>
        {children}
    </section>
);

const ApartmentDetails = () => {
    const {apartmentId} = useParams();
    const [loading, setLoading] = useState(true);
    const [apartment, setApartment] = useState(null);
    const [wishlistIds, setWishlistIds] = useState([]);

    const fetchWishlists = useCallback(async () => {
        try {
            const {wishlists} = await wishlistService.getWishlist();
            const ids = Array.isArray(wishlists)
                ? wishlists.flatMap((w) => Array.isArray(w.apartments) ? w.apartments.map((a) => a.id) : [])
                : [];
            setWishlistIds(ids);
        } catch (error) {
            console.error(error);
        }
    }, []);

    useEffect(() => {
        const fetchApartment = async () => {
            setLoading(true);
            try {
                const {apartment: data} = await apartmentService.getAnApartment(apartmentId);
                setApartment(data || null);
            } catch (err) {
                console.error(err);
                toast.error("Something went wrong");
            } finally {
                setLoading(false);
            }
        };
        fetchApartment();
        fetchWishlists();
    }, [apartmentId, fetchWishlists]);

    useEffect(() => {
        document.title = `3ird Shortlet | ${apartment?.name || 'Apartment'}`;
    }, [apartment]);

    const isWishlisted = wishlistIds.includes(apartmentId);

    const toggleWishlist = async () => {
        try {
            const {status} = isWishlisted
                ? await wishlistService.deleteAnApartment(apartmentId)
                : await wishlistService.addApartmentToWishlist(apartmentId);
            if (status === 201 || status === 200) {
                toast.success(isWishlisted ? "Apartment removed from wishlist" : "Apartment added to wishlist");
                fetchWishlists();
            } else {
                toast.error("Could not update your wishlist");
            }
        } catch (error) {
            toast.error(typeof error === 'string' ? error : "Something went wrong");
        }
    };

    if (loading) return <Spinner />;
    if (!apartment) return <NoDataComponent title="Apartment not found" description="The apartment you are looking for does not exist." />;

    const address = [apartment.address?.street, apartment.address?.city, apartment.address?.country].filter(Boolean).join(', ');
    const {host} = apartment;

    return (
        <article>
            <ToastContainer />
            <Link to="/apartments" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline">
                <FiArrowLeft /> All apartments
            </Link>

            <header className="my-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                    <h1 className="text-3xl font-semibold text-brand-800 md:text-4xl">{apartment.name}</h1>
                    <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600">
                        {address && <span className="flex items-center gap-1.5"><FiMapPin /> {address}</span>}
                        {apartment.maxGuests && <span className="flex items-center gap-1.5"><FiUsers /> Up to {apartment.maxGuests} guests</span>}
                    </p>
                </div>
                <div className="flex shrink-0 gap-3 self-start">
                    <button type="button" onClick={toggleWishlist} aria-pressed={isWishlisted} className="btn-outline">
                        <FiHeart className={isWishlisted ? 'fill-current' : ''} /> {isWishlisted ? 'Saved' : 'Save'}
                    </button>
                    {/* On small screens the booking form sits below the details. */}
                    <a href="#reserve" className="btn-accent lg:hidden">Reserve</a>
                </div>
            </header>

            <Gallery images={apartment.images || []} name={apartment.name} />

            <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
                <div>
                    {host?.firstName && (
                        <div className="flex items-center gap-3 pb-6">
                            {host.profilePicture
                                ? <img src={host.profilePicture} alt="" className="h-12 w-12 rounded-full object-cover" />
                                : <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sand-100"><FiUser /></span>}
                            <p className="font-bold">Hosted by {host.firstName}</p>
                        </div>
                    )}

                    <Section title="About this place">
                        <p className="whitespace-pre-line leading-relaxed text-gray-700">{apartment.description}</p>
                    </Section>

                    {apartment.features?.length > 0 && (
                        <Section title="What this place offers">
                            <div className="grid gap-4 sm:grid-cols-2">
                                {apartment.features.map((feature) => <FeatureDisplay key={feature} title={feature} />)}
                            </div>
                        </Section>
                    )}

                    {apartment.properties?.length > 0 && (
                        <Section title="In the apartment">
                            <dl className="grid gap-3 sm:grid-cols-2">
                                {apartment.properties.map((item) => (
                                    <div key={item.name} className="flex justify-between rounded-xl bg-sand-100 px-4 py-3 text-sm capitalize">
                                        <dt>{item.name}</dt>
                                        <dd className="font-bold">{item.quantity}</dd>
                                    </div>
                                ))}
                            </dl>
                        </Section>
                    )}

                    {apartment.rules?.length > 0 && (
                        <Section title="House rules">
                            <ul className="grid gap-3 text-sm sm:grid-cols-2">
                                {apartment.rules.map((rule) => (
                                    <li key={rule} className="flex gap-2"><FiCheck className="mt-0.5 shrink-0 text-accent-600" /> {rule}</li>
                                ))}
                            </ul>
                        </Section>
                    )}

                    <Section title="Guest reviews">
                        <ReviewList reviews={apartment.reviews} />
                    </Section>
                </div>

                <BookingCard apartment={apartment} />
            </div>
        </article>
    );
};

export default ApartmentDetails;
