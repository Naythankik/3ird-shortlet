import {Navigate} from "react-router-dom";
import adminService from "../../services/adminService.js";

const AdminAuthGuard = ({element, isAuthRequired}) => {
    const isAuth = adminService.isAdminAuthenticated();

    if (isAuth && !isAuthRequired) return <Navigate to='/admin/dashboard' replace />;
    if (!isAuth && isAuthRequired) return <Navigate to='/admin/login' replace />;
    return element;
};

export default AdminAuthGuard;
