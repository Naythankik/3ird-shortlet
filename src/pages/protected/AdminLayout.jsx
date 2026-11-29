import {NavLink, Outlet, useNavigate} from "react-router-dom";
import {FiGrid, FiHome, FiLogOut, FiUsers} from "react-icons/fi";
import adminService from "../../services/adminService.js";
import Logo from "../../components/ui/Logo.jsx";
import Disclaimer from "../../components/ui/Disclaimer.jsx";

const links = [
    {to: '/admin/dashboard', label: 'Overview', icon: <FiGrid />},
    {to: '/admin/users', label: 'Users', icon: <FiUsers />},
    {to: '/admin/apartments', label: 'Apartments', icon: <FiHome />},
];

const AdminLayout = () => {
    const navigate = useNavigate();

    const logout = () => {
        adminService.logout();
        navigate('/admin/login');
    };

    return (
        <div className="flex min-h-screen flex-col">
            <header className="border-b border-sand-200 bg-white">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-4 py-3">
                    <div className="flex items-center gap-3">
                        <Logo />
                        <span className="rounded-full bg-accent-50 px-3 py-1 text-xs font-bold text-accent-700">Admin</span>
                    </div>
                    <nav aria-label="Admin" className="order-last flex w-full gap-1 md:order-none md:w-auto">
                        {links.map((link) => (
                            <NavLink key={link.to} to={link.to} className={({isActive}) => `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${isActive ? 'bg-brand-500 text-white' : 'text-gray-600 hover:bg-brand-50'}`}>
                                {link.icon} {link.label}
                            </NavLink>
                        ))}
                    </nav>
                    <div className="ml-auto flex items-center gap-3 text-sm">
                        <span className="hidden font-semibold sm:inline">{adminService.getAdmin()}</span>
                        <button type="button" onClick={logout} className="flex items-center gap-2 font-semibold text-red-700"><FiLogOut /> Log out</button>
                    </div>
                </div>
            </header>
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
                <Outlet />
            </main>
            <Disclaimer className="border-t border-sand-200 px-4 py-4 text-center text-gray-500" />
        </div>
    );
};

export default AdminLayout;
