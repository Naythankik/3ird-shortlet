import {Children, useCallback, useEffect, useRef, useState} from "react";
import {FiArrowLeft, FiArrowRight} from "react-icons/fi";

const arrowClass = "flex h-11 w-11 items-center justify-center rounded-full border border-brand-200 bg-white text-brand-700 transition hover:bg-brand-50 disabled:cursor-default disabled:opacity-30";

/** Swipeable, scroll-snapping row with previous and next buttons. */
const Carousel = ({children, label, itemClassName = "w-[85%] sm:w-[46%] lg:w-[31.5%]"}) => {
    const track = useRef(null);
    const [edges, setEdges] = useState({start: true, end: false});

    const updateEdges = useCallback(() => {
        const el = track.current;
        if (!el) return;
        setEdges({
            start: el.scrollLeft <= 4,
            end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
        });
    }, []);

    useEffect(() => {
        updateEdges();
        window.addEventListener('resize', updateEdges);
        return () => window.removeEventListener('resize', updateEdges);
    }, [updateEdges]);

    const slide = (direction) => {
        const el = track.current;
        el.scrollBy({left: direction * el.clientWidth * 0.9, behavior: 'smooth'});
    };

    return (
        <div role="region" aria-roledescription="carousel" aria-label={label}>
            <ul
                ref={track}
                onScroll={updateEdges}
                tabIndex={0}
                className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
            >
                {Children.map(children, (child) => (
                    <li className={`flex shrink-0 snap-start ${itemClassName}`}>{child}</li>
                ))}
            </ul>
            {/* No buttons when everything already fits. */}
            <div className={`mt-6 justify-end gap-3 ${edges.start && edges.end ? 'hidden' : 'flex'}`}>
                <button type="button" className={arrowClass} onClick={() => slide(-1)} disabled={edges.start} aria-label={`Previous ${label}`}>
                    <FiArrowLeft />
                </button>
                <button type="button" className={arrowClass} onClick={() => slide(1)} disabled={edges.end} aria-label={`Next ${label}`}>
                    <FiArrowRight />
                </button>
            </div>
        </div>
    );
};

export default Carousel;
