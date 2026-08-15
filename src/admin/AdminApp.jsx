import './admin.css';

/**
 * Admin Portal — placeholder shell.
 *
 * This folder is reserved for Phase 2 (auth, dashboard, product/category/
 * order/customer management, content & language management, settings — see
 * the project brief). Building it here first, so routing and structure are
 * already wired up:
 *
 *   src/admin/
 *     AdminApp.jsx        <- this file; mounted at /admin/* in App.jsx
 *     pages/              <- Login, Dashboard, Products, Categories, Orders,
 *                            Customers, Content, Settings (to be added)
 *     components/         <- AdminSidebar, AdminTopbar, DataTable, etc.
 *     context/            <- AdminAuthContext (session persistence + guard)
 *
 * It intentionally does not share styles or components with the customer
 * site — a real admin portal gets its own visual language — so nothing here
 * touches src/styles or src/components.
 */
export default function AdminApp() {
  return (
    <div className="admin-placeholder">
      <div className="admin-placeholder-card">
        <h1>Admin Portal</h1>
        <p>
          This is scaffolded and ready for Phase 2: secure login, the
          dashboard, and full product / category / order / customer /
          content management.
        </p>
        <a href="/">← Back to site</a>
      </div>
    </div>
  );
}
