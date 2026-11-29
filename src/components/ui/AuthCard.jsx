/** Shared frame for the sign-in, sign-up and password forms. */
const AuthCard = ({title, subtitle, error, success, children, footer, wide = false}) => (
    <main className={`mx-auto w-full px-5 py-10 md:py-16 ${wide ? 'max-w-xl' : 'max-w-md'}`}>
        <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-xl shadow-brand-900/5 md:p-9">
            <h1 className="text-3xl font-semibold text-brand-800">{title}</h1>
            {subtitle && <p className="mt-2 text-sm text-gray-600">{subtitle}</p>}
            {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            {success && <p role="status" className="mt-4 rounded-xl bg-brand-50 p-3 text-sm text-brand-700">{success}</p>}
            <div className="mt-6">{children}</div>
        </div>
        {footer && <p className="mt-5 text-center text-sm text-gray-600">{footer}</p>}
    </main>
);

export default AuthCard;
