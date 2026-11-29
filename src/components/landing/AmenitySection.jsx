import Amenities from "../../data/amenities.jsx";
import Reveal from "../ui/Reveal.jsx";

const AmenitySection = () =>  (
    <section className="container-page py-16 md:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Amenities</p>
            <h2 className="section-title mt-2">Everything you need for an easy stay</h2>
        </Reveal>
        <ul className="mt-10 flex flex-wrap justify-center gap-4">
            {Amenities.map((amenity, index) => (
                <li key={amenity.title} className="flex w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]">
                    <Reveal className="w-full" delay={(index % 4) * 0.08}>
                        <article className="h-full rounded-2xl border border-sand-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50">{amenity.icon}</span>
                            <h3 className="mt-4 font-bold capitalize text-ink">{amenity.title}</h3>
                            <p className="mt-1 text-sm text-gray-600">{amenity.description}</p>
                        </article>
                    </Reveal>
                </li>
            ))}
        </ul>
    </section>
);

export default AmenitySection;
