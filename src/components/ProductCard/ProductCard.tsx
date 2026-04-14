import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import { Product } from '../../types';
import { formatPrice } from '../../utils/formatters';
import { useCart } from '../../contexts/CartContext';
import { useToast } from '../../contexts/ToastContext';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const { addItem } = useCart();
  const { addToast } = useToast();

  const handleAdd = () => {
    if (!product.available) return;
    addItem(product);
    addToast(`${product.name} adicionado ao carrinho`, 'success');
  };

  return (
    <div className={`product-card ${!product.available ? 'unavailable' : ''}`}>
      <div className="product-card-image">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="product-card-placeholder">🍽️</div>
        )}
        {!product.available && (
          <span className="product-card-unavailable-tag">Indisponível</span>
        )}
      </div>

      <div className="product-card-content">
        <span className="product-card-category">{product.category}</span>
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-description">{product.description}</p>

        <div className="product-card-footer">
          <strong className="product-card-price">{formatPrice(product.price)}</strong>
          <button
            className="product-card-add"
            onClick={handleAdd}
            disabled={!product.available}
            aria-label={`Adicionar ${product.name}`}
          >
            <FiPlus size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
