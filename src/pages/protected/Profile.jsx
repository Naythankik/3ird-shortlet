import {useEffect, useState} from "react";
import {Link} from "react-router-dom";
import {FiUser} from "react-icons/fi";
import {toast, ToastContainer} from "react-toastify";
import authService from "../../services/authService.js";
import userService from "../../services/userService.js";
import Spinner from "../../components/Spinner.jsx";
import Field from "../../components/ui/Field.jsx";

const fields = [
    {name: 'firstName', label: 'First name', autoComplete: 'given-name'},
    {name: 'lastName', label: 'Last name', autoComplete: 'family-name'},
    {name: 'email', label: 'Email', type: 'email', autoComplete: 'email'},
    {name: 'telephone', label: 'Telephone', type: 'tel', autoComplete: 'tel'},
];

const Profile = () => {
    const [user, setUser] = useState({});
    const [changes, setChanges] = useState({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        document.title = '3ird Shortlet | Profile';

        (async () => {
            try {
                const {profile, message} = await authService.getUserProfile();
                if (!profile) throw new Error(message || 'Could not load your profile');
                setUser(profile);
            } catch (e) {
                toast.error(e.message);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const updated = await userService.updateUser(changes);
            setUser((previous) => ({...previous, ...updated}));
            setChanges({});
            toast.success('Profile updated');
        } catch (err) {
            toast.error(err.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <Spinner />;

    return (
        <div className="mx-auto max-w-3xl">
            <ToastContainer />
            <h1 className="mb-6 text-3xl font-semibold text-brand-800">My profile</h1>

            <div className="mb-5 flex items-center gap-4 rounded-2xl border border-sand-200 bg-white p-5">
                <span className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-sand-100 text-3xl text-brand-600">
                    <FiUser />
                    {user.profilePicture && <img src={user.profilePicture} alt="" onError={(e) => e.currentTarget.remove()} className="absolute inset-0 h-full w-full object-cover" />}
                </span>
                <div className="min-w-0">
                    <p className="text-xl font-bold">{[user.firstName, user.lastName].filter(Boolean).join(' ')}</p>
                    <p className="truncate text-sm text-gray-500">{user.email}</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-2xl border border-sand-200 bg-white p-5">
                <h2 className="mb-4 text-xl font-semibold text-brand-800">Personal information</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                    {fields.map((field) => (
                        <Field
                            key={field.name}
                            {...field}
                            value={changes[field.name] ?? user[field.name] ?? ''}
                            onChange={(e) => setChanges((previous) => ({...previous, [field.name]: e.target.value}))}
                            required
                        />
                    ))}
                </div>
                <button type="submit" disabled={saving || !Object.keys(changes).length} className="btn-primary mt-5 disabled:opacity-50">
                    {saving ? 'Saving…' : 'Save changes'}
                </button>
            </form>

            <p className="mt-5 text-sm text-gray-600">
                To change your password, log out and use{' '}
                <Link to="/forget-password" className="font-semibold text-brand-600 underline">Forgot password</Link>.
            </p>
        </div>
    );
};

export default Profile;
