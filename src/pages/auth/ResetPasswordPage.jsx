import {useEffect, useState} from "react";
import {Link, useNavigate, useParams} from "react-router-dom";
import authService from "../../services/authService.js";
import AuthCard from "../../components/ui/AuthCard.jsx";
import Field from "../../components/ui/Field.jsx";
import {apiMessage} from "../../utils/apiMessage.js";

const ResetPasswordPage = () => {
    const navigate = useNavigate();
    const {token} = useParams();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    // Where to go next, once the user has had time to read the message.
    const [next, setNext] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        document.title = '3ird Shortlet | Reset password';
    }, []);

    useEffect(() => {
        if (!next) return;
        const timer = setTimeout(() => navigate(next), 4000);
        return () => clearTimeout(timer);
    }, [next, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (password !== confirmPassword) return setError('Passwords do not match');

        setIsLoading(true);
        try {
            const {status, data} = await authService.resetPassword(token, {password, confirmPassword});
            if (status === 200) {
                setSuccess('Password reset. Taking you to the login page.');
                setNext('/login');
            } else if (status === 498) {
                setError('This link has expired. Taking you back to request a new one.');
                setNext('/forget-password');
            } else {
                setError(apiMessage(data?.message, 'Could not reset your password'));
            }
        } catch (err) {
            setError(apiMessage(err.message, 'Could not reset your password'));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthCard
            title="Choose a new password"
            error={error}
            success={success}
            footer={<Link to="/login" className="font-semibold text-brand-600 underline">Back to log in</Link>}
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <Field label="New password" type="password" autoComplete="new-password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} required />
                <Field label="Confirm new password" type="password" autoComplete="new-password" minLength={8} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                <button type="submit" disabled={isLoading || Boolean(next)} className="btn-primary w-full disabled:opacity-60">
                    {isLoading ? 'Saving…' : 'Reset password'}
                </button>
            </form>
        </AuthCard>
    );
};

export default ResetPasswordPage;
