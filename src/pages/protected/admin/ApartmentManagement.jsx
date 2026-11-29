import {Link, useLocation} from "react-router-dom";
import {FiEdit2, FiPlus} from "react-icons/fi";
import adminService from "../../../services/adminService.js";
import ManagedList from "../../../components/admin/ManagedList.jsx";
import {formatNaira} from "../../../utils/currency.js";

const load = (page) => adminService.getApartments(page);
const remove = (id) => adminService.deleteApartment(id);

const ApartmentManagement = () => {
    const {state} = useLocation();

    return (
    <>
    {state?.saved && <p role="status" className="mb-4 rounded-xl bg-brand-50 p-3 text-sm text-brand-700">{state.saved} was saved.</p>}
    <ManagedList
        title="Apartments"
        headerAction={<Link to="/admin/apartments/new" className="btn-primary !py-2"><FiPlus /> Add apartment</Link>}
        rowAction={(apartment) => (
            <Link to={`/admin/apartments/${apartment.id}/edit`} aria-label={`Edit ${apartment.name}`} className="rounded-full p-3 text-brand-600 hover:bg-brand-50"><FiEdit2 /></Link>
        )}
        noun="apartment"
        load={load}
        remove={remove}
        nameOf={(apartment) => apartment.name}
        renderRow={(apartment) => (
            <>
                <img src={apartment.images?.[0]} alt="" className="h-16 w-20 shrink-0 rounded-xl bg-sand-100 object-cover" />
                <div className="min-w-0">
                    <p className="font-bold">{apartment.name}</p>
                    <p className="text-sm text-gray-500">{[apartment.address?.city, apartment.address?.country].filter(Boolean).join(', ')}</p>
                    <p className="text-sm font-semibold text-brand-700">{formatNaira(apartment.price)} / night</p>
                </div>
            </>
        )}
    />
    </>
    );
};

export default ApartmentManagement;
