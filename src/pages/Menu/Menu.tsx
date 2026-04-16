import { useState, useEffect, useMemo } from 'react';
import { Product, Category } from '../../types';
import { fetchProducts } from '../../services/api';
import ProductCard from '../../components/ProductCard/ProductCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import CategoryFilter from '../../components/CategoryFilter/CategoryFilter';
import Loading from '../../components/Loading/Loading';
import EmptyState from '../../components/EmptyState/EmptyState';
import './Menu.css';

export default function Menu() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category | 'todos'>('todos');

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchCategory = category === 'todos' || product.category === category;
      const matchSearch = product.name.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [products, category, search]);

  if (loading) return <Loading text="Carregando cardápio..." />;

  return (
    <div className="menu-page">
      <div className="menu-header">
        <h1>Cardápio</h1>
        <p>Escolha seus itens favoritos e adicione ao carrinho</p>
      </div>

      <div className="menu-filters">
        <CategoryFilter selected={category} onChange={setCategory} />
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Buscar produto..."
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="Nenhum produto encontrado"
          description="Tente mudar o filtro ou o termo de busca"
        />
      ) : (
        <div className="menu-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
