import { useState, useEffect } from 'react';
import FormField from './FormField';

const today = () => new Date().toISOString().split('T')[0];

const EXPENSE_INIT = { category_id: '', amount: '', description: '', date: today(), recurring: 'none' };
const INCOME_INIT  = { source: '', amount: '', date: today(), recurring: 'none' };

const validateExpense = ({ category_id, amount, date }) => {
  const e = {};
  if (!category_id)                            e.category_id = 'Category is required.';
  if (!amount || isNaN(amount) || +amount <= 0) e.amount      = 'Enter a valid positive amount.';
  if (!date)                                   e.date        = 'Date is required.';
  return e;
};

const validateIncome = ({ source, amount, date }) => {
  const e = {};
  if (!source?.trim())                         e.source = 'Source is required.';
  if (!amount || isNaN(amount) || +amount <= 0) e.amount = 'Enter a valid positive amount.';
  if (!date)                                   e.date   = 'Date is required.';
  return e;
};

export default function RecordModal({ type, mode, record, categories, onSave, onClose, saving }) {
  const isExpense = type === 'expense';
  const [form,   setForm]   = useState(isExpense ? EXPENSE_INIT : INCOME_INIT);
  const [errors, setErrors] = useState({});
  const [apiErr, setApiErr] = useState('');

  useEffect(() => {
    if (mode === 'edit' && record) {
      setForm(isExpense
        ? { category_id: record.category_id, amount: record.amount, description: record.description || '', date: record.date, recurring: record.recurring || 'none' }
        : { source: record.source, amount: record.amount, date: record.date, recurring: record.recurring || 'none' }
      );
    }
  }, [mode, record, isExpense]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: '' }));
    setApiErr('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = isExpense ? validateExpense(form) : validateIncome(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    try {
      await onSave(isExpense
        ? { category_id: Number(form.category_id), amount: Number(form.amount), description: form.description, date: form.date, recurring: form.recurring }
        : { source: form.source.trim(), amount: Number(form.amount), date: form.date, recurring: form.recurring }
      );
    } catch (err) {
      setApiErr(err.message);
    }
  };

  return (
    <div style={s.backdrop} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={s.modal}>
        <div style={s.header}>
          <h3 style={s.title}>{mode === 'add' ? 'Add' : 'Edit'} {isExpense ? 'Expense' : 'Income'}</h3>
          <button onClick={onClose} style={s.close}>✕</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {isExpense ? (
            <>
              <div style={s.group}>
                <label style={s.label}>Category</label>
                <select name="category_id" value={form.category_id} onChange={onChange}
                  className={`input${errors.category_id ? ' error' : ''}`}>
                  <option value="">Select category…</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                {errors.category_id && <span style={s.err}>{errors.category_id}</span>}
              </div>
              <FormField label="Amount ($)" name="amount" type="number" value={form.amount} error={errors.amount} onChange={onChange} placeholder="0.00" />
              <FormField label="Description" name="description" value={form.description} error={errors.description} onChange={onChange} placeholder="Optional" />
            </>
          ) : (
            <>
              <FormField label="Source" name="source" value={form.source} error={errors.source} onChange={onChange} placeholder="e.g. Salary, Freelance" />
              <FormField label="Amount ($)" name="amount" type="number" value={form.amount} error={errors.amount} onChange={onChange} placeholder="0.00" />
            </>
          )}

          <FormField label="Date" name="date" type="date" value={form.date} error={errors.date} onChange={onChange} />

          <div style={s.group}>
            <label style={s.label}>Recurring</label>
            <select name="recurring" value={form.recurring} onChange={onChange} className="input">
              <option value="none">One-time</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>

          {apiErr && <p style={s.apiErr}>{apiErr}</p>}

          <div style={s.actions}>
            <button type="button" onClick={onClose} className="btn btn-ghost">Cancel</button>
            <button type="submit" disabled={saving} className={`btn ${isExpense ? 'btn-primary' : 'btn-success'}`}>
              {saving ? 'Saving…' : mode === 'add' ? `Add ${isExpense ? 'Expense' : 'Income'}` : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const s = {
  backdrop: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1rem' },
  modal:    { background: 'var(--surface)', borderRadius: 'var(--radius-lg)', padding: '1.75rem', width: '100%', maxWidth: '460px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' },
  header:   { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title:    { fontSize: '1.05rem', fontWeight: 700, color: 'var(--text)' },
  close:    { background: 'none', border: 'none', fontSize: '1.1rem', cursor: 'pointer', color: 'var(--text3)', padding: '0.25rem' },
  group:    { display: 'flex', flexDirection: 'column', gap: '0.3rem', marginBottom: '1rem' },
  label:    { fontSize: '0.83rem', fontWeight: 600, color: 'var(--text2)' },
  err:      { fontSize: '0.78rem', color: 'var(--danger)' },
  apiErr:   { background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', borderRadius: '8px', padding: '0.55rem 0.8rem', fontSize: '0.83rem', marginBottom: '0.75rem' },
  actions:  { display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' },
};
