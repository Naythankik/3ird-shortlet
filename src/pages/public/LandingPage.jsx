import {useEffect} from "react";
import {useLocation} from "react-router-dom";
import AmenitySection from "../../components/landing/AmenitySection.jsx";
import ReviewSection from "../../components/landing/ReviewSection.jsx";
import HeroSection from "../../components/landing/HeroSection.jsx";
import ExperienceSection from "../../components/landing/ExperienceSection.jsx";
import RoomRatesSection from "../../components/landing/RoomRatesSection.jsx";
import FAQSection from "../../components/landing/FAQSection.jsx";
import CTASection from "../../components/landing/CTASection.jsx";

const LandingPage = () => {
    const {hash, key} = useLocation();

    // React Router does not scroll to #anchors on its own.
    useEffect(() => {
        if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({behavior: 'smooth'});
    }, [hash, key]);

    return (
        <main>
            <HeroSection />
            <RoomRatesSection />
            <ExperienceSection />
            <AmenitySection />
            <ReviewSection />
            <FAQSection />
            <CTASection />
        </main>
    );
};

export default LandingPage;
