import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { clearToken } from '../utils/auth';
import { useTheme } from '../context/ThemeContext';

const links = [
  { to: '/',           label: '📊 Dashboard'  },
  { to: '/expenses',   label: '💸 Expenses'   },
  { to: '/income',     label: '💰 Income'     },
  { to: '/budgets',    label: '🎯 Budgets'    },
  { to: '/categories', label: '🏷️ Categories' },
];

export default function Navbar() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => { clearToken(); navigate('/login'); };

  return (
    <nav style={{ ...s.nav, background: 'var(--nav-bg)' }}>
      <div style={s.inner}>
        {/* Brand */}
        <span style={s.brand}>💰 ExpenseTracker</span>

        {/* Desktop links */}
        <div style={s.desktopLinks}>
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'}
              style={({ isActive }) => ({ ...s.link, ...(isActive ? s.active : {}) })}>
              {label}
            </NavLink>
          ))}
        </div>

        {/* Right controls */}
        <div style={s.controls}>
          <button onClick={toggleTheme} style={s.iconBtn} title="Toggle theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button onClick={handleLogout} style={s.logoutBtn} className="hide-mobile">
            Logout
          </button>
          {/* Hamburger */}
          <button onClick={() => setMenuOpen((o) => !o)} style={s.iconBtn} className="show-mobile">
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={s.mobileMenu}>
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'}
              onClick={() => setMenuOpen(false)}
              style={({ isActive }) => ({ ...s.mobileLink, ...(isActive ? s.mobileActive : {}) })}>
              {label}
            </NavLink>
          ))}
          <button onClick={handleLogout} style={s.mobileLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
}

const s = {
  nav:         { position: 'sticky', top: 0, zIndex: 50, borderBottom: '1px solid var(--border)' },
  inner:       { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 1.5rem', height: '56px', maxWidth: '1280px', margin: '0 auto' },
  brand:       { fontWeight: 800, fontSize: '1rem', color: '#fff', letterSpacing: '-0.01em', whiteSpace: 'nowrap' },
  desktopLinks:{ display: 'flex', alignItems: 'center', gap: '0.25rem', '@media(max-width:768px)': { display: 'none' } },
  link:        { color: 'var(--nav-text)', fontSize: '0.85rem', fontWeight: 500, padding: '0.4rem 0.75rem', borderRadius: '6px', transition: 'all 0.15s' },
  active:      { color: 'var(--nav-active)', background: 'rgba(255,255,255,0.1)', fontWeight: 700 },
  controls:    { display: 'flex', alignItems: 'center', gap: '0.5rem' },
  iconBtn:     { background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '8px', padding: '0.35rem 0.6rem', cursor: 'pointer', fontSize: '1rem', color: '#fff', transition: 'background 0.15s' },
  logoutBtn:   { background: 'var(--danger)', color: '#fff', border: 'none', borderRadius: '8px', padding: '0.38rem 0.9rem', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600 },
  mobileMenu:  { display: 'flex', flexDirection: 'column', padding: '0.75rem 1rem 1rem', gap: '0.25rem', borderTop: '1px solid var(--border)', background: 'var(--nav-bg)' },
  mobileLink:  { color: 'var(--nav-text)', fontSize: '0.9rem', fontWeight: 500, padding: '0.6rem 0.75rem', borderRadius: '8px' },
  mobileActive:{ color: 'var(--nav-active)', background: 'rgba(255,255,255,0.1)', fontWeight: 700 },
  mobileLogout:{ marginTop: '0.5rem', background: 'var(--danger)', color: '#fff', border: 'none', borderRadius: '8px', padding: '0.6rem', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600 },
};
