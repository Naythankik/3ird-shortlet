const CardSkeletons = ({count = 4}) => (
    <div role="status" aria-label="Loading apartments" className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({length: count}, (_, i) => (
            <div key={i} className="animate-pulse overflow-hidden rounded-2xl border border-sand-200 bg-white">
                <div className="aspect-[4/3] bg-sand-200" />
                <div className="space-y-3 p-4">
                    <div className="h-4 w-3/4 rounded bg-sand-200" />
                    <div className="h-3 w-1/2 rounded bg-sand-200" />
                    <div className="h-5 w-1/3 rounded bg-sand-200" />
                </div>
            </div>
        ))}
    </div>
);

export default CardSkeletons;
