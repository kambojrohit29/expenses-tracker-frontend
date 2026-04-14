export default function AuthLayout({ title, children }) {
  return (
    <div style={s.backdrop}>
      <div style={s.card}>
        <h1 style={s.brand}>💰 ExpenseTracker</h1>
        <h2 style={s.title}>{title}</h2>
        {children}
      </div>
    </div>
  );
}

const s = {
  backdrop: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', padding: '1rem' },
  card:     { background: 'var(--surface)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)', padding: '2.5rem 2rem', width: '100%', maxWidth: '420px' },
  brand:    { textAlign: 'center', fontSize: '1.3rem', marginBottom: '0.25rem', color: 'var(--text)' },
  title:    { textAlign: 'center', fontSize: '1rem', fontWeight: 600, color: 'var(--text2)', marginBottom: '1.75rem' },
};
