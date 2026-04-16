import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiCheck } from 'react-icons/fi';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { createOrder } from '../../services/api';
import { formatPrice, generateId } from '../../utils/formatters';
import EmptyState from '../../components/EmptyState/EmptyState';
import './Checkout.css';

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      addToast('Informe seu nome', 'error');
      return;
    }
    if (items.length === 0) {
      addToast('Carrinho vazio', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await createOrder({
        id: generateId(),
        items: [...items],
        total,
        status: 'pendente',
        customerName: name.trim(),
        createdAt: new Date().toISOString(),
        notes: notes.trim(),
      });

      clearCart();
      addToast('Pedido realizado com sucesso!', 'success');
      navigate('/pedidos');
    } catch {
      addToast('Erro ao criar pedido. Tente novamente.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="checkout-page">
        <EmptyState
          title="Carrinho vazio"
          description="Adicione itens no cardápio antes de finalizar"
        />
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <Link to="/cardapio" className="btn btn-primary">
            Ir para o cardápio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <Link to="/cardapio" className="checkout-back">
        <FiArrowLeft /> Voltar ao cardápio
      </Link>

      <h1>Finalizar pedido</h1>

      <div className="checkout-layout">

        <div className="checkout-summary">
          <h2>Resumo</h2>
          <div className="checkout-items">
            {items.map((item) => (
              <div key={item.product.id} className="checkout-item">
                <div>
                  <strong>{item.product.name}</strong>
                  <span className="checkout-item-qty">x{item.quantity}</span>
                </div>
                <span>{formatPrice(item.product.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="checkout-total">
            <span>Total</span>
            <strong>{formatPrice(total)}</strong>
          </div>
        </div>


        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Seus dados</h2>

          {!isAuthenticated && (
            <p className="checkout-login-hint">
              Já tem conta? <Link to="/login">Faça login</Link> para preencher automaticamente.
            </p>
          )}

          <div className="form-group">
            <label htmlFor="name">Nome para retirada *</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu nome"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="notes">Observações</label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex: sem cebola, ponto do hambúrguer..."
              rows={3}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block btn-lg"
            disabled={submitting}
          >
            {submitting ? 'Enviando...' : (
              <>
                <FiCheck /> Confirmar pedido
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
