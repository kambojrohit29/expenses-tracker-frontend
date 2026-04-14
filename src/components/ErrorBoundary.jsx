import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { hasError: false, message: '' };

  static getDerivedStateFromError(err) {
    return { hasError: true, message: err.message };
  }

  componentDidCatch(err, info) {
    console.error('ErrorBoundary caught:', err, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div style={s.wrap}>
        <span style={s.icon}>💥</span>
        <h2 style={s.title}>Something went wrong</h2>
        <p style={s.msg}>{this.state.message}</p>
        <button style={s.btn} onClick={() => window.location.reload()}>Reload page</button>
      </div>
    );
  }
}

const s = {
  wrap:  { minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', padding: '2rem', background: 'var(--bg)' },
  icon:  { fontSize: '3rem' },
  title: { fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)' },
  msg:   { color: 'var(--text2)', fontSize: '0.9rem', maxWidth: '400px', textAlign: 'center' },
  btn:   { marginTop: '0.5rem', padding: '0.6rem 1.5rem', background: 'var(--primary)', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 },
};
