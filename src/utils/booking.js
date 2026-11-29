import {differenceInCalendarDays, format, parseISO} from "date-fns";

// Stay dates are calendar days, so the time part is dropped to avoid timezone shifts.
const toDay = (value) => parseISO(String(value).slice(0, 10));

export const formatDay = (value) => value ? format(toDay(value), 'EEE, d MMM yyyy') : '—';

export const countNights = (booking) => differenceInCalendarDays(toDay(booking.checkOutDate), toDay(booking.checkInDate));

/** The API only refuses payment for paid bookings, but cancelled or past stays should not be paid either. */
export const canPay = (booking) => booking.bookingStatus === 'booked' && !['paid', 'refunded'].includes(booking.paymentStatus);

export const paymentLink = (booking) => `/booking/${booking.apartment.id}/payment/${booking.id}`;
