import {Link} from "react-router-dom";
import {FiBriefcase, FiHome, FiMapPin} from "react-icons/fi";
import StudioApartment from "../../assets/Studio_apartment.webp";
import Reveal from "../ui/Reveal.jsx";

const highlights = [
    {icon: <FiHome />, title: 'Fully furnished', text: 'Wi-Fi, a kitchen and comfortable furniture are ready when you arrive.'},
    {icon: <FiMapPin />, title: 'Prime locations', text: 'Spaces in well-connected parts of top Nigerian cities.'},
    {icon: <FiBriefcase />, title: 'Work or leisure', text: 'Suited to business trips, family holidays and weekends away.'},
];

const ExperienceSection = () => (
    <section className="bg-sand-100 py-16 md:py-24">
        <div className="container-page grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <Reveal>
                <img
                    src={StudioApartment}
                    alt="Floor plan view of a studio apartment"
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg"
                />
            </Reveal>

            <Reveal delay={0.1}>
                <p className="eyebrow">The experience</p>
                <h2 className="section-title mt-2">Comfort and convenience, designed around you</h2>
                <ul className="mt-8 space-y-6">
                    {highlights.map(({icon, title, text}) => (
                        <li key={title} className="flex gap-4">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl text-accent-600">
                                {icon}
                            </span>
                            <div>
                                <h3 className="font-bold text-ink">{title}</h3>
                                <p className="text-sm text-gray-600">{text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
                <Link to="/login" className="btn-primary mt-8">Book an apartment</Link>
            </Reveal>
        </div>
    </section>
);

export default ExperienceSection
