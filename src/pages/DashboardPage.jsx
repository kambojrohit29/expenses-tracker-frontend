import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line,
} from 'recharts';
import Spinner    from '../components/Spinner';
import PageError  from '../components/PageError';
import StatCard     from '../components/StatCard';
import useDashboard from '../hooks/useDashboard';
import { formatCurrency, formatDate } from '../utils/formatters';

const PIE_COLORS = ['#3b82f6','#10b981','#f59e0b','#ef4444','#8b5cf6','#06b6d4','#f97316','#ec4899'];

export default function DashboardPage() {
  const { loading, error, totalIncome, totalExpenses, balance, pieData, monthlyData, recent } = useDashboard();

  if (loading) return <Spinner text="Loading dashboard…" />;
  if (error)   return <PageError message={error} />;

  return (
    <div style={s.page}>
      <h2 style={s.pageTitle}>Dashboard</h2>

      {/* Stat cards */}
      <div style={s.statsRow}>
        <StatCard label="Total Income"   value={formatCurrency(totalIncome)}   color="var(--success)" />
        <StatCard label="Total Expenses" value={formatCurrency(totalExpenses)} color="var(--danger)" />
        <StatCard label="Balance" value={formatCurrency(balance)}
          color={balance >= 0 ? 'var(--primary)' : 'var(--danger)'}
          sub={balance >= 0 ? 'You are in the green ✓' : 'Spending exceeds income'} />
      </div>

      {/* Charts row */}
      <div style={s.chartsRow}>
        <div className="card" style={{ flex: 1, minWidth: '280px', padding: '1.25rem 1.5rem' }}>
          <p style={s.heading}>Expenses by Category</p>
          {pieData.length === 0 ? <Empty /> : (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                  {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(v)} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="card" style={{ flex: 2, minWidth: '320px', padding: '1.25rem 1.5rem' }}>
          <p style={s.heading}>Monthly Income vs Expenses</p>
          {monthlyData.length === 0 ? <Empty /> : (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={monthlyData} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text2)' }} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--text2)' }} tickFormatter={(v) => `$${v}`} />
                <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="income"   name="Income"   fill="#10b981" radius={[4,4,0,0]} />
                <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Line chart */}
      <div className="card" style={{ padding: '1.25rem 1.5rem' }}>
        <p style={s.heading}>Spending Trend</p>
        {monthlyData.length === 0 ? <Empty /> : (
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyData} margin={{ top: 4, right: 24, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text2)' }} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text2)' }} tickFormatter={(v) => `$${v}`} />
              <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px' }} />
              <Legend />
              <Line type="monotone" dataKey="income"   name="Income"   stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Recent transactions */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <p style={{ ...s.heading, padding: '1.25rem 1.5rem 0' }}>Recent Transactions</p>
        {recent.length === 0 ? <Empty /> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th className="hide-mobile">Description / Source</th>
                <th>Category</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((tx) => (
                <tr key={`${tx.kind}-${tx.id}`}>
                  <td style={{ whiteSpace: 'nowrap' }}>{formatDate(tx.date)}</td>
                  <td className="hide-mobile" style={{ color: 'var(--text2)' }}>{tx.description || tx.source || '—'}</td>
                  <td>
                    <span className={`badge ${tx.kind === 'income' ? 'badge-green' : 'badge-red'}`}>
                      {tx.category_name}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 700, color: tx.kind === 'income' ? 'var(--success)' : 'var(--danger)', whiteSpace: 'nowrap' }}>
                    {tx.kind === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function Empty() {
  return <p style={{ color: 'var(--text3)', fontSize: '0.88rem', textAlign: 'center', padding: '2rem 0' }}>No data yet.</p>;
}

const s = {
  page:      { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  pageTitle: { fontSize: '1.4rem', fontWeight: 700, color: 'var(--text)' },
  statsRow:  { display: 'flex', gap: '1rem', flexWrap: 'wrap' },
  chartsRow: { display: 'flex', gap: '1.5rem', flexWrap: 'wrap' },
  heading:   { fontSize: '0.88rem', fontWeight: 700, color: 'var(--text)', marginBottom: '1rem' },
};
