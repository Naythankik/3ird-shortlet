import {useEffect, useState} from "react";
import {FiChevronLeft, FiChevronRight, FiGrid, FiX} from "react-icons/fi";

const controlClass = "flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-xl text-white hover:bg-white/30";

/** Photo grid (swipeable strip on phones) with a full-screen viewer. */
const Gallery = ({images, name}) => {
    const [current, setCurrent] = useState(null);
    const isOpen = current !== null;
    const total = images.length;

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setCurrent(null);
            if (e.key === 'ArrowRight') setCurrent((i) => (i + 1) % total);
            if (e.key === 'ArrowLeft') setCurrent((i) => (i - 1 + total) % total);
        };
        window.addEventListener('keydown', onKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen, total]);

    if (!total) return null;
    const shown = images.slice(0, 5);

    return (
        <div className="relative">
            <div className={`no-scrollbar flex snap-x snap-mandatory gap-2 overflow-x-auto rounded-3xl md:grid md:h-[420px] md:overflow-hidden ${shown.length >= 5 ? 'md:grid-cols-4 md:grid-rows-2' : shown.length > 1 ? 'md:grid-cols-2' : ''}`}>
                {shown.map((image, i) => (
                    <button
                        key={`${image}-${i}`}
                        type="button"
                        onClick={() => setCurrent(i)}
                        aria-label={`Open photo ${i + 1} of ${total}`}
                        className={`h-64 w-[88%] shrink-0 snap-start overflow-hidden md:h-full md:min-h-0 md:w-full ${i === 0 && shown.length >= 5 ? 'md:col-span-2 md:row-span-2' : ''}`}
                    >
                        <img src={image} alt={`${name}, photo ${i + 1}`} className="h-full w-full object-cover transition duration-300 hover:brightness-90" />
                    </button>
                ))}
            </div>
            <button type="button" onClick={() => setCurrent(0)} className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow">
                <FiGrid /> View photos ({total})
            </button>

            {isOpen && (
                <div role="dialog" aria-modal="true" aria-label={`Photos of ${name}`} className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4">
                    <button type="button" autoFocus onClick={() => setCurrent(null)} aria-label="Close photos" className={`${controlClass} absolute right-4 top-4`}><FiX /></button>
                    <img src={images[current]} alt={`${name}, photo ${current + 1}`} className="max-h-[80vh] max-w-full rounded-xl object-contain" />
                    <div className="absolute bottom-5 flex items-center gap-5 text-sm text-white">
                        <button type="button" onClick={() => setCurrent((current - 1 + total) % total)} aria-label="Previous photo" className={controlClass}><FiChevronLeft /></button>
                        <span>{current + 1} / {total}</span>
                        <button type="button" onClick={() => setCurrent((current + 1) % total)} aria-label="Next photo" className={controlClass}><FiChevronRight /></button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Gallery;
