// components/Navbar.jsx
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="qc-header">
      <div className="qc-container qc-header-inner">
        <div className="qc-brand">
          <Link href="/"><a className="qc-brand-link">Quantum Cert</a></Link>
        </div>

        <nav className={`qc-nav ${open ? 'qc-open' : ''}`}>
          <a href="#sobre" onClick={() => setOpen(false)}>Sobre</a>
          <a href="#beneficios" onClick={() => setOpen(false)}>Benefícios</a>
          <a href="#funcionalidades" onClick={() => setOpen(false)}>Funcionalidades</a>
          <a href="#contato" onClick={() => setOpen(false)}>Contato</a>
        </nav>

        <div className="qc-actions">
          <button className="qc-cta" onClick={() => { /* adicionar ação se quiser */ }}>
            🚀 Quero Meu Código
          </button>

          <button
            className="qc-burger"
            aria-label="toggle menu"
            onClick={() => setOpen((s) => !s)}
          >
            <span className="qc-burger-line" />
            <span className="qc-burger-line" />
            <span className="qc-burger-line" />
          </button>
        </div>
      </div>
    </header>
  );
}
