export default function Pagination({ page, totalPages, totalCount, pageSize = 10, onPageChange }) {
  if (totalPages <= 1) return null;

  const from  = (page - 1) * pageSize + 1;
  const to    = Math.min(page * pageSize, totalCount);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  // show at most 5 page buttons around current
  const visible = pages.filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1);

  return (
    <div className="pagination">
      <span>Showing {from}–{to} of {totalCount}</span>
      <div className="pagination-pages">
        <button className="page-btn" disabled={page === 1} onClick={() => onPageChange(page - 1)}>‹</button>
        {visible.map((p, i) => {
          const prev = visible[i - 1];
          return (
            <>
              {prev && p - prev > 1 && <span key={`gap-${p}`} style={{ padding: '0 4px', color: 'var(--text3)', alignSelf: 'center' }}>…</span>}
              <button key={p} className={`page-btn${p === page ? ' active' : ''}`} onClick={() => onPageChange(p)}>{p}</button>
            </>
          );
        })}
        <button className="page-btn" disabled={page === totalPages} onClick={() => onPageChange(page + 1)}>›</button>
      </div>
    </div>
  );
}
