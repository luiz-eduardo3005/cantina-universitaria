import { useState, useEffect } from 'react';
import { Order, OrderStatus } from '../../types';
import { fetchOrders, updateOrderStatus } from '../../services/api';
import { formatDateTime, formatPrice } from '../../utils/formatters';
import { useToast } from '../../contexts/ToastContext';
import OrderStatusBadge from '../../components/OrderStatusBadge/OrderStatusBadge';
import Loading from '../../components/Loading/Loading';
import EmptyState from '../../components/EmptyState/EmptyState';
import './AdminOrders.css';

const statusOptions: { value: OrderStatus; label: string }[] = [
  { value: 'pendente', label: 'Pendente' },
  { value: 'preparando', label: 'Preparando' },
  { value: 'pronto', label: 'Pronto' },
  { value: 'entregue', label: 'Entregue' },
  { value: 'cancelado', label: 'Cancelado' },
];

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<OrderStatus | 'todos'>('todos');
  const { addToast } = useToast();

  useEffect(() => {
    fetchOrders()
      .then(setOrders)
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
      addToast('Status atualizado', 'success');
    } catch {
      addToast('Erro ao atualizar status', 'error');
    }
  };

  const filtered = filter === 'todos'
    ? orders
    : orders.filter((o) => o.status === filter);

  if (loading) return <Loading />;

  return (
    <div className="admin-orders">
      <div className="admin-orders-header">
        <h1>Pedidos</h1>
        <div className="admin-orders-filter">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as OrderStatus | 'todos')}
          >
            <option value="todos">Todos os status</option>
            {statusOptions.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="Nenhum pedido encontrado" />
      ) : (
        <div className="admin-orders-list">
          {filtered.map((order) => (
            <div key={order.id} className="admin-order-card">
              <div className="admin-order-top">
                <div>
                  <strong>#{order.id.slice(-5).toUpperCase()}</strong>
                  <span className="admin-order-date">{formatDateTime(order.createdAt)}</span>
                </div>
                <OrderStatusBadge status={order.status} />
              </div>

              <div className="admin-order-customer">
                Cliente: <strong>{order.customerName}</strong>
              </div>

              <div className="admin-order-items">
                {order.items.map((item) => (
                  <span key={item.product.id}>
                    {item.quantity}x {item.product.name}
                  </span>
                ))}
              </div>

              {order.notes && (
                <p className="admin-order-notes">📝 {order.notes}</p>
              )}

              <div className="admin-order-bottom">
                <strong className="admin-order-total">{formatPrice(order.total)}</strong>
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                  className="admin-order-status-select"
                >
                  {statusOptions.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
