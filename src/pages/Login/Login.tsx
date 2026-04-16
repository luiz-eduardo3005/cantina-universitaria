import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiLogIn } from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      addToast('Preencha todos os campos', 'error');
      return;
    }

    try {
      await login(email, password);
      addToast('Login realizado!', 'success');
      navigate('/');
    } catch {
      addToast('Email ou senha incorretos', 'error');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h1>Entrar</h1>
          <p>Acesse sua conta para fazer pedidos</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Senha</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Sua senha"
              autoComplete="current-password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block btn-lg"
            disabled={loading}
          >
            {loading ? 'Entrando...' : (
              <>
                <FiLogIn /> Entrar
              </>
            )}
          </button>
        </form>

        <div className="login-demo">
          <p><strong>Contas de demonstração:</strong></p>
          <div className="login-demo-accounts">
            <div className="login-demo-account">
              <span>👤 Cliente</span>
              <code>maria@email.com / 123456</code>
            </div>
            <div className="login-demo-account">
              <span>🔑 Admin</span>
              <code>admin@cantina.com / admin123</code>
            </div>
          </div>
        </div>

        <p className="login-footer">
          <Link to="/">← Voltar para o início</Link>
        </p>
      </div>
    </div>
  );
}
