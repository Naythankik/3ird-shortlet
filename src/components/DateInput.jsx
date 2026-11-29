const DateInput = ({value, min, onChange}) => {
    return (
        <input
            className="h-11 w-full min-w-0 rounded-xl border border-sand-200 bg-sand-50 px-3 text-sm font-medium text-ink focus:border-brand-500 focus:outline-none"
            type="date"
            value={value}
            min={min}
            onChange={(e) => onChange(e.target.value)}
            required
        />
    );
}
export default DateInput;
