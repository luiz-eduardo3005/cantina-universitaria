import './Loading.css';

interface LoadingProps {
  text?: string;
}

export default function Loading({ text = 'Carregando...' }: LoadingProps) {
  return (
    <div className="loading">
      <div className="loading-spinner" />
      <p className="loading-text">{text}</p>
    </div>
  );
}
