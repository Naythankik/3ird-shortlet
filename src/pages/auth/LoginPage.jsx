import {useEffect, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import authService from "../../services/authService.js";
import AuthCard from "../../components/ui/AuthCard.jsx";
import Field from "../../components/ui/Field.jsx";
import {apiMessage} from "../../utils/apiMessage.js";

const LoginPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        document.title = '3ird Shortlet | Log in';
    }, []);

    useEffect(() => setError(''), [email, password]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Only email and password are sent; rememberMe decides where the token is kept.
            const response = await authService.login({email, password, rememberMe});
            if (response?.success) return navigate('/dashboard');
            setError(response?.reason === 'admin' ? 'Admin accounts sign in on the admin page.' : 'Login failed.');
        } catch (err) {
            setError(apiMessage(err.message, 'Login failed.'));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthCard
            title="Welcome back"
            subtitle="Log in to book and manage your stays."
            error={error}
            footer={<>New here? <Link to="/register" className="font-semibold text-brand-600 underline">Create an account</Link></>}
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <Field label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <Field label="Password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <label className="flex items-center gap-2">
                        <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="accent-brand-500" />
                        Remember me
                    </label>
                    <Link to="/forget-password" className="font-semibold text-brand-600 underline">Forgot password?</Link>
                </div>
                <button type="submit" disabled={isLoading} className="btn-primary w-full disabled:opacity-60">
                    {isLoading ? 'Logging in…' : 'Log in'}
                </button>
            </form>
        </AuthCard>
    );
};

export default LoginPage;
