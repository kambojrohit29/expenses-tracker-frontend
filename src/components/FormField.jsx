export default function FormField({ label, name, type = 'text', value, error, onChange, placeholder }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', marginBottom: '1rem' }}>
      <label style={{ fontSize: '0.83rem', fontWeight: 600, color: 'var(--text2)' }}>{label}</label>
      <input
        name={name} type={type} value={value} onChange={onChange} placeholder={placeholder}
        className={`input${error ? ' error' : ''}`}
        autoComplete={type === 'password' ? 'current-password' : name}
      />
      {error && <span style={{ fontSize: '0.78rem', color: 'var(--danger)' }}>{error}</span>}
    </div>
  );
}
