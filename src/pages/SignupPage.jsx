import { Link, useNavigate } from 'react-router-dom';
import AuthLayout   from '../components/AuthLayout';
import FormField    from '../components/FormField';
import useAuthForm  from '../hooks/useAuthForm';
import { signup }   from '../services/authService';
import { setToken } from '../utils/auth';

const validate = ({ name, email, password, confirm }) => {
  const err = {};
  if (!name || name.trim().length < 2)        err.name     = 'Name must be at least 2 characters.';
  if (!email)                                  err.email    = 'Email is required.';
  else if (!/\S+@\S+\.\S+/.test(email))       err.email    = 'Enter a valid email.';
  if (!password)                               err.password = 'Password is required.';
  else if (password.length < 6)               err.password = 'Password must be at least 6 characters.';
  if (!confirm)                                err.confirm  = 'Please confirm your password.';
  else if (confirm !== password)              err.confirm  = 'Passwords do not match.';
  return err;
};

export default function SignupPage() {
  const navigate = useNavigate();
  const { fields, errors, apiError, loading, onChange, submit } = useAuthForm(
    { name: '', email: '', password: '', confirm: '' }, validate
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await submit(({ name, email, password }) => signup({ name, email, password }));
    if (data) { setToken(data.token); navigate('/', { replace: true }); }
  };

  return (
    <AuthLayout title="Create your account">
      <form onSubmit={handleSubmit} noValidate>
        <FormField label="Full Name"        name="name"     value={fields.name}     error={errors.name}     onChange={onChange} placeholder="John Doe" />
        <FormField label="Email"            name="email"    type="email"  value={fields.email}    error={errors.email}    onChange={onChange} placeholder="you@example.com" />
        <FormField label="Password"         name="password" type="password" value={fields.password} error={errors.password} onChange={onChange} placeholder="Min. 6 characters" />
        <FormField label="Confirm Password" name="confirm"  type="password" value={fields.confirm}  error={errors.confirm}  onChange={onChange} placeholder="••••••••" />
        {apiError && <p style={s.apiError}>{apiError}</p>}
        <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '0.7rem', fontSize: '0.95rem', marginTop: '0.25rem' }}>
          {loading ? 'Creating account…' : 'Create Account'}
        </button>
      </form>
      <p style={s.footer}>Already have an account? <Link to="/login" style={s.link}>Sign in</Link></p>
    </AuthLayout>
  );
}

const s = {
  apiError: { background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', borderRadius: '8px', padding: '0.6rem 0.85rem', fontSize: '0.85rem', marginBottom: '1rem' },
  footer:   { textAlign: 'center', marginTop: '1.25rem', fontSize: '0.88rem', color: 'var(--text2)' },
  link:     { color: 'var(--primary)', fontWeight: 600 },
};
