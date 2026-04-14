export default function Filters({ filters, onFilterChange, search, onSearchChange, categories }) {
  const handleFilter = (e) => onFilterChange({ ...filters, [e.target.name]: e.target.value });
  const clearAll = () => { onFilterChange({ from: '', to: '', category_id: '' }); onSearchChange(''); };
  const hasActive = filters.from || filters.to || filters.category_id || search;

  return (
    <div className="card" style={{ padding: '0.85rem 1rem', display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
      <input type="text" placeholder="🔍 Search…" value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="input" style={{ minWidth: '160px', flex: '1' }} />
      <input type="date" name="from" value={filters.from} onChange={handleFilter}
        className="input" style={{ minWidth: '140px' }} title="From date" />
      <input type="date" name="to" value={filters.to} onChange={handleFilter}
        className="input" style={{ minWidth: '140px' }} title="To date" />
      {categories && (
        <select name="category_id" value={filters.category_id} onChange={handleFilter}
          className="input" style={{ minWidth: '160px' }}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      )}
      {hasActive && (
        <button onClick={clearAll} className="btn btn-ghost" style={{ whiteSpace: 'nowrap' }}>✕ Clear</button>
      )}
    </div>
  );
}
