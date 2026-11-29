import {Link} from "react-router-dom";
import Reveal from "../ui/Reveal.jsx";

const CTASection = () => (
    <section className="container-page pb-16 md:pb-24">
        <Reveal className="rounded-3xl bg-brand-500 px-6 py-12 text-center text-white md:py-16">
            <h2 className="text-3xl font-semibold md:text-4xl">Ready for your next stay?</h2>
            <p className="mx-auto mt-3 max-w-lg text-white/85">Create an account to browse apartments, save favourites and book online.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link to="/register" className="btn-accent">Create an account</Link>
                <Link to="/login" className="btn border-white/60 text-white hover:bg-white/10">Log in</Link>
            </div>
        </Reveal>
    </section>
);

export default CTASection;
