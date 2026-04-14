# Expenses Calculator — Frontend

React 18 app built with Vite for the Expenses Calculator.

---

## Tech Stack

| Item       | Detail             |
|------------|--------------------|
| Framework  | React v18          |
| Bundler    | Vite v4            |
| Routing    | React Router v6    |
| HTTP       | Axios              |
| Charts     | Recharts           |
| Port       | `5173`             |

---

## Getting Started

### Prerequisites
- Node.js v18+

### Install & Run

```bash
npm install
npm run dev       # dev server → http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview production build
npm run lint      # ESLint
```

### Environment Variables

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Dependencies

| Package          | Version | Purpose              |
|------------------|---------|----------------------|
| react            | ^18.2   | UI library           |
| react-dom        | ^18.2   | DOM rendering        |
| react-router-dom | ^6.x    | Client-side routing  |
| axios            | ^1.x    | HTTP client          |
| recharts         | ^2.x    | Chart components     |

---

## Routing

| Path          | Page           | Protected |
|---------------|----------------|-----------|
| `/login`      | LoginPage      | No        |
| `/signup`     | SignupPage      | No        |
| `/`           | DashboardPage  | Yes       |
| `/expenses`   | ExpensesPage   | Yes       |
| `/income`     | IncomePage     | Yes       |
| `/budgets`    | BudgetsPage    | Yes       |
| `/categories` | CategoriesPage | Yes       |

Protected routes redirect to `/login` when no JWT is in `localStorage`.

---

## Project Structure

```
frontend/src/
├── components/
│   ├── AuthLayout.jsx       → Card wrapper for auth pages
│   ├── ErrorBoundary.jsx    → Catches render errors app-wide
│   ├── Filters.jsx          → Date + category + search filter bar
│   ├── FormField.jsx        → Label + input + inline error
│   ├── Navbar.jsx           → Sticky nav, theme toggle, hamburger
│   ├── PageError.jsx        → Error state with retry button
│   ├── Pagination.jsx       → Page buttons with ellipsis
│   ├── ProtectedRoute.jsx   → Auth guard
│   ├── RecordModal.jsx      → Add/edit modal (expense + income)
│   ├── RecordTable.jsx      → Table with pagination + recurring badge
│   ├── Spinner.jsx          → Loading spinner
│   └── StatCard.jsx         → Summary stat tile
├── context/
│   ├── ThemeContext.jsx     → Dark/light mode, persisted
│   └── ToastContext.jsx     → Global toast notifications
├── hooks/
│   ├── useAuthForm.js       → Auth form state + validation
│   ├── useDashboard.js      → Dashboard data fetching + derivation
│   └── useRecords.js        → Generic CRUD + filters + pagination
├── pages/
│   ├── LoginPage.jsx
│   ├── SignupPage.jsx
│   ├── DashboardPage.jsx
│   ├── ExpensesPage.jsx
│   ├── IncomePage.jsx
│   ├── BudgetsPage.jsx
│   └── CategoriesPage.jsx
├── services/
│   ├── api.js               → Axios instance, JWT interceptor, timeout
│   ├── authService.js
│   ├── expenseService.js
│   ├── incomeService.js
│   ├── categoryService.js
│   └── budgetService.js
├── utils/
│   ├── auth.js              → getToken, setToken, clearToken
│   ├── export.js            → exportCSV, exportPDF
│   └── formatters.js        → formatCurrency, formatDate
├── App.jsx                  → Router + ThemeProvider + ToastProvider
├── main.jsx                 → Entry point + ErrorBoundary
└── index.css                → CSS custom properties + utility classes
```

---

## Changelog

### [Initial Setup]
- Initialized with Vite v4 + React 18 (Node 18 compatible)

### [Project Structure & Routing]
- Installed axios, react-router-dom, recharts
- Created folder structure, service modules, utils
- `ProtectedRoute`, `Navbar`, page stubs
- React Router v6 with Outlet layout

### [Auth Pages]
- `useAuthForm` hook, `AuthLayout`, `FormField`
- Login + Signup with validation, JWT storage, redirect

### [Dashboard]
- `useDashboard` hook, `StatCard`
- Pie, Bar, Line charts via Recharts
- Recent transactions table

### [Expenses & Income Pages]
- `useRecords` generic hook
- `Filters`, `RecordModal`, `RecordTable`
- Full CRUD, search, running total

### [UX/UI Overhaul]
- Dark/light mode — CSS custom properties + ThemeContext
- Toast notifications — ToastContext, auto-dismiss
- Responsive — hamburger nav, adaptive columns
- CSV + PDF export
- Recurring transactions field + badge
- Pagination — 10/page, ellipsis

### [Production Ready]
- `ErrorBoundary` — catches render errors app-wide
- `Spinner` — consistent loading states everywhere
- `PageError` — error state with retry button
- `api.js` — 15s timeout, `err.userMessage` normalisation
- `main.jsx` wrapped in ErrorBoundary
- All loading/error states upgraded across pages and hooks
