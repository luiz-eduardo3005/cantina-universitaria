import { NavLink, Outlet } from 'react-router-dom';
import { FiPackage, FiClipboard } from 'react-icons/fi';
import './AdminLayout.css';

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2 className="admin-sidebar-title">Painel Admin</h2>
        <nav className="admin-sidebar-nav">
          <NavLink
            to="/admin/produtos"
            className={({ isActive }) => `admin-sidebar-link ${isActive ? 'active' : ''}`}
          >
            <FiPackage /> Produtos
          </NavLink>
          <NavLink
            to="/admin/pedidos"
            className={({ isActive }) => `admin-sidebar-link ${isActive ? 'active' : ''}`}
          >
            <FiClipboard /> Pedidos
          </NavLink>
        </nav>
      </aside>

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}
