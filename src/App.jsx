import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import Navbar         from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import LoginPage      from './pages/LoginPage';
import SignupPage     from './pages/SignupPage';
import DashboardPage  from './pages/DashboardPage';
import ExpensesPage   from './pages/ExpensesPage';
import IncomePage     from './pages/IncomePage';
import BudgetsPage    from './pages/BudgetsPage';
import CategoriesPage from './pages/CategoriesPage';

function AppLayout() {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login"  element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
              <Route path="/"           element={<DashboardPage />} />
              <Route path="/expenses"   element={<ExpensesPage />} />
              <Route path="/income"     element={<IncomePage />} />
              <Route path="/budgets"    element={<BudgetsPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </ThemeProvider>
  );
}
