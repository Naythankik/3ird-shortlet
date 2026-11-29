import {format, parseISO} from "date-fns";
import {FaStar} from "react-icons/fa";
import Reviews from "../../data/reviews.jsx";
import Carousel from "../ui/Carousel.jsx";
import Reveal from "../ui/Reveal.jsx";

const ReviewSection = () => (
    <section className="bg-sand-100 py-16 md:py-24">
        <Reveal className="container-page">
            <p className="eyebrow">Guest reviews</p>
            <h2 className="section-title mt-2">What guests say</h2>
            <div className="mt-8">
                <Carousel label="reviews">
                    {Reviews.map((review) => (
                        <figure key={`${review.name}-${review.date}`} className="flex w-full flex-col gap-4 rounded-2xl bg-white p-6">
                            <div className="flex gap-1" role="img" aria-label={`${review.rating} out of 5 stars`}>
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <FaStar key={star} className={star <= review.rating ? 'text-accent-500' : 'text-sand-200'} />
                                ))}
                            </div>
                            <blockquote className="text-base leading-relaxed text-ink">“{review.comment}”</blockquote>
                            <figcaption className="mt-auto border-t border-sand-200 pt-4">
                                <p className="font-bold text-brand-800">{review.name}</p>
                                <p className="text-xs text-gray-500">{review.apartment} · {format(parseISO(review.date), 'MMMM yyyy')}</p>
                            </figcaption>
                        </figure>
                    ))}
                </Carousel>
            </div>
        </Reveal>
    </section>
);

export default ReviewSection;
