import {useCallback, useEffect, useState} from "react";
import bookingService from "../services/bookingService.js";

/** Loads one booking. `booking` stays null when it cannot be read. */
const useBooking = (bookingId) => {
    const [state, setState] = useState({booking: null, loading: true, error: ''});

    const reload = useCallback(async () => {
        const {booking, message, error} = await bookingService.getBooking(bookingId);
        setState((previous) => ({
            // A failed refresh keeps the booking that is already on screen.
            booking: booking || (previous.booking?.id === bookingId ? previous.booking : null),
            loading: false,
            error: booking ? '' : message || error?.message || 'Booking not found',
        }));
    }, [bookingId]);

    useEffect(() => {
        setState({booking: null, loading: true, error: ''});
        reload();
    }, [reload]);

    return {...state, reload};
};

export default useBooking;
