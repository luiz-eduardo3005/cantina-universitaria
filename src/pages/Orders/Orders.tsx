import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Order } from '../../types';
import { fetchOrders } from '../../services/api';
import { formatDateTime, formatPrice } from '../../utils/formatters';
import OrderStatusBadge from '../../components/OrderStatusBadge/OrderStatusBadge';
import Loading from '../../components/Loading/Loading';
import EmptyState from '../../components/EmptyState/EmptyState';
import './Orders.css';

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders()
      .then(setOrders)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading text="Carregando pedidos..." />;

  return (
    <div className="orders-page">
      <h1>Meus Pedidos</h1>

      {orders.length === 0 ? (
        <EmptyState
          title="Nenhum pedido ainda"
          description="Seus pedidos vão aparecer aqui depois que você fizer o primeiro"
        />
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-card-header">
                <div>
                  <span className="order-card-id">Pedido #{order.id.slice(-5).toUpperCase()}</span>
                  <span className="order-card-date">{formatDateTime(order.createdAt)}</span>
                </div>
                <OrderStatusBadge status={order.status} />
              </div>

              <div className="order-card-items">
                {order.items.map((item) => (
                  <div key={item.product.id} className="order-card-item">
                    <span>{item.quantity}x {item.product.name}</span>
                    <span className="order-card-item-price">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {order.notes && (
                <p className="order-card-notes">📝 {order.notes}</p>
              )}

              <div className="order-card-footer">
                <span>Retirada: <strong>{order.customerName}</strong></span>
                <strong className="order-card-total">{formatPrice(order.total)}</strong>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="orders-action">
        <Link to="/cardapio" className="btn btn-outline">
          Fazer novo pedido
        </Link>
      </div>
    </div>
  );
}
