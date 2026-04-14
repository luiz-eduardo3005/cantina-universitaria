import { OrderStatus } from '../../types';
import './OrderStatusBadge.css';

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

const statusConfig: Record<OrderStatus, { label: string; className: string }> = {
  pendente: { label: 'Pendente', className: 'badge-warning' },
  preparando: { label: 'Preparando', className: 'badge-info' },
  pronto: { label: 'Pronto', className: 'badge-success' },
  entregue: { label: 'Entregue', className: 'badge-neutral' },
  cancelado: { label: 'Cancelado', className: 'badge-error' },
};

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span className={`order-badge ${config.className}`}>
      {config.label}
    </span>
  );
}
