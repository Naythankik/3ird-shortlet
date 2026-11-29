import {Link} from "react-router-dom";

const ArticleSection = ({title, description, price, image}) => (
    <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white">
        <div className="aspect-[4/3] overflow-hidden">
            <img src={image} alt={title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
            <h3 className="font-display text-xl font-semibold text-brand-800">{title}</h3>
            <p className="line-clamp-3 text-sm leading-relaxed text-gray-600">{description}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-sand-200 pt-4">
                <p className="text-sm text-gray-500">
                    <span className="text-lg font-bold text-ink">₦{price}</span> / night
                </p>
                <Link to="/login" className="btn-outline !px-4 !py-2" aria-label={`See details for ${title}`}>See details</Link>
            </div>
        </div>
    </article>
)

export default ArticleSection;
