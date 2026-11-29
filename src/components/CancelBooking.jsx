import {useState} from "react";
import bookingService from "../services/bookingService.js";

/** Cancelling takes two clicks, because it cannot be undone. */
const CancelBooking = ({booking, onCancelled}) => {
    const [confirming, setConfirming] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const cancel = async () => {
        setBusy(true);
        setError('');
        try {
            await bookingService.cancelBooking(booking.id);
            // The reloaded booking is cancelled, which removes this panel.
            await onCancelled();
        } catch (err) {
            setError(err.message);
            setBusy(false);
        }
    };

    if (!confirming) {
        return (
            <button type="button" onClick={() => setConfirming(true)} className="w-full text-sm font-semibold text-red-700 hover:underline">
                Cancel booking
            </button>
        );
    }

    return (
        <div role="group" aria-label="Confirm cancellation" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">
            <p className="font-bold">Cancel this booking?</p>
            <p className="mt-1">This cannot be undone.{booking.paymentStatus === 'paid' && ' You have paid for it, and refunds are not automatic. Contact us about a refund.'}</p>
            <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={cancel} disabled={busy} className="btn border-red-700 bg-red-700 !px-4 !py-2 text-white disabled:opacity-60">
                    {busy ? 'Cancelling…' : 'Yes, cancel it'}
                </button>
                <button type="button" onClick={() => setConfirming(false)} disabled={busy} className="btn border-red-200 bg-white !px-4 !py-2">Keep booking</button>
            </div>
            {error && <p role="alert" className="mt-2">{error}</p>}
        </div>
    );
};

export default CancelBooking;
