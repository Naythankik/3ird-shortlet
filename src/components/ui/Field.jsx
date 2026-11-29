import {useId, useState} from "react";
import {FiEye, FiEyeOff} from "react-icons/fi";

/** Labelled input. Password fields get a show/hide button. */
const Field = ({label, type = 'text', ...props}) => {
    const id = useId();
    const [visible, setVisible] = useState(false);
    const isPassword = type === 'password';

    return (
        <div>
            <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">{label}</label>
            <div className="relative">
                <input
                    id={id}
                    type={isPassword && visible ? 'text' : type}
                    className={`w-full min-w-0 rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 text-sm text-ink focus:border-brand-500 focus:outline-none ${isPassword ? 'pr-12' : ''}`}
                    {...props}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setVisible(!visible)}
                        aria-label={visible ? 'Hide password' : 'Show password'}
                        className="absolute inset-y-0 right-0 px-4 text-gray-500"
                    >
                        {visible ? <FiEyeOff /> : <FiEye />}
                    </button>
                )}
            </div>
        </div>
    );
};

export default Field;
