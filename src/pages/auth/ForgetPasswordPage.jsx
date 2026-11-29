import {useEffect, useState} from "react";
import {Link} from "react-router-dom";
import authService from "../../services/authService.js";
import AuthCard from "../../components/ui/AuthCard.jsx";
import Field from "../../components/ui/Field.jsx";
import {apiMessage} from "../../utils/apiMessage.js";

const ForgetPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        document.title = '3ird Shortlet | Forgot password';
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        setSuccess('');
        try {
            const {status, data} = await authService.forgetPassword({email});
            if (status === 200) setSuccess(data.message);
            else setError(apiMessage(data?.message, 'Could not send the link'));
        } catch (err) {
            setError(apiMessage(err.message, 'Could not send the link'));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthCard
            title="Forgot your password?"
            subtitle="We will email you a link to choose a new one."
            error={error}
            success={success}
            footer={<Link to="/login" className="font-semibold text-brand-600 underline">Back to log in</Link>}
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <Field label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button type="submit" disabled={isLoading} className="btn-primary w-full disabled:opacity-60">
                    {isLoading ? 'Sending…' : 'Send reset link'}
                </button>
            </form>
        </AuthCard>
    );
};

export default ForgetPasswordPage;
