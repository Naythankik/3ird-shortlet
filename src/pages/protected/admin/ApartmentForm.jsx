import {useEffect, useState} from "react";
import {Link, useNavigate, useParams} from "react-router-dom";
import {FiArrowLeft, FiPlus, FiTrash2} from "react-icons/fi";
import adminService from "../../../services/adminService.js";
import Spinner from "../../../components/Spinner.jsx";
import Field from "../../../components/ui/Field.jsx";
import PhotoPicker from "../../../components/admin/PhotoPicker.jsx";
import {photoProblem} from "../../../utils/photos.js";

const commonFeatures = [
    'air conditioning', 'wifi', 'parking space', 'king-sized bed', 'private bathroom', 'fully equipped kitchen',
    'smart TV', 'Netflix', 'CCTV', 'power backup', 'workstation', 'refrigerator', 'microwave', 'washing machine', 'wardrobe',
];

const empty = {
    name: '', description: '', street: '', city: '', state: '', country: 'Nigeria', postcode: '',
    latitude: '', longitude: '', price: '', cautionFee: '', maxGuests: '',
    features: [], rules: '', tags: '', properties: [],
    percentage: '', startDate: '', endDate: '',
};

const toForm = (apartment) => ({
    ...empty,
    name: apartment.name,
    description: apartment.description,
    ...apartment.address,
    longitude: apartment.coordinates?.[0] ?? '',
    latitude: apartment.coordinates?.[1] ?? '',
    price: apartment.price,
    cautionFee: apartment.cautionFee,
    maxGuests: apartment.maxGuests,
    features: apartment.features || [],
    rules: (apartment.rules || []).join('\n'),
    tags: (apartment.tags || []).join(', '),
    properties: (apartment.properties || []).map(({name, quantity}) => ({name, quantity})),
    percentage: apartment.discount?.percentage ?? '',
    startDate: apartment.discount?.startDate?.slice(0, 10) ?? '',
    endDate: apartment.discount?.endDate?.slice(0, 10) ?? '',
});

const list = (value, separator) => value.split(separator).map((item) => item.trim()).filter(Boolean);

const toDetails = (form, keepImages) => ({
    name: form.name,
    description: form.description,
    address: {street: form.street, city: form.city, state: form.state, country: form.country, postcode: form.postcode},
    coordinates: [Number(form.longitude), Number(form.latitude)],
    price: Number(form.price),
    cautionFee: Number(form.cautionFee),
    maxGuests: Number(form.maxGuests),
    features: form.features,
    rules: list(form.rules, '\n'),
    tags: list(form.tags, ','),
    properties: form.properties.map(({name, quantity}) => ({name, quantity: Number(quantity)})),
    discount: form.percentage ? {percentage: Number(form.percentage), startDate: form.startDate, endDate: form.endDate} : null,
    keepImages,
});

const areaClass = "w-full rounded-xl border border-sand-200 bg-sand-50 p-3 text-sm font-normal focus:border-brand-500 focus:outline-none";

const Panel = ({title, children}) => (
    <fieldset className="rounded-2xl border border-sand-200 bg-white p-5">
        <legend className="sr-only">{title}</legend>
        <h2 aria-hidden="true" className="mb-4 text-xl font-semibold text-brand-800">{title}</h2>
        <div className="space-y-4">{children}</div>
    </fieldset>
);

const ApartmentForm = () => {
    const {apartmentId} = useParams();
    const navigate = useNavigate();
    const [form, setForm] = useState(empty);
    const [kept, setKept] = useState([]);
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(Boolean(apartmentId));
    const [loadError, setLoadError] = useState('');
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        document.title = `3ird Shortlet | ${apartmentId ? 'Edit' : 'Add'} apartment`;
        if (!apartmentId) return;
        adminService.getApartment(apartmentId)
            .then((apartment) => {
                setForm(toForm(apartment));
                setKept(apartment.images || []);
            })
            .catch((err) => setLoadError(err.message))
            .finally(() => setLoading(false));
    }, [apartmentId]);

    const set = (name, value) => setForm((previous) => ({...previous, [name]: value}));
    const bind = (name) => ({value: form[name], onChange: (e) => set(name, e.target.value), required: true});
    const setProperty = (index, key, value) => set('properties', form.properties.map((item, i) => i === index ? {...item, [key]: value} : item));
    const toggleFeature = (feature) => set('features', form.features.includes(feature) ? form.features.filter((item) => item !== feature) : [...form.features, feature]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const problem = !form.features.length ? 'Choose at least one feature.'
            : !list(form.rules, '\n').length ? 'Add at least one house rule.'
            : photoProblem(kept, files);
        if (problem) return setError(problem);

        setSaving(true);
        setError('');
        try {
            await adminService.saveApartment(apartmentId, toDetails(form, kept), files);
            navigate('/admin/apartments', {state: {saved: form.name}});
        } catch (err) {
            setError(err.message);
            setSaving(false);
        }
    };

    if (loading) return <Spinner />;
    if (loadError) return <p role="alert" className="rounded-2xl bg-red-50 p-4 text-red-700">{loadError}</p>;

    // Features already on the apartment stay selectable even if they are not common ones.
    const features = [...new Set([...commonFeatures, ...form.features])];
    const hasDiscount = form.percentage !== '';

    return (
        <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-5">
            <Link to="/admin/apartments" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline"><FiArrowLeft /> Apartments</Link>
            <h1 className="text-3xl font-semibold text-brand-800">{apartmentId ? 'Edit apartment' : 'Add apartment'}</h1>

            <Panel title="Basics">
                <Field label="Name" maxLength={150} {...bind('name')} />
                <label className="block text-sm font-semibold">Description
                    <textarea rows="5" maxLength={5000} className={`${areaClass} mt-1.5`} {...bind('description')} />
                </label>
                <div className="grid gap-4 sm:grid-cols-3">
                    <Field label="Price per night (₦)" type="number" min="1" {...bind('price')} />
                    <Field label="Caution fee (₦)" type="number" min="0" {...bind('cautionFee')} />
                    <Field label="Maximum guests" type="number" min="1" step="1" {...bind('maxGuests')} />
                </div>
            </Panel>

            <Panel title="Location">
                <Field label="Street" {...bind('street')} />
                <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="City" {...bind('city')} />
                    <Field label="State" {...bind('state')} />
                    <Field label="Country" {...bind('country')} />
                    <Field label="Postcode" {...bind('postcode')} />
                    <Field label="Latitude" type="number" step="any" min="-90" max="90" {...bind('latitude')} />
                    <Field label="Longitude" type="number" step="any" min="-180" max="180" {...bind('longitude')} />
                </div>
            </Panel>

            <Panel title="Features">
                <div className="grid gap-2 sm:grid-cols-3">
                    {features.map((feature) => (
                        <label key={feature} className="flex items-center gap-2 text-sm capitalize">
                            <input type="checkbox" checked={form.features.includes(feature)} onChange={() => toggleFeature(feature)} className="accent-brand-500" />
                            {feature}
                        </label>
                    ))}
                </div>
            </Panel>

            <Panel title="Items and rules">
                {form.properties.map((item, index) => (
                    <div key={index} className="flex gap-2">
                        <input value={item.name} onChange={(e) => setProperty(index, 'name', e.target.value)} placeholder="Item, e.g. bed" aria-label={`Item ${index + 1} name`} required className={areaClass} />
                        <input type="number" min="1" step="1" value={item.quantity} onChange={(e) => setProperty(index, 'quantity', e.target.value)} aria-label={`Item ${index + 1} quantity`} required className={`${areaClass} !w-24`} />
                        <button type="button" onClick={() => set('properties', form.properties.filter((_, i) => i !== index))} aria-label={`Remove item ${index + 1}`} className="px-3 text-red-700"><FiTrash2 /></button>
                    </div>
                ))}
                <button type="button" onClick={() => set('properties', [...form.properties, {name: '', quantity: 1}])} className="btn-outline !py-2"><FiPlus /> Add item</button>
                <label className="block text-sm font-semibold">House rules, one per line
                    <textarea rows="4" className={`${areaClass} mt-1.5`} {...bind('rules')} />
                </label>
                <Field label="Tags, separated by commas (“luxury” lists it under Luxury stays)" value={form.tags} onChange={(e) => set('tags', e.target.value)} />
            </Panel>

            <Panel title="Discount (optional)">
                <div className="grid gap-4 sm:grid-cols-3">
                    <Field label="Percentage off" type="number" min="1" max="100" step="any" value={form.percentage} onChange={(e) => set('percentage', e.target.value)} />
                    <Field label="Starts" type="date" value={form.startDate} onChange={(e) => set('startDate', e.target.value)} required={hasDiscount} />
                    <Field label="Ends" type="date" value={form.endDate} min={form.startDate} onChange={(e) => set('endDate', e.target.value)} required={hasDiscount} />
                </div>
            </Panel>

            <Panel title="Photos">
                <PhotoPicker kept={kept} setKept={setKept} files={files} setFiles={setFiles} />
            </Panel>

            {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            <div className="flex gap-3">
                <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">{saving ? 'Saving…' : 'Save apartment'}</button>
                <Link to="/admin/apartments" className="btn border-sand-200">Cancel</Link>
            </div>
        </form>
    );
};

export default ApartmentForm;
