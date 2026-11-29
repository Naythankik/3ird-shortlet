import {Link, useLocation, useNavigate} from 'react-router-dom'
import {FiBell, FiCalendar, FiGrid, FiHeart, FiHome, FiLogOut, FiMenu, FiMessageSquare, FiUser, FiX} from "react-icons/fi";
import authService from "../../services/authService.js";
import {useEffect, useState} from "react";
import Logo from "../../components/ui/Logo.jsx";
import socket from "../../api/socket.js";

// `match` lists the path prefixes that keep a menu item highlighted.
const menus = [
    {name: 'Dashboard', path: '/dashboard', icon: <FiGrid />, match: ['/dashboard']},
    {name: 'Apartments', path: '/apartments', icon: <FiHome />, match: ['/apartments', '/apartment/']},
    {name: 'Bookings', path: '/bookings', icon: <FiCalendar />, match: ['/bookings', '/booking/']},
    {name: 'Wishlists', path: '/wishlists', icon: <FiHeart />, match: ['/wishlists']},
    {name: 'Messages', path: '/message', icon: <FiMessageSquare />, match: ['/message']},
    {name: 'Notifications', path: '/notifications', icon: <FiBell />, match: ['/notifications']},
    {name: 'Profile', path: '/profile', icon: <FiUser />, match: ['/profile']},
];

const Sidebar = () => {
    const {pathname} = useLocation();
    const navigate = useNavigate();
    const [profile, setProfile] = useState({});
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const user = await authService.getUserProfile();
                setProfile(user.profile || {});
            } catch (err) {
                console.log(err);
            }
        };
        fetchProfile();
    }, []);

    useEffect(() => setIsOpen(false), [pathname]);

    const logout = () => {
        socket.disconnect();
        authService.logout();
        navigate('/login');
    };

    return (
        <aside className="sticky top-0 z-40 border-b border-sand-200 bg-white md:flex md:h-screen md:w-60 md:shrink-0 md:flex-col md:border-b-0 md:border-r">
            <div className="flex h-16 items-center justify-between px-4 md:h-20 md:px-5">
                <Link to="/dashboard"><Logo /></Link>
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    className="p-2 text-2xl md:hidden"
                >
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>

            <div className={`${isOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-b border-sand-200 bg-white shadow-lg md:static md:flex md:max-h-none md:flex-1 md:border-b-0 md:shadow-none`}>
                <nav aria-label="Account" className="flex-1 px-3 py-3">
                    <ul className="space-y-1">
                        {menus.map((menu) => {
                            const active = menu.match.some((prefix) => pathname.startsWith(prefix));
                            return (
                                <li key={menu.path}>
                                    <Link
                                        to={menu.path}
                                        aria-current={active ? 'page' : undefined}
                                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${active ? 'bg-brand-500 text-white' : 'text-gray-600 hover:bg-brand-50 hover:text-brand-700'}`}
                                    >
                                        <span className="text-lg">{menu.icon}</span>
                                        {menu.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className="m-3 flex items-center gap-3 rounded-2xl bg-sand-100 p-3">
                    {profile.profilePicture
                        ? <img src={profile.profilePicture} alt="" className="h-10 w-10 rounded-full object-cover" />
                        : <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-600"><FiUser /></span>}
                    <p className="min-w-0 flex-1 truncate text-sm font-semibold">{profile.firstName || authService.getUser()}</p>
                    <button type="button" onClick={logout} aria-label="Log out" title="Log out" className="p-2 text-lg text-red-600">
                        <FiLogOut />
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
