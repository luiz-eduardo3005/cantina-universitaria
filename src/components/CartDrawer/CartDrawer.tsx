import { Link } from 'react-router-dom';
import { FiX, FiPlus, FiMinus, FiTrash2, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../../contexts/CartContext';
import { formatPrice } from '../../utils/formatters';
import './CartDrawer.css';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, updateQuantity, removeItem, total, itemCount } = useCart();

  return (
    <>
      {isOpen && <div className="cart-overlay" onClick={onClose} />}

      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-drawer-header">
          <h2>
            <FiShoppingBag size={20} />
            Carrinho ({itemCount})
          </h2>
          <button className="cart-drawer-close" onClick={onClose} aria-label="Fechar carrinho">
            <FiX size={22} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-drawer-empty">
            <FiShoppingBag size={48} />
            <p>Seu carrinho está vazio</p>
            <button className="btn btn-outline" onClick={onClose}>
              Ver cardápio
            </button>
          </div>
        ) : (
          <>
            <div className="cart-drawer-items">
              {items.map((item) => (
                <div key={item.product.id} className="cart-item">
                  <div className="cart-item-info">
                    <strong className="cart-item-name">{item.product.name}</strong>
                    <span className="cart-item-price">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>

                  <div className="cart-item-actions">
                    <div className="cart-item-qty">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        aria-label="Diminuir quantidade"
                      >
                        <FiMinus size={14} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        aria-label="Aumentar quantidade"
                      >
                        <FiPlus size={14} />
                      </button>
                    </div>
                    <button
                      className="cart-item-remove"
                      onClick={() => removeItem(item.product.id)}
                      aria-label="Remover item"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-drawer-footer">
              <div className="cart-drawer-total">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <Link to="/checkout" className="btn btn-primary btn-block" onClick={onClose}>
                Finalizar pedido
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}
