import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {addDays, format, parseISO} from "date-fns";
import {useReducedMotion} from "framer-motion";
import {FiPause, FiPlay} from "react-icons/fi";
import DateInput from "../DateInput.jsx";
import LivingRoom from "../../assets/apartment.webp";
import Bedroom from "../../assets/room-3.jpg";
import Suite from "../../assets/room-2.jpg";

const slides = [
    {image: LivingRoom, alt: 'Furnished living and dining area'},
    {image: Bedroom, alt: 'Bright bedroom with a large window'},
    {image: Suite, alt: 'Bedroom with a yellow feature wall'},
];

const toInputDate = (date) => format(date, 'yyyy-MM-dd');
const dayAfter = (value) => toInputDate(addDays(parseISO(value), 1));

const HeroSection = () => {
    const navigate = useNavigate();
    const reduceMotion = useReducedMotion();
    const today = toInputDate(new Date());

    const [checkIn, setCheckIn] = useState(today);
    const [checkOut, setCheckOut] = useState(dayAfter(today));
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (paused || reduceMotion) return;
        const timer = setTimeout(() => setActive((i) => (i + 1) % slides.length), 5000);
        return () => clearTimeout(timer);
    }, [active, paused, reduceMotion]);

    const handleCheckIn = (value) => {
        setCheckIn(value);
        // Keep the stay at least one night long.
        if (value && checkOut <= value) setCheckOut(dayAfter(value));
    };

    // Availability needs an account; the login route sends signed-in users to the dashboard.
    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/login');
    };

    const fieldLabel = "flex flex-col gap-1 text-xs font-bold uppercase tracking-wider text-brand-700";

    return (
        <section className="container-page pt-5 md:pt-8">
            <div className="relative isolate flex min-h-[460px] items-end overflow-hidden rounded-3xl md:min-h-[580px]">
                {slides.map((slide, i) => (
                    <img
                        key={slide.image}
                        src={slide.image}
                        alt={slide.alt}
                        aria-hidden={i !== active}
                        className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-1000 ${i === active ? 'opacity-100' : 'opacity-0'}`}
                    />
                ))}
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-900/95 via-brand-900/70 to-brand-900/25" />

                <div className="w-full px-6 pb-24 pt-16 text-white md:px-12 md:pb-28">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-300">Shortlet apartments in Nigeria</p>
                    <h1 className="mt-3 max-w-2xl text-4xl font-semibold leading-[1.1] md:text-6xl">
                        Stay somewhere that feels like home
                    </h1>
                    <p className="mt-4 max-w-xl text-base text-white/90 md:text-lg">
                        Stylish, fully furnished spaces for business trips, vacations and weekend getaways,
                        at pocket-friendly rates.
                    </p>
                </div>

                <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-black/40 px-3 py-2 backdrop-blur">
                    {slides.map((slide, i) => (
                        <button
                            key={slide.image}
                            type="button"
                            onClick={() => setActive(i)}
                            aria-label={`Show photo ${i + 1}`}
                            aria-current={i === active}
                            className={`h-2 rounded-full transition-all ${i === active ? 'w-6 bg-white' : 'w-2 bg-white/50'}`}
                        />
                    ))}
                    {!reduceMotion && (
                        <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} className="ml-1 text-sm text-white">
                            {paused ? <FiPlay /> : <FiPause />}
                        </button>
                    )}
                </div>
            </div>

            <form
                onSubmit={handleSubmit}
                className="relative z-10 mx-3 -mt-14 grid gap-4 rounded-2xl bg-white p-5 shadow-xl shadow-brand-900/10 md:mx-10 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end"
            >
                <label className={fieldLabel}>
                    Check in
                    <DateInput value={checkIn} min={today} onChange={handleCheckIn} />
                </label>
                <label className={fieldLabel}>
                    Check out
                    <DateInput value={checkOut} min={checkIn ? dayAfter(checkIn) : today} onChange={setCheckOut} />
                </label>
                <label className={fieldLabel}>
                    Rooms
                    <select defaultValue="1" className="h-11 rounded-xl border border-sand-200 bg-sand-50 px-3 text-sm font-medium text-ink focus:border-brand-500 focus:outline-none">
                        <option value="1">1 room</option>
                        <option value="2">2 rooms</option>
                        <option value="3">3 rooms</option>
                    </select>
                </label>
                <button type="submit" className="btn-accent h-11">Check availability</button>
            </form>
        </section>
    );
}

export default HeroSection
