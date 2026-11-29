import {useEffect, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import adminService from "../../../services/adminService.js";
import AuthCard from "../../../components/ui/AuthCard.jsx";
import Field from "../../../components/ui/Field.jsx";
import Disclaimer from "../../../components/ui/Disclaimer.jsx";
import Logo from "../../../components/ui/Logo.jsx";

const AdminLoginPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        document.title = '3ird Shortlet | Admin log in';
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await adminService.loginAdmin({email, password});
            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center py-8">
            <Link to="/"><Logo /></Link>
            <AuthCard title="Admin log in" subtitle="For staff accounts only." error={error}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Field label="Email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <Field label="Password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">{loading ? 'Logging in…' : 'Log in'}</button>
                </form>
            </AuthCard>
            <Disclaimer className="max-w-md px-5 text-center text-gray-500" />
        </div>
    );
};

export default AdminLoginPage;
