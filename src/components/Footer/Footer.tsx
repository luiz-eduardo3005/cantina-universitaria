import { FiGithub } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>© {new Date().getFullYear()} Cantina Universitária — Projeto de portfólio</p>
        <a
          href="https://github.com/luiz-eduardo3005"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
        >
          <FiGithub size={16} />
          GitHub
        </a>
      </div>
    </footer>
  );
}
