import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiShoppingCart, FiMenu, FiX, FiUser, FiLogOut, FiSettings } from 'react-icons/fi';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import CartDrawer from '../CartDrawer/CartDrawer';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { itemCount } = useCart();
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="header">
        <div className="header-container">
          <Link to="/" className="header-logo" onClick={closeMenu}>
            🍽️ <span>Cantina</span>
          </Link>

          <nav className={`header-nav ${menuOpen ? 'open' : ''}`}>
            <Link
              to="/"
              className={`header-link ${isActive('/') ? 'active' : ''}`}
              onClick={closeMenu}
            >
              Início
            </Link>
            <Link
              to="/cardapio"
              className={`header-link ${isActive('/cardapio') ? 'active' : ''}`}
              onClick={closeMenu}
            >
              Cardápio
            </Link>
            {isAuthenticated && (
              <Link
                to="/pedidos"
                className={`header-link ${isActive('/pedidos') ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Meus Pedidos
              </Link>
            )}
            {isAdmin && (
              <Link
                to="/admin/produtos"
                className={`header-link ${isActive('/admin/produtos') || isActive('/admin/pedidos') ? 'active' : ''}`}
                onClick={closeMenu}
              >
                <FiSettings size={14} /> Admin
              </Link>
            )}


            <div className="header-nav-mobile-actions">
              {isAuthenticated ? (
                <button className="header-link" onClick={() => { logout(); closeMenu(); }}>
                  <FiLogOut size={14} /> Sair
                </button>
              ) : (
                <Link to="/login" className="header-link" onClick={closeMenu}>
                  <FiUser size={14} /> Entrar
                </Link>
              )}
            </div>
          </nav>

          <div className="header-actions">
            <button
              className="header-cart-btn"
              onClick={() => setCartOpen(true)}
              aria-label="Abrir carrinho"
            >
              <FiShoppingCart size={20} />
              {itemCount > 0 && <span className="header-cart-badge">{itemCount}</span>}
            </button>

            {isAuthenticated ? (
              <div className="header-user">
                <span className="header-user-name">{user?.name.split(' ')[0]}</span>
                <button className="header-logout-btn" onClick={logout} title="Sair">
                  <FiLogOut size={18} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="header-login-btn">
                <FiUser size={16} /> Entrar
              </Link>
            )}

            <button
              className="header-menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </header>


      {menuOpen && <div className="header-overlay" onClick={closeMenu} />}

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
