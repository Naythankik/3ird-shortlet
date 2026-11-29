import axios from '../api/axios';

class UserService {
    /**
     * Update user.
     *
     * @param {object} body
     * @returns {Promise<object>} The updated user
     * @throws {Error} When the API does not accept the update
     */
    async updateUser(body) {
        // The axios instance resolves on every status, so failures must be thrown here.
        const { data } = await axios.put('user/profile', body);
        if (!data?.user) {
            throw new Error([data?.message].flat().filter(Boolean).join('. ') || 'Could not update your profile');
        }
        return data.user;
    }
}

const userService = new UserService();
export default userService;
