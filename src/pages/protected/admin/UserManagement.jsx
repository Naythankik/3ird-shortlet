import adminService from "../../../services/adminService.js";
import ManagedList from "../../../components/admin/ManagedList.jsx";
import Avatar from "../../../components/messages/Avatar.jsx";

const load = (page) => adminService.getUsers(page);
const remove = (id) => adminService.deleteUser(id);
const nameOf = (user) => `${user.firstName} ${user.lastName}`;

const UserManagement = () => (
    <ManagedList
        title="Users"
        noun="user"
        load={load}
        remove={remove}
        nameOf={nameOf}
        renderRow={(user) => (
            <>
                <Avatar person={user} />
                <div className="min-w-0">
                    <p className="font-bold">{nameOf(user)}</p>
                    <p className="break-all text-sm text-gray-500">{user.email} · {user.telephone}</p>
                    <p className="text-xs font-semibold text-gray-500">{user.isVerified ? 'Verified' : 'Not verified'}</p>
                </div>
            </>
        )}
    />
);

export default UserManagement;
