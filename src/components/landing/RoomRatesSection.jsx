import ArticleSection from "./ArticleSection";
import ApartmentList from "./ApartmentList.jsx";
import Carousel from "../ui/Carousel.jsx";
import Reveal from "../ui/Reveal.jsx";

const RoomRatesSection = () => (
    <section id="rooms" className="container-page scroll-mt-16 py-16 md:scroll-mt-20 md:py-24">
        <Reveal>
            <p className="eyebrow">Rooms & rates</p>
            <h2 className="section-title mt-2">Find the space that fits your stay</h2>
            <div className="mt-8">
                <Carousel label="apartments">
                    {ApartmentList.map((apartment) => (
                        <ArticleSection key={apartment.title} {...apartment} />
                    ))}
                </Carousel>
            </div>
        </Reveal>
    </section>
);

export default RoomRatesSection;
