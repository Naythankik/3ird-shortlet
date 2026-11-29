import {formatNaira} from "../../utils/currency.js";
import {countNights} from "../../utils/booking.js";

const Row = ({label, value}) => (
    <div className="flex justify-between gap-3">
        <dt className="text-gray-500">{label}</dt>
        <dd className="font-semibold">{value}</dd>
    </div>
);

/** The stored total is authoritative; the lines above it are only shown when they add up to it. */
const PriceSummary = ({booking}) => {
    const nights = countNights(booking);
    const price = Number(booking.apartment?.price) || 0;
    const caution = Number(booking.apartment?.cautionFee) || 0;
    const stay = price * nights;
    const discount = stay + caution - booking.totalPrice;

    return (
        <dl className="space-y-2 text-sm">
            {price > 0 && discount >= 0 && (
                <>
                    <Row label={`${formatNaira(price)} × ${nights} ${nights === 1 ? 'night' : 'nights'}`} value={formatNaira(stay)} />
                    <Row label="Caution fee" value={formatNaira(caution)} />
                    {discount > 0 && <Row label="Discount" value={`− ${formatNaira(discount)}`} />}
                </>
            )}
            <div className="flex justify-between gap-3 border-t border-sand-200 pt-3 text-lg">
                <dt className="font-semibold">Total</dt>
                <dd className="font-bold text-brand-700">{formatNaira(booking.totalPrice)}</dd>
            </div>
        </dl>
    );
};

export default PriceSummary;
