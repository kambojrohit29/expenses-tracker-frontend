import { useState, useEffect, useCallback } from 'react';

const PAGE_SIZE = 10;

export default function useRecords({ fetchFn, addFn, updateFn, deleteFn, toast }) {
  const [records,  setRecords]  = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState('');
  const [filters,  setFilters]  = useState({ from: '', to: '', category_id: '' });
  const [search,   setSearch]   = useState('');
  const [modal,    setModal]    = useState(null);
  const [saving,   setSaving]   = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [page,     setPage]     = useState(1);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filters.from)        params.from        = filters.from;
      if (filters.to)          params.to          = filters.to;
      if (filters.category_id) params.category_id = filters.category_id;
      const res = await fetchFn(params);
      setRecords(res.data);
      setPage(1);
    } catch (err) {
      setError(err.userMessage || 'Failed to load records.');
    } finally {
      setLoading(false);
    }
  }, [fetchFn, filters]);

  useEffect(() => { load(); }, [load]);

  const save = async (formData) => {
    setSaving(true);
    try {
      if (modal.mode === 'add') {
        const res = await addFn(formData);
        setRecords((prev) => [res.data, ...prev]);
        toast?.('Record added successfully.', 'success');
      } else {
        await updateFn(modal.record.id, formData);
        toast?.('Record updated.', 'success');
        await load();
      }
      setModal(null);
    } catch (err) {
      const msg = err.userMessage || err.message || 'Save failed.';
      toast?.(msg, 'error');
      throw new Error(msg);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    setDeleting(id);
    try {
      await deleteFn(id);
      setRecords((prev) => prev.filter((r) => r.id !== id));
      toast?.('Record deleted.', 'success');
    } catch (err) {
      const msg = err.userMessage || 'Delete failed.';
      toast?.(msg, 'error');
      setError(msg);
    } finally {
      setDeleting(null);
    }
  };

  // client-side search
  const filtered = records.filter((r) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return Object.values(r).some((v) => String(v).toLowerCase().includes(q));
  });

  // pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage   = Math.min(page, totalPages);
  const paginated  = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return {
    records: paginated, allRecords: filtered,
    loading, error,
    filters, setFilters,
    search,  setSearch,
    modal,   setModal,
    saving,  deleting,
    save,    remove,    reload: load,
    page: safePage, setPage, totalPages, totalCount: filtered.length,
  };
}
