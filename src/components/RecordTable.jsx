import { formatCurrency, formatDate } from '../utils/formatters';
import Pagination from './Pagination';

const RECUR_LABELS = { daily: 'Daily', weekly: 'Weekly', monthly: 'Monthly', yearly: 'Yearly' };

export default function RecordTable({ records, type, onEdit, onDelete, deleting, page, totalPages, totalCount, onPageChange }) {
  const isExpense = type === 'expense';

  if (totalCount === 0)
    return <p style={{ textAlign: 'center', padding: '3rem', color: 'var(--text3)', fontSize: '0.9rem' }}>No records found. Try adjusting your filters or add a new entry.</p>;

  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              {isExpense
                ? <><th>Category</th><th className="hide-mobile">Description</th></>
                : <th>Source</th>
              }
              <th>Recurring</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
              <th style={{ textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.id}>
                <td style={{ whiteSpace: 'nowrap' }}>{formatDate(r.date)}</td>
                {isExpense ? (
                  <>
                    <td><span className="badge badge-blue">{r.category_name}</span></td>
                    <td className="hide-mobile" style={{ color: 'var(--text2)' }}>{r.description || '—'}</td>
                  </>
                ) : (
                  <td style={{ fontWeight: 500 }}>{r.source}</td>
                )}
                <td>
                  {r.recurring && r.recurring !== 'none'
                    ? <span className="badge badge-purple">{RECUR_LABELS[r.recurring]}</span>
                    : <span style={{ color: 'var(--text3)', fontSize: '0.8rem' }}>—</span>
                  }
                </td>
                <td style={{ textAlign: 'right', fontWeight: 700, color: isExpense ? 'var(--danger)' : 'var(--success)', whiteSpace: 'nowrap' }}>
                  {isExpense ? '-' : '+'}{formatCurrency(r.amount)}
                </td>
                <td style={{ textAlign: 'center', whiteSpace: 'nowrap' }}>
                  <button onClick={() => onEdit(r)} className="btn btn-ghost" style={{ padding: '0.28rem 0.7rem', fontSize: '0.78rem', marginRight: '0.35rem' }}>Edit</button>
                  <button onClick={() => onDelete(r.id)} disabled={deleting === r.id}
                    className="btn btn-danger" style={{ padding: '0.28rem 0.7rem', fontSize: '0.78rem' }}>
                    {deleting === r.id ? '…' : 'Delete'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} totalPages={totalPages} totalCount={totalCount} onPageChange={onPageChange} />
    </div>
  );
}
