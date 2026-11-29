import {Outlet} from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Disclaimer from "../../components/ui/Disclaimer.jsx";

function Layout() {
    return (
        <div className="min-h-screen md:flex">
            <Sidebar />
            <div className="flex min-w-0 flex-1 flex-col">
                <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 md:px-8 md:py-8">
                    <Outlet/>
                </main>
                <Disclaimer className="border-t border-sand-200 px-4 py-4 text-center text-gray-500" />
            </div>
        </div>
    );
}

export default Layout;
