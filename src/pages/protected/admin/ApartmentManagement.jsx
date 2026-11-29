import adminService from "../../../services/adminService.js";
import ManagedList from "../../../components/admin/ManagedList.jsx";
import {formatNaira} from "../../../utils/currency.js";

const load = (page) => adminService.getApartments(page);
const remove = (id) => adminService.deleteApartment(id);

const ApartmentManagement = () => (
    <ManagedList
        title="Apartments"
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
);

export default ApartmentManagement;
