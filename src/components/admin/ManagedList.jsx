import {useCallback, useEffect, useState} from "react";
import {FiTrash2} from "react-icons/fi";

/** Paged list whose rows can be deleted after a second, confirming click. */
const ManagedList = ({title, noun, load, remove, nameOf, renderRow, headerAction, rowAction}) => {
    const [page, setPage] = useState(1);
    const [state, setState] = useState({items: [], totalPages: 1, loading: true});
    const [confirming, setConfirming] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');

    const refresh = useCallback(async () => {
        try {
            const {items, pagination} = await load(page);
            // Deleting the last row of a page leaves it empty, so step back.
            if (!items.length && page > 1) return setPage(page - 1);
            setState({items, totalPages: pagination.totalPages, loading: false});
        } catch (err) {
            setError(err.message);
            setState((previous) => ({...previous, loading: false}));
        }
    }, [load, page]);

    useEffect(() => {
        document.title = `3ird Shortlet | Admin ${title}`;
        refresh();
    }, [refresh, title]);

    const confirmDelete = async (item) => {
        setBusy(true);
        setError('');
        setNotice('');
        try {
            await remove(item.id);
            setNotice(`${nameOf(item)} was deleted.`);
            await refresh();
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
            setConfirming(null);
        }
    };

    return (
        <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-3xl font-semibold text-brand-800">{title}</h1>
                {headerAction}
            </div>
            {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            {notice && <p role="status" className="mb-4 rounded-xl bg-brand-50 p-3 text-sm text-brand-700">{notice}</p>}

            {state.loading ? <p role="status" className="text-sm text-gray-500">Loading…</p> : state.items.length === 0 ? (
                <p className="text-sm text-gray-500">No {noun}s to show.</p>
            ) : (
                <ul className="divide-y divide-sand-200 rounded-2xl border border-sand-200 bg-white">
                    {state.items.map((item) => (
                        <li key={item.id} className="flex flex-wrap items-center gap-4 p-4">
                            <div className="flex min-w-0 flex-1 items-center gap-4">{renderRow(item)}</div>
                            {confirming === item.id ? (
                                <div role="group" aria-label={`Confirm deleting ${nameOf(item)}`} className="flex flex-wrap items-center gap-2 text-sm">
                                    <span className="font-semibold text-red-700">Delete permanently?</span>
                                    <button type="button" disabled={busy} onClick={() => confirmDelete(item)} className="btn border-red-700 bg-red-700 !px-4 !py-2 text-white disabled:opacity-60">{busy ? 'Deleting…' : 'Delete'}</button>
                                    <button type="button" disabled={busy} onClick={() => setConfirming(null)} className="btn border-sand-200 !px-4 !py-2">Keep</button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-1">
                                    {rowAction?.(item)}
                                    <button type="button" onClick={() => setConfirming(item.id)} aria-label={`Delete ${nameOf(item)}`} className="rounded-full p-3 text-red-700 hover:bg-red-50"><FiTrash2 /></button>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}

            {state.totalPages > 1 && (
                <nav aria-label="Pagination" className="mt-6 flex items-center justify-center gap-4 text-sm font-semibold">
                    <button type="button" className="btn-outline !py-2 disabled:opacity-30" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
                    <span>Page {page} of {state.totalPages}</span>
                    <button type="button" className="btn-outline !py-2 disabled:opacity-30" disabled={page >= state.totalPages} onClick={() => setPage(page + 1)}>Next</button>
                </nav>
            )}
        </div>
    );
};

export default ManagedList;
