const green = 'bg-brand-50 text-brand-700';
const amber = 'bg-accent-50 text-accent-700';
const red = 'bg-red-50 text-red-700';
const grey = 'bg-sand-100 text-gray-600';

const booking = {
    booked: ['Reserved', amber],
    confirmed: ['Confirmed', green],
    checked_in: ['Checked in', green],
    checked_out: ['Checked out', grey],
    completed: ['Completed', grey],
    cancelled: ['Cancelled', red],
    no_show: ['No show', red],
};

// "processed" only means a checkout page was opened, so it is still unpaid.
const payment = {
    pending: ['Unpaid', amber],
    processed: ['Awaiting payment', amber],
    paid: ['Paid', green],
    failed: ['Payment failed', red],
    refunded: ['Refunded', grey],
    expired: ['Payment expired', red],
};

const StatusBadge = ({type = 'booking', value}) => {
    const [label, colour] = (type === 'payment' ? payment : booking)[value] || [value, grey];
    return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${colour}`}>{label}</span>;
};

export default StatusBadge;
