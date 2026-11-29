import {Link, NavLink} from 'react-router-dom';
import {useEffect, useState} from "react";
import {FiMenu, FiX} from "react-icons/fi";
import Logo from "../../components/ui/Logo.jsx";

const links = [
    {path: '/about', name: 'About'},
    {path: '/services', name: 'Services'},
    {path: '/pricing', name: 'Pricing'},
    {path: '/blogs', name: 'Blogs'},
    {path: '/contact', name: 'Contact'},
];

const linkClass = ({isActive}) =>
    `text-sm font-semibold transition hover:text-brand-500 ${isActive ? 'text-brand-500 underline decoration-accent-500 decoration-2 underline-offset-8' : 'text-ink'}`;

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const close = () => setIsOpen(false);

    useEffect(() => {
        const onKeyDown = (e) => e.key === 'Escape' && setIsOpen(false);
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    return (
        <header className="sticky top-0 z-40 border-b border-sand-200 bg-sand-50/90 backdrop-blur">
            <div className="container-page flex h-16 items-center justify-between md:h-20">
                <Link to="/" onClick={close}>
                    <Logo />
                </Link>

                <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
                    {links.map((link) => (
                        <NavLink key={link.path} to={link.path} className={linkClass}>{link.name}</NavLink>
                    ))}
                </nav>
                <div className="hidden items-center gap-3 md:flex">
                    <Link to="/login" className="text-sm font-semibold text-ink hover:text-brand-500">Log in</Link>
                    <Link to="/register" className="btn-primary !py-2.5">Sign up</Link>
                </div>

                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    className="p-2 text-2xl text-ink md:hidden"
                >
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>

            {isOpen && (
                <nav id="mobile-menu" aria-label="Mobile" className="absolute inset-x-0 top-full flex flex-col gap-5 border-b border-sand-200 bg-sand-50 px-5 py-6 shadow-lg md:hidden">
                    {links.map((link) => (
                        <NavLink key={link.path} to={link.path} onClick={close} className={linkClass}>{link.name}</NavLink>
                    ))}
                    <div className="grid grid-cols-2 gap-3">
                        <Link to="/login" onClick={close} className="btn-outline">Log in</Link>
                        <Link to="/register" onClick={close} className="btn-primary">Sign up</Link>
                    </div>
                </nav>
            )}
        </header>
    );
};

export default Header;
