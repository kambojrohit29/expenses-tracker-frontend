import { useState, useEffect } from 'react';
import { getExpenses } from '../services/expenseService';
import { getIncome }   from '../services/incomeService';

const monthLabel = (dateStr) => {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};

export default function useDashboard() {
  const [expenses,  setExpenses]  = useState([]);
  const [income,    setIncome]    = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [expRes, incRes] = await Promise.all([getExpenses(), getIncome()]);
        setExpenses(expRes.data);
        setIncome(incRes.data);
      } catch (err) {
        setError(err.userMessage || 'Failed to load dashboard data.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // ── Summary ──────────────────────────────────────────────────────────────
  const totalExpenses = expenses.reduce((s, e) => s + parseFloat(e.amount), 0);
  const totalIncome   = income.reduce((s, i)   => s + parseFloat(i.amount), 0);
  const balance       = totalIncome - totalExpenses;

  // ── Pie: expenses by category ─────────────────────────────────────────────
  const categoryMap = {};
  expenses.forEach(({ category_name, amount }) => {
    categoryMap[category_name] = (categoryMap[category_name] || 0) + parseFloat(amount);
  });
  const pieData = Object.entries(categoryMap).map(([name, value]) => ({ name, value: parseFloat(value.toFixed(2)) }));

  // ── Bar + Line: per-month aggregates (last 6 months) ─────────────────────
  const monthMap = {};
  const ensure = (m) => { if (!monthMap[m]) monthMap[m] = { month: m, income: 0, expenses: 0 }; };

  income.forEach(({ date, amount })   => { const m = monthLabel(date); ensure(m); monthMap[m].income   += parseFloat(amount); });
  expenses.forEach(({ date, amount }) => { const m = monthLabel(date); ensure(m); monthMap[m].expenses += parseFloat(amount); });

  const monthlyData = Object.values(monthMap)
    .sort((a, b) => a.month.localeCompare(b.month))
    .slice(-6)
    .map((r) => ({
      month:    r.month,
      income:   parseFloat(r.income.toFixed(2)),
      expenses: parseFloat(r.expenses.toFixed(2)),
    }));

  // ── Recent transactions (last 5, mixed) ──────────────────────────────────
  const recent = [
    ...expenses.map((e) => ({ ...e, kind: 'expense' })),
    ...income.map((i)   => ({ ...i, kind: 'income',  category_name: i.source })),
  ]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return { loading, error, totalIncome, totalExpenses, balance, pieData, monthlyData, recent };
}
