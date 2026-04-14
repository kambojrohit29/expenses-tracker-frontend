export default function PageError({ message = 'Something went wrong.', onRetry }) {
  return (
    <div style={s.wrap}>
      <span style={s.icon}>⚠️</span>
      <p style={s.msg}>{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn btn-ghost" style={{ marginTop: '0.5rem' }}>
          Try again
        </button>
      )}
    </div>
  );
}

const s = {
  wrap: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem', gap: '0.5rem' },
  icon: { fontSize: '2rem' },
  msg:  { color: 'var(--text2)', fontSize: '0.9rem', textAlign: 'center', maxWidth: '320px' },
};
