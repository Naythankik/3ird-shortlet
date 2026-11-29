import adminApi from "../api/adminAxios.js";

// The client resolves on every status, so failures are thrown here.
const send = async (method, url, body, options) => {
    const {status, data} = await adminApi.request({method, url, data: body, ...options});
    if (status !== 200) {
        throw new Error([data?.message].flat().filter(Boolean).join('. ') || 'Something went wrong');
    }
    return data;
};

// The API may answer with a single object where a list is expected.
const asList = (value) => Array.isArray(value) ? value : [];

class AdminService {
    async loginAdmin(credentials) {
        const {access_token: token, admin} = await send('post', 'admin/auth/login', credentials);
        localStorage.setItem('aToken', token);
        localStorage.setItem('aFullName', `${admin.firstName} ${admin.lastName}`);
    }

    logout() {
        localStorage.removeItem('aToken');
        localStorage.removeItem('aFullName');
    }

    getAdmin() {
        return localStorage.getItem('aFullName');
    }

    isAdminAuthenticated() {
        return Boolean(localStorage.getItem('aToken'));
    }

    async getStats() {
        const {data} = await send('get', 'admin/dashboard/stats');
        return {...data, bookings: {...data.bookings, recent: asList(data.bookings.recent)}};
    }

    async getUsers(page) {
        const {users, pagination} = await send('get', `admin/users?page=${page}&limit=15`);
        return {items: asList(users), pagination};
    }

    async getApartments(page) {
        const {apartments, pagination} = await send('get', `admin/apartments?page=${page}&limit=15`);
        return {items: asList(apartments), pagination};
    }

    async getApartment(id) {
        const {apartment} = await send('get', `admin/apartments/${id}/edit`);
        return apartment;
    }

    /** Creates an apartment, or updates the one with the given id. */
    saveApartment(id, details, photos) {
        const form = new FormData();
        form.append('data', JSON.stringify(details));
        photos.forEach((photo) => form.append('images', photo));
        // Uploads take longer than other requests.
        return send(id ? 'put' : 'post', id ? `admin/apartments/${id}` : 'admin/apartments', form, {timeout: 120000});
    }

    deleteUser(id) {
        return send('delete', `admin/users/${id}`);
    }

    deleteApartment(id) {
        return send('delete', `admin/apartments/${id}`);
    }
}

export default new AdminService()
