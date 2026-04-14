export default function StatCard({ label, value, color = 'var(--text)', sub }) {
  return (
    <div className="card" style={s.card}>
      <span style={s.label}>{label}</span>
      <span style={{ ...s.value, color }}>{value}</span>
      {sub && <span style={s.sub}>{sub}</span>}
    </div>
  );
}

const s = {
  card:  { padding: '1.25rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', flex: 1, minWidth: '180px' },
  label: { fontSize: '0.72rem', fontWeight: 700, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.06em' },
  value: { fontSize: '1.7rem', fontWeight: 800, letterSpacing: '-0.02em' },
  sub:   { fontSize: '0.78rem', color: 'var(--text3)' },
};
