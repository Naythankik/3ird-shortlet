import {useEffect, useMemo} from "react";
import {FiUpload, FiX} from "react-icons/fi";
import {MAX_PHOTOS, MIN_PHOTOS} from "../../utils/photos.js";

const Thumb = ({src, label, onRemove}) => (
    <li className="relative">
        <img src={src} alt={label} className="h-28 w-full rounded-xl bg-sand-100 object-cover" />
        <button type="button" onClick={onRemove} aria-label={`Remove ${label}`} className="absolute right-1 top-1 rounded-full bg-white p-1.5 text-red-700 shadow"><FiX /></button>
    </li>
);

/** Existing photos that will be kept, plus newly chosen files. */
const PhotoPicker = ({kept, setKept, files, setFiles}) => {
    const previews = useMemo(() => files.map((file) => URL.createObjectURL(file)), [files]);
    useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews]);

    const add = (e) => {
        const chosen = Array.from(e.target.files);
        setFiles((current) => [...current, ...chosen]);
        // Allows the same file to be chosen again after removing it.
        e.target.value = '';
    };

    return (
        <div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 empty:hidden">
                {kept.map((url, i) => <Thumb key={url} src={url} label={`photo ${i + 1}`} onRemove={() => setKept(kept.filter((item) => item !== url))} />)}
                {previews.map((url, i) => <Thumb key={url} src={url} label={files[i]?.name || 'new photo'} onRemove={() => setFiles(files.filter((_, index) => index !== i))} />)}
            </ul>
            <label className="btn-outline mt-3 cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-brand-500">
                <FiUpload /> Choose photos
                <input type="file" accept="image/jpeg,image/png" multiple onChange={add} className="sr-only" />
            </label>
            <p className="mt-2 text-xs text-gray-500">{MIN_PHOTOS} to {MAX_PHOTOS} photos, JPG or PNG, up to 1 MB each.</p>
        </div>
    );
};

export default PhotoPicker;
