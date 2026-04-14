import { Link, useNavigate } from 'react-router-dom';
import AuthLayout   from '../components/AuthLayout';
import FormField    from '../components/FormField';
import useAuthForm  from '../hooks/useAuthForm';
import { login }    from '../services/authService';
import { setToken } from '../utils/auth';

const validate = ({ email, password }) => {
  const err = {};
  if (!email)                            err.email    = 'Email is required.';
  else if (!/\S+@\S+\.\S+/.test(email)) err.email    = 'Enter a valid email.';
  if (!password)                         err.password = 'Password is required.';
  return err;
};

export default function LoginPage() {
  const navigate = useNavigate();
  const { fields, errors, apiError, loading, onChange, submit } = useAuthForm({ email: '', password: '' }, validate);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await submit(login);
    if (data) { setToken(data.token); navigate('/', { replace: true }); }
  };

  return (
    <AuthLayout title="Sign in to your account">
      <form onSubmit={handleSubmit} noValidate>
        <FormField label="Email" name="email" type="email" value={fields.email} error={errors.email} onChange={onChange} placeholder="you@example.com" />
        <FormField label="Password" name="password" type="password" value={fields.password} error={errors.password} onChange={onChange} placeholder="••••••••" />
        {apiError && <p style={s.apiError}>{apiError}</p>}
        <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '0.7rem', fontSize: '0.95rem', marginTop: '0.25rem' }}>
          {loading ? 'Signing in…' : 'Sign In'}
        </button>
      </form>
      <p style={s.footer}>Don't have an account? <Link to="/signup" style={s.link}>Sign up</Link></p>
    </AuthLayout>
  );
}

const s = {
  apiError: { background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', borderRadius: '8px', padding: '0.6rem 0.85rem', fontSize: '0.85rem', marginBottom: '1rem' },
  footer:   { textAlign: 'center', marginTop: '1.25rem', fontSize: '0.88rem', color: 'var(--text2)' },
  link:     { color: 'var(--primary)', fontWeight: 600 },
};
