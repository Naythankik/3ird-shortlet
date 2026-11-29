import {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import authService from "../../services/authService.js";
import AuthCard from "../../components/ui/AuthCard.jsx";
import Field from "../../components/ui/Field.jsx";
import {apiMessage} from "../../utils/apiMessage.js";

const VerifyAccountPage = () => {
    const navigate = useNavigate();
    const {token} = useParams();
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [verified, setVerified] = useState(false);
    const [canResend, setCanResend] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        document.title = '3ird Shortlet | Verify account';
    }, []);

    useEffect(() => {
        if (!verified) return;
        const timer = setTimeout(() => navigate('/login'), 2000);
        return () => clearTimeout(timer);
    }, [verified, navigate]);

    const run = async (request, onSuccess) => {
        setIsLoading(true);
        setError('');
        setSuccess('');
        try {
            const {status, data} = await request();
            if (status === 200) return onSuccess(data);
            // 498 means the code or link has expired.
            if (status === 498) setCanResend(true);
            setError(apiMessage(data?.message, 'Something went wrong. Please try again.'));
        } catch (err) {
            setError(apiMessage(err.message, 'Something went wrong. Please try again.'));
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        run(() => authService.verifyAccount(token, otp), (data) => {
            setSuccess(data.message || 'Account verified. Taking you to the login page.');
            setVerified(true);
        });
    };

    // The old token is deleted on resend; the user continues from the link in the new email.
    const resend = () => run(() => authService.requestVerification(token), (data) => {
        setSuccess(data.message);
        setCanResend(false);
    });

    return (
        <AuthCard title="Verify your account" subtitle="Enter the one-time code we emailed you." error={error} success={success}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <Field label="One-time code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]*" value={otp} onChange={(e) => setOtp(e.target.value)} required />
                <button type="submit" disabled={isLoading || verified} className="btn-primary w-full disabled:opacity-60">
                    {isLoading ? 'Please wait…' : 'Verify account'}
                </button>
                {canResend && (
                    <button type="button" onClick={resend} disabled={isLoading} className="w-full text-sm font-semibold text-brand-600 underline">
                        Send me a new code
                    </button>
                )}
            </form>
        </AuthCard>
    );
};

export default VerifyAccountPage;
