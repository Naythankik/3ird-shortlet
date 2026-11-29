/** Brand mark plus wordmark. `tone="light"` is for dark backgrounds. */
const Logo = ({tone = 'dark', compact = false}) => (
    <span className="inline-flex items-center gap-2.5">
        <img src="/logo-mark.svg" alt={compact ? '3ird Shortlet' : ''} className="h-10 w-10" />
        {!compact && (
            <span className="flex flex-col leading-none">
                <span className={`font-display text-2xl font-bold ${tone === 'light' ? 'text-white' : 'text-brand-800'}`}>3ird</span>
                <span className={`text-[10px] font-bold uppercase tracking-[0.28em] ${tone === 'light' ? 'text-accent-300' : 'text-accent-600'}`}>Shortlet</span>
            </span>
        )}
    </span>
);

export default Logo;
