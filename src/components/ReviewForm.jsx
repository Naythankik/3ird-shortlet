import {useEffect, useRef, useState} from "react";
import {Link, useLocation} from "react-router-dom";
import {FaStar} from "react-icons/fa";
import apartmentService from "../services/apartmentService.js";

const ReviewForm = ({apartmentId}) => {
    const {state} = useLocation();
    const section = useRef(null);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [done, setDone] = useState(false);

    // Arriving from "Leave a review" should land on the form.
    useEffect(() => {
        if (state?.review) section.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
    }, [state]);

    const submit = async (e) => {
        e.preventDefault();
        if (!rating) return setError('Choose a star rating');
        setBusy(true);
        setError('');
        try {
            await apartmentService.addReview(apartmentId, {rating, comment: comment.trim()});
            setDone(true);
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    };

    return (
        <section ref={section} className="rounded-2xl border border-sand-200 bg-white p-5">
            <h2 className="text-xl font-semibold text-brand-800">Review your stay</h2>
            {done ? (
                <p role="status" className="mt-3 text-sm">
                    Thank you for your review. <Link to={`/apartment/${apartmentId}`} className="font-semibold text-brand-600 underline">See it on the apartment page</Link>
                </p>
            ) : (
                <form onSubmit={submit} className="mt-3 space-y-4">
                    <fieldset>
                        <legend className="text-sm font-semibold">Your rating</legend>
                        <div className="mt-1 flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <label key={star} className="cursor-pointer rounded p-1 focus-within:outline focus-within:outline-2 focus-within:outline-brand-500">
                                    <input type="radio" name="rating" value={star} checked={rating === star} onChange={() => { setRating(star); setError(''); }} className="sr-only" aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`} />
                                    <FaStar aria-hidden="true" className={`text-2xl ${star <= rating ? 'text-accent-500' : 'text-gray-300'}`} />
                                </label>
                            ))}
                        </div>
                    </fieldset>
                    <label className="block text-sm font-semibold">
                        Your review
                        <textarea rows="4" value={comment} onChange={(e) => setComment(e.target.value)} maxLength={1000} required className="mt-1.5 w-full resize-none rounded-xl border border-sand-200 bg-sand-50 p-3 font-normal focus:border-brand-500 focus:outline-none" />
                    </label>
                    {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
                    <button type="submit" disabled={busy || !comment.trim()} className="btn-primary disabled:opacity-50">
                        {busy ? 'Sending…' : 'Post review'}
                    </button>
                </form>
            )}
        </section>
    );
};

export default ReviewForm;
