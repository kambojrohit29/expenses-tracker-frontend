export const exportCSV = (records, type) => {
  const isExpense = type === 'expense';
  const headers = isExpense
    ? ['Date', 'Category', 'Description', 'Amount', 'Recurring']
    : ['Date', 'Source', 'Amount', 'Recurring'];

  const rows = records.map((r) =>
    isExpense
      ? [r.date, r.category_name, r.description || '', r.amount, r.recurring || 'none']
      : [r.date, r.source, r.amount, r.recurring || 'none']
  );

  const csv = [headers, ...rows]
    .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `${type}s-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

export const exportPDF = (records, type) => {
  const isExpense = type === 'expense';
  const title     = isExpense ? 'Expenses Report' : 'Income Report';
  const date      = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  const rows = records.map((r) =>
    isExpense
      ? `<tr><td>${r.date}</td><td>${r.category_name}</td><td>${r.description || '—'}</td><td style="text-align:right;color:#ef4444">-$${parseFloat(r.amount).toFixed(2)}</td></tr>`
      : `<tr><td>${r.date}</td><td>${r.source}</td><td style="text-align:right;color:#10b981">+$${parseFloat(r.amount).toFixed(2)}</td></tr>`
  ).join('');

  const headers = isExpense
    ? '<tr><th>Date</th><th>Category</th><th>Description</th><th style="text-align:right">Amount</th></tr>'
    : '<tr><th>Date</th><th>Source</th><th style="text-align:right">Amount</th></tr>';

  const total = records.reduce((s, r) => s + parseFloat(r.amount), 0);

  const html = `<!DOCTYPE html><html><head><title>${title}</title>
  <style>
    body { font-family: Inter, sans-serif; padding: 2rem; color: #1e293b; }
    h1   { font-size: 1.4rem; margin-bottom: 0.25rem; }
    p    { color: #64748b; font-size: 0.85rem; margin-bottom: 1.5rem; }
    table { width: 100%; border-collapse: collapse; font-size: 0.875rem; }
    th { background: #f8fafc; padding: 0.6rem 0.75rem; text-align: left; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.05em; color: #94a3b8; border-bottom: 2px solid #e2e8f0; }
    td { padding: 0.6rem 0.75rem; border-bottom: 1px solid #f1f5f9; }
    .total { margin-top: 1rem; text-align: right; font-weight: 700; font-size: 1rem; }
  </style></head><body>
  <h1>${title}</h1><p>Generated on ${date}</p>
  <table><thead>${headers}</thead><tbody>${rows}</tbody></table>
  <p class="total">Total: $${total.toFixed(2)}</p>
  </body></html>`;

  const win = window.open('', '_blank');
  win.document.write(html);
  win.document.close();
  win.print();
};
