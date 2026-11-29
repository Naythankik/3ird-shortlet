import axios from 'axios';

/** Requests made as an admin. Kept apart from the guest client, which sends the guest token. */
const adminApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {"Content-Type": "application/json"},
    timeout: import.meta.env.VITE_AXIOS_TIMEOUT,
    withCredentials: true,
    validateStatus: () => true,
});

adminApi.interceptors.request.use((config) => {
    const token = localStorage.getItem('aToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// There is no admin token refresh, so an expired session goes back to the login page.
adminApi.interceptors.response.use((response) => {
    if ([401, 403].includes(response.status) && !response.config.url.includes('auth/login')) {
        localStorage.removeItem('aToken');
        localStorage.removeItem('aFullName');
        window.location.assign('/admin/login');
    }
    return response;
});

export default adminApi;
