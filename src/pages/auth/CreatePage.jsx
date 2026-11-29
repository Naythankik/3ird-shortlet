import {useEffect, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import authService from "../../services/authService.js";
import AuthCard from "../../components/ui/AuthCard.jsx";
import Field from "../../components/ui/Field.jsx";
import {apiMessage} from "../../utils/apiMessage.js";

const empty = {firstName: '', lastName: '', email: '', telephone: '', password: '', confirmPassword: ''};

const CreatePage = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState(empty);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        document.title = '3ird Shortlet | Create account';
    }, []);

    // Send the new user to the login page once they have had time to read the message.
    useEffect(() => {
        if (!success) return;
        const timer = setTimeout(() => navigate('/login'), 5000);
        return () => clearTimeout(timer);
    }, [success, navigate]);

    const bind = (name) => ({
        value: form[name],
        onChange: (e) => {
            setForm((previous) => ({...previous, [name]: e.target.value}));
            setError('');
        },
        required: true,
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const {confirmPassword, ...user} = form;
        if (user.password !== confirmPassword) return setError("Passwords don't match");

        setIsLoading(true);
        try {
            const {data, status} = await authService.register(user);
            if (status === 200) setSuccess(data.message || 'Account created.');
            else setError(apiMessage(data?.message, 'Registration failed'));
        } catch (err) {
            setError(apiMessage(err.message, 'Registration failed'));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthCard
            wide
            title="Create your account"
            subtitle="We will email you a code to confirm your address."
            error={error}
            success={success}
            footer={<>Already have an account? <Link to="/login" className="font-semibold text-brand-600 underline">Log in</Link></>}
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="First name" autoComplete="given-name" {...bind('firstName')} />
                    <Field label="Last name" autoComplete="family-name" {...bind('lastName')} />
                </div>
                <Field label="Email" type="email" autoComplete="email" {...bind('email')} />
                <Field label="Telephone" type="tel" autoComplete="tel" {...bind('telephone')} />
                <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Password" type="password" autoComplete="new-password" minLength={8} {...bind('password')} />
                    <Field label="Confirm password" type="password" autoComplete="new-password" minLength={8} {...bind('confirmPassword')} />
                </div>
                <button type="submit" disabled={isLoading || Boolean(success)} className="btn-primary w-full disabled:opacity-60">
                    {isLoading ? 'Creating account…' : 'Create account'}
                </button>
            </form>
        </AuthCard>
    );
};

export default CreatePage;
