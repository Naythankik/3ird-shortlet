import {Link} from 'react-router-dom';
import Logo from "../../components/ui/Logo.jsx";
import Disclaimer from "../../components/ui/Disclaimer.jsx";

const columns = [
    {title: 'Explore', links: [['Rooms & rates', '/#rooms'], ['Services', '/services'], ['Pricing', '/pricing'], ['Blogs', '/blogs']]},
    {title: 'Company', links: [['About', '/about'], ['Contact', '/contact'], ['FAQ', '/#faq']]},
    {title: 'Account', links: [['Log in', '/login'], ['Sign up', '/register']]},
];

const Footer = () => (
    <footer className="bg-brand-900 text-white">
        <div className="container-page grid gap-10 py-14 md:grid-cols-[2fr_1fr_1fr_1fr]">
            <div>
                <Logo tone="light" />
                <p className="mt-3 max-w-xs text-sm text-white/70">Furnished shortlet apartments in Nigeria for work, holidays and weekends away.</p>
            </div>
            {columns.map((column) => (
                <nav key={column.title} aria-label={column.title}>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-300">{column.title}</p>
                    <ul className="mt-4 space-y-3 text-sm">
                        {column.links.map(([name, path]) => (
                            <li key={path}><Link to={path} className="text-white/80 hover:text-white">{name}</Link></li>
                        ))}
                    </ul>
                </nav>
            ))}
        </div>
        <div className="border-t border-white/10">
            <Disclaimer className="container-page pt-5 text-center text-white/70" />
        </div>
        <p className="py-4 text-center text-xs text-white/60">
            © {new Date().getFullYear()} 3ird Shortlet
        </p>
    </footer>
);

export default Footer;
