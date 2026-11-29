/** Initials, covered by the profile picture when there is a working one. */
const Avatar = ({person, className = 'h-10 w-10'}) => (
    <span className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-100 text-xs font-bold uppercase text-brand-700 ${className}`}>
        {person?.firstName?.[0]}{person?.lastName?.[0]}
        {person?.profilePicture && <img src={person.profilePicture} alt="" onError={(e) => e.currentTarget.remove()} className="absolute inset-0 h-full w-full object-cover" />}
    </span>
);

export default Avatar;
