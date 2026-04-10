export type Category = 'lanches' | 'bebidas' | 'doces' | 'pratos' | 'combos';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  available: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = 'pendente' | 'preparando' | 'pronto' | 'entregue' | 'cancelado';

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  customerName: string;
  createdAt: string;
  notes: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'customer';
}

export interface CategoryOption {
  value: Category | 'todos';
  label: string;
}

export const CATEGORIES: CategoryOption[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'lanches', label: 'Lanches' },
  { value: 'bebidas', label: 'Bebidas' },
  { value: 'doces', label: 'Doces' },
  { value: 'pratos', label: 'Pratos do Dia' },
  { value: 'combos', label: 'Combos' },
];
