import {Link} from "react-router-dom";
import FAQArticle from "./FAQArticle.jsx";
import Faqs from "../../data/faqs.jsx";
import Reveal from "../ui/Reveal.jsx";

const FAQSection = () => (
    <section id="faq" className="container-page scroll-mt-16 py-16 md:scroll-mt-20 md:py-24">
        <div className="grid gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
            <div>
                <p className="eyebrow">FAQ</p>
                <h2 className="section-title mt-2">Frequently asked questions</h2>
                <p className="mt-4 text-gray-600">Still unsure about something? We are happy to help.</p>
                <Link to="/contact" className="btn-outline mt-6">Contact us</Link>
            </div>
            <Reveal>
                <FAQArticle articles={Faqs} />
            </Reveal>
        </div>
    </section>
);

export default FAQSection;
