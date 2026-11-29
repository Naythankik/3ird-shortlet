const Disclaimer = ({className = ''}) => (
    <p role="note" className={`text-xs leading-relaxed ${className}`}>
        <strong>Disclaimer:</strong> this is a personal project created for development purposes only.
        Listings, prices and reviews are sample content, not real offers. Please do not make real payments.
    </p>
);

export default Disclaimer;
