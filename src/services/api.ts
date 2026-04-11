import { Product, Order, User, OrderStatus } from '../types';
import { initialProducts } from '../data/products';

function delay(ms: number = 500): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getStoredProducts(): Product[] {
  const stored = localStorage.getItem('cantina_products');
  if (stored) return JSON.parse(stored);
  localStorage.setItem('cantina_products', JSON.stringify(initialProducts));
  return initialProducts;
}

function saveProducts(products: Product[]): void {
  localStorage.setItem('cantina_products', JSON.stringify(products));
}

function getStoredOrders(): Order[] {
  const stored = localStorage.getItem('cantina_orders');
  return stored ? JSON.parse(stored) : [];
}

function saveOrders(orders: Order[]): void {
  localStorage.setItem('cantina_orders', JSON.stringify(orders));
}



export async function fetchProducts(): Promise<Product[]> {
  await delay(600);
  return getStoredProducts();
}

export async function createProduct(product: Omit<Product, 'id'>): Promise<Product> {
  await delay(400);
  const products = getStoredProducts();
  const newProduct: Product = {
    ...product,
    id: Math.max(0, ...products.map((p) => p.id)) + 1,
  };
  products.push(newProduct);
  saveProducts(products);
  return newProduct;
}

export async function updateProduct(id: number, data: Partial<Product>): Promise<Product> {
  await delay(400);
  const products = getStoredProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) throw new Error('Produto não encontrado');

  products[index] = { ...products[index], ...data };
  saveProducts(products);
  return products[index];
}

export async function deleteProduct(id: number): Promise<void> {
  await delay(400);
  const products = getStoredProducts().filter((p) => p.id !== id);
  saveProducts(products);
}



export async function fetchOrders(): Promise<Order[]> {
  await delay(600);
  return getStoredOrders();
}

export async function createOrder(order: Order): Promise<Order> {
  await delay(500);
  const orders = getStoredOrders();
  orders.unshift(order);
  saveOrders(orders);
  return order;
}

export async function updateOrderStatus(id: string, status: OrderStatus): Promise<Order> {
  await delay(400);
  const orders = getStoredOrders();
  const index = orders.findIndex((o) => o.id === id);
  if (index === -1) throw new Error('Pedido não encontrado');

  orders[index].status = status;
  saveOrders(orders);
  return orders[index];
}



const mockUsers: (User & { password: string })[] = [
  { id: 1, name: 'Administrador', email: 'admin@cantina.com', role: 'admin', password: 'admin123' },
  { id: 2, name: 'Maria Silva', email: 'maria@email.com', role: 'customer', password: '123456' },
];

export async function loginUser(email: string, password: string): Promise<User> {
  await delay(600);
  const user = mockUsers.find((u) => u.email === email && u.password === password);
  if (!user) throw new Error('Email ou senha incorretos');

  const { password: _, ...userData } = user;
  return userData;
}
