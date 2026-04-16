import { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { Product, Category, CATEGORIES } from '../../types';
import { fetchProducts, createProduct, updateProduct, deleteProduct } from '../../services/api';
import { formatPrice } from '../../utils/formatters';
import { useToast } from '../../contexts/ToastContext';
import Loading from '../../components/Loading/Loading';
import './AdminProducts.css';

const emptyForm = {
  name: '',
  description: '',
  price: '',
  category: 'lanches' as Category,
  image: '',
  available: true,
};

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  const loadProducts = () => {
    fetchProducts()
      .then(setProducts)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const openNew = () => {
    setEditing(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (product: Product) => {
    setEditing(product);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      category: product.category,
      image: product.image,
      available: product.available,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditing(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.price) {
      addToast('Preencha nome e preço', 'error');
      return;
    }

    const price = parseFloat(form.price);
    if (isNaN(price) || price <= 0) {
      addToast('Preço inválido', 'error');
      return;
    }

    setSaving(true);
    try {
      const productData = {
        name: form.name.trim(),
        description: form.description.trim(),
        price,
        category: form.category,
        image: form.image.trim() || 'https://via.placeholder.com/400x300?text=Sem+Imagem',
        available: form.available,
      };

      if (editing) {
        await updateProduct(editing.id, productData);
        addToast('Produto atualizado', 'success');
      } else {
        await createProduct(productData);
        addToast('Produto criado', 'success');
      }

      closeModal();
      loadProducts();
    } catch {
      addToast('Erro ao salvar produto', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Tem certeza que deseja excluir este produto?')) return;

    try {
      await deleteProduct(id);
      addToast('Produto excluído', 'success');
      loadProducts();
    } catch {
      addToast('Erro ao excluir produto', 'error');
    }
  };

  if (loading) return <Loading />;

  const categories = CATEGORIES.filter((c) => c.value !== 'todos');

  return (
    <div className="admin-products">
      <div className="admin-products-header">
        <h1>Produtos</h1>
        <button className="btn btn-primary" onClick={openNew}>
          <FiPlus /> Novo produto
        </button>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Categoria</th>
              <th>Preço</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  <div className="admin-product-cell">
                    <strong>{product.name}</strong>
                    <span>{product.description.substring(0, 50)}...</span>
                  </div>
                </td>
                <td>
                  <span className="admin-category-tag">{product.category}</span>
                </td>
                <td>{formatPrice(product.price)}</td>
                <td>
                  <span className={`admin-status ${product.available ? 'available' : 'unavailable'}`}>
                    {product.available ? 'Disponível' : 'Indisponível'}
                  </span>
                </td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-action-btn edit" onClick={() => openEdit(product)} title="Editar">
                      <FiEdit2 size={16} />
                    </button>
                    <button className="admin-action-btn delete" onClick={() => handleDelete(product.id)} title="Excluir">
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editing ? 'Editar produto' : 'Novo produto'}</h2>
              <button className="modal-close" onClick={closeModal}>
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="prod-name">Nome *</label>
                <input
                  id="prod-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Nome do produto"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="prod-desc">Descrição</label>
                <textarea
                  id="prod-desc"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Descreva o produto"
                  rows={2}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="prod-price">Preço (R$) *</label>
                  <input
                    id="prod-price"
                    type="number"
                    step="0.01"
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="0.00"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="prod-cat">Categoria</label>
                  <select
                    id="prod-cat"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as Category })}
                  >
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="prod-image">URL da imagem</label>
                <input
                  id="prod-image"
                  type="url"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="https://..."
                />
              </div>

              <div className="form-group form-checkbox">
                <label>
                  <input
                    type="checkbox"
                    checked={form.available}
                    onChange={(e) => setForm({ ...form, available: e.target.checked })}
                  />
                  Disponível para venda
                </label>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={closeModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Salvando...' : 'Salvar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
