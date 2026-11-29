import {useEffect, useState} from "react";
import {FiBell} from "react-icons/fi";
import {formatDistanceToNow} from "date-fns";
import {toast, ToastContainer} from "react-toastify";
import notificationService from "../../services/notificationService.js";
import Spinner from "../../components/Spinner.jsx";
import NoDataComponent from "../../components/helpers/NoDataComponent.jsx";

const Notification = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        document.title = '3ird Shortlet | Notifications';

        (async () => {
            const {notifications: list, message} = await notificationService.getNotifications();
            if (Array.isArray(list)) {
                setNotifications([...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
            } else {
                toast.error(message || 'Could not load your notifications');
            }
            setLoading(false);
        })();
    }, []);

    const unread = notifications.filter((n) => !n.readStatus).length;
    const setRead = (match) => setNotifications((list) => list.map((n) => match(n) ? {...n, readStatus: true} : n));

    const markOne = async (id) => {
        const {notification, message} = await notificationService.getNotification(id);
        if (notification) setRead((n) => n._id === id);
        else toast.error(message || 'Could not update this notification');
    };

    const markAll = async () => {
        const {matchedCount, message} = await notificationService.markAllAsRead();
        if (matchedCount !== undefined) setRead(() => true);
        else toast.error(message || 'Could not update your notifications');
    };

    if (loading) return <Spinner />;

    return (
        <div className="mx-auto max-w-3xl">
            <ToastContainer />
            <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="text-3xl font-semibold text-brand-800">Notifications</h1>
                    <p className="mt-1 text-sm text-gray-500" aria-live="polite">{unread ? `${unread} unread` : "You're all caught up"}</p>
                </div>
                {unread > 0 && <button type="button" onClick={markAll} className="btn-outline !py-2">Mark all as read</button>}
            </header>

            {notifications.length === 0 ? (
                <NoDataComponent title="No notifications" description="Booking updates will appear here." />
            ) : (
                <ul className="divide-y divide-sand-200 overflow-hidden rounded-2xl border border-sand-200 bg-white">
                    {notifications.map((notification) => (
                        <li key={notification._id} className={`flex items-start gap-4 p-4 ${notification.readStatus ? '' : 'bg-brand-50'}`}>
                            <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-sand-100 text-brand-600">
                                <FiBell />
                                {/* A broken image is hidden so that the bell shows instead. */}
                                {notification.image && <img src={notification.image} alt="" onError={(e) => e.currentTarget.remove()} className="absolute inset-0 h-full w-full object-cover" />}
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className={`text-sm ${notification.readStatus ? 'text-gray-600' : 'font-bold'}`}>{notification.message}</p>
                                {notification.createdAt && <p className="mt-1 text-xs text-gray-500">{formatDistanceToNow(new Date(notification.createdAt), {addSuffix: true})}</p>}
                            </div>
                            {!notification.readStatus && (
                                <button type="button" onClick={() => markOne(notification._id)} className="shrink-0 text-xs font-bold text-brand-600 hover:underline">
                                    Mark as read
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Notification;
