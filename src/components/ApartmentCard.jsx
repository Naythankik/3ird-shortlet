import {useState} from "react";
import {Link} from "react-router-dom";
import {FiChevronLeft, FiChevronRight, FiMapPin, FiUsers} from "react-icons/fi";
import {formatNaira} from "../utils/currency.js";

const arrowClass = "absolute top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow transition hover:bg-white md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100";

/** Listing summary. Different endpoints return different fields, so everything is optional. */
const ApartmentCard = ({apartment}) => {
    const [index, setIndex] = useState(0);
    const images = apartment.images || [];
    const location = [apartment.address?.city, apartment.address?.country].filter(Boolean).join(', ');
    const step = (direction) => setIndex((i) => (i + direction + images.length) % images.length);
    const link = `/apartment/${apartment.id}`;

    return (
        <article className="group flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white transition hover:shadow-lg">
            <div className="relative aspect-[4/3] bg-sand-100">
                <Link to={link} tabIndex={-1} aria-hidden="true">
                    {images[index] && <img src={images[index]} alt="" loading="lazy" className="h-full w-full object-cover" />}
                </Link>
                {images.length > 1 && (
                    <>
                        <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={`${arrowClass} left-2`}><FiChevronLeft /></button>
                        <button type="button" onClick={() => step(1)} aria-label="Next photo" className={`${arrowClass} right-2`}><FiChevronRight /></button>
                        <span className="absolute bottom-2 right-2 rounded-full bg-black/60 px-2 py-0.5 text-xs text-white">{index + 1} / {images.length}</span>
                    </>
                )}
            </div>
            <Link to={link} className="flex flex-1 flex-col gap-2 p-4">
                <h3 className="line-clamp-2 font-bold text-ink">{apartment.name}</h3>
                {location && <p className="flex items-center gap-1.5 text-sm text-gray-500"><FiMapPin className="shrink-0" /> <span className="truncate">{location}</span></p>}
                <div className="mt-auto flex items-end justify-between gap-2 pt-2">
                    <p className="text-sm text-gray-500">
                        {apartment.price
                            ? <><span className="text-lg font-bold text-brand-700">{formatNaira(apartment.price)}</span> / night</>
                            : 'Contact for price'}
                    </p>
                    {apartment.maxGuests && <p className="flex items-center gap-1 text-sm text-gray-500" title="Maximum guests"><FiUsers /> {apartment.maxGuests}</p>}
                </div>
            </Link>
        </article>
    );
};

export default ApartmentCard;
