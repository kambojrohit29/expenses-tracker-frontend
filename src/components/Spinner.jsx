export default function Spinner({ size = 32, text = '' }) {
  return (
    <div style={s.wrap}>
      <div style={{ ...s.ring, width: size, height: size, borderWidth: size / 8 }} />
      {text && <p style={s.text}>{text}</p>}
    </div>
  );
}

const s = {
  wrap: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', padding: '3rem' },
  ring: { borderRadius: '50%', border: '4px solid var(--border)', borderTopColor: 'var(--primary)', animation: 'spin 0.7s linear infinite' },
  text: { color: 'var(--text3)', fontSize: '0.88rem' },
};

// inject keyframe once
if (typeof document !== 'undefined' && !document.getElementById('spinner-style')) {
  const style = document.createElement('style');
  style.id = 'spinner-style';
  style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
  document.head.appendChild(style);
}
