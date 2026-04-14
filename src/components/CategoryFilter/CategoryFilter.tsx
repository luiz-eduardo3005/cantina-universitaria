import { Category, CATEGORIES } from '../../types';
import './CategoryFilter.css';

interface CategoryFilterProps {
  selected: Category | 'todos';
  onChange: (category: Category | 'todos') => void;
}

export default function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="category-filter">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.value}
          className={`category-btn ${selected === cat.value ? 'active' : ''}`}
          onClick={() => onChange(cat.value)}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
