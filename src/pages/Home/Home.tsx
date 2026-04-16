import { Link } from 'react-router-dom';
import { FiArrowRight, FiClock, FiShoppingBag, FiCheckCircle } from 'react-icons/fi';
import './Home.css';

export default function Home() {
  return (
    <div className="home">

      <section className="home-hero">
        <div className="home-hero-content">
          <h1>
            Peça seu lanche da <span className="highlight">cantina</span> sem fila
          </h1>
          <p>
            Monte seu pedido online, retire na hora e aproveite o intervalo do seu jeito.
            Prático, rápido e sem complicação.
          </p>
          <div className="home-hero-actions">
            <Link to="/cardapio" className="btn btn-primary btn-lg">
              Ver cardápio <FiArrowRight />
            </Link>
          </div>
        </div>
        <div className="home-hero-illustration">
          🍔🥤🍰
        </div>
      </section>


      <section className="home-steps">
        <h2>Como funciona</h2>
        <div className="home-steps-grid">
          <div className="home-step">
            <div className="home-step-icon">
              <FiShoppingBag />
            </div>
            <h3>1. Escolha</h3>
            <p>Navegue pelo cardápio e adicione os itens que quiser ao carrinho</p>
          </div>
          <div className="home-step">
            <div className="home-step-icon">
              <FiCheckCircle />
            </div>
            <h3>2. Confirme</h3>
            <p>Revise seu pedido, adicione observações e finalize</p>
          </div>
          <div className="home-step">
            <div className="home-step-icon">
              <FiClock />
            </div>
            <h3>3. Retire</h3>
            <p>Acompanhe o status e retire quando estiver pronto</p>
          </div>
        </div>
      </section>


      <section className="home-cta">
        <h2>Pronto pra pedir?</h2>
        <p>Dê uma olhada no cardápio e faça seu pedido agora mesmo.</p>
        <Link to="/cardapio" className="btn btn-primary btn-lg">
          Ir para o cardápio <FiArrowRight />
        </Link>
      </section>
    </div>
  );
}
