import useRecords  from '../hooks/useRecords';
import Filters     from '../components/Filters';
import RecordTable from '../components/RecordTable';
import RecordModal from '../components/RecordModal';
import { getIncome, addIncome, updateIncome, deleteIncome } from '../services/incomeService';
import { formatCurrency } from '../utils/formatters';
import { exportCSV, exportPDF } from '../utils/export';
import { useToast } from '../context/ToastContext';
import Spinner   from '../components/Spinner';
import PageError from '../components/PageError';

export default function IncomePage() {
  const toast = useToast();

  const {
    records, allRecords, loading, error,
    filters, setFilters, search, setSearch,
    modal, setModal, saving, deleting,
    save, remove, page, setPage, totalPages, totalCount,
  } = useRecords({ fetchFn: getIncome, addFn: addIncome, updateFn: updateIncome, deleteFn: deleteIncome, toast });

  const total = allRecords.reduce((s, r) => s + parseFloat(r.amount), 0);

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div>
          <h2 style={s.title}>Income</h2>
          {!loading && (
            <p style={s.sub}>
              {totalCount} record{totalCount !== 1 ? 's' : ''} · Total:{' '}
              <strong style={{ color: 'var(--success)' }}>{formatCurrency(total)}</strong>
            </p>
          )}
        </div>
        <div style={s.actions}>
          <button onClick={() => exportCSV(allRecords, 'income')} className="btn btn-ghost" title="Export CSV">⬇ CSV</button>
          <button onClick={() => exportPDF(allRecords, 'income')} className="btn btn-ghost" title="Export PDF">🖨 PDF</button>
          <button onClick={() => setModal({ mode: 'add' })} className="btn btn-success">+ Add Income</button>
        </div>
      </div>

      <Filters filters={filters} onFilterChange={setFilters} search={search} onSearchChange={setSearch} />

      {error && <PageError message={error} onRetry={reload} />}
      {loading
        ? <Spinner text="Loading income…" />
        : <RecordTable records={records} type="income"
            onEdit={(r) => setModal({ mode: 'edit', record: r })}
            onDelete={remove} deleting={deleting}
            page={page} totalPages={totalPages} totalCount={totalCount} onPageChange={setPage} />
      }

      {modal && (
        <RecordModal type="income" mode={modal.mode} record={modal.record}
          categories={[]} onSave={save} onClose={() => setModal(null)} saving={saving} />
      )}
    </div>
  );
}

const s = {
  page:    { display: 'flex', flexDirection: 'column', gap: '1.25rem' },
  header:  { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' },
  title:   { fontSize: '1.4rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.15rem' },
  sub:     { fontSize: '0.85rem', color: 'var(--text2)' },
  actions: { display: 'flex', gap: '0.5rem', flexWrap: 'wrap' },
};
