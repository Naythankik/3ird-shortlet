import {useState} from "react";
import {format} from "date-fns";
import {FaStar} from "react-icons/fa";
import {FiUser} from "react-icons/fi";

const ReviewList = ({reviews}) => {
    const [showAll, setShowAll] = useState(false);

    // The API returns an object rather than an empty array when there are no reviews.
    if (!Array.isArray(reviews) || reviews.length === 0) {
        return <p className="text-sm text-gray-500">No reviews yet.</p>;
    }

    return (
        <div>
            <ul className="grid gap-3 md:grid-cols-2">
                {(showAll ? reviews : reviews.slice(0, 4)).map((review) => (
                    <li key={review.id} className="rounded-2xl bg-sand-100 p-4">
                        <div className="flex items-center gap-3">
                            {review.user?.profilePicture
                                ? <img src={review.user.profilePicture} alt="" className="h-10 w-10 rounded-full object-cover" />
                                : <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white"><FiUser /></span>}
                            <div>
                                <p className="text-sm font-bold">{[review.user?.firstName, review.user?.lastName].filter(Boolean).join(' ') || 'Guest'}</p>
                                {review.createdAt && <p className="text-xs text-gray-500">{format(new Date(review.createdAt), 'MMMM yyyy')}</p>}
                            </div>
                        </div>
                        <div className="mt-3 flex gap-1 text-sm" role="img" aria-label={`${review.rating} out of 5 stars`}>
                            {[1, 2, 3, 4, 5].map((star) => <FaStar key={star} className={star <= review.rating ? 'text-accent-500' : 'text-gray-300'} />)}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed">{review.comment}</p>
                    </li>
                ))}
            </ul>
            {reviews.length > 4 && (
                <button type="button" onClick={() => setShowAll(!showAll)} className="btn-outline mt-4">
                    {showAll ? 'Show fewer' : `Show all ${reviews.length} reviews`}
                </button>
            )}
        </div>
    );
};

export default ReviewList
