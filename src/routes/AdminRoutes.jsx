import {Navigate} from "react-router-dom";
import AdminLayout from "../pages/protected/AdminLayout.jsx";
import AdminDashboard from "../pages/protected/admin/AdminDashboard.jsx";
import AdminLoginPage from "../pages/auth/Admin/AdminLoginPage.jsx";
import UserManagement from "../pages/protected/admin/UserManagement.jsx";
import ApartmentManagement from "../pages/protected/admin/ApartmentManagement.jsx";
import ApartmentForm from "../pages/protected/admin/ApartmentForm.jsx";
import AdminAuthGuard from "../components/guards/AdminAuthGuard.jsx";

const AdminRoutes = [
    {
        index: true,
        element: <Navigate to="/admin/dashboard" replace />
    },
    {
        path: 'login',
        element: <AdminAuthGuard element={<AdminLoginPage />} isAuthRequired={false} />
    },
    {
        // Guarding the layout covers every page inside it.
        element: <AdminAuthGuard element={<AdminLayout />} isAuthRequired={true} />,
        children: [
            {path: 'dashboard', element: <AdminDashboard />},
            {path: 'users', element: <UserManagement />},
            {path: 'apartments', element: <ApartmentManagement />},
            {path: 'apartments/new', element: <ApartmentForm key="new" />},
            {path: 'apartments/:apartmentId/edit', element: <ApartmentForm key="edit" />}
        ]
    }
]

export default AdminRoutes;
