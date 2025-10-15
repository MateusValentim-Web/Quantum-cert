import React from "react";
import "../styles/Hero.css";

function Hero({ remainingSpots, referralStats }) {
  return (
    <header className="hero">
      <nav className="hero-nav">
        <div className="logo">QuantumCert</div>
        <div className="nav-links">
          <a href="#como-funciona">Como Funciona</a>
          <a href="#planos">Planos</a>
          <a href="#indicacao">Ganhe Indicando</a>
        </div>
        <div className="nav-actions">
          <a href="/login" className="btn-login">Entrar</a>
          <a href="/cadastro" className="btn-start">🚀 Começar Grátis</a>
        </div>
      </nav>

      <div className="hero-content">
        <div className="launch-notice">
          <span className="pulse-dot"></span>
          <span>🚀 <strong>MVP GRATUITO</strong> - {remainingSpots} vagas restantes</span>
        </div>

        <h1>
          Seus Certificados São
          <span className="highlight">Impossíveis de Falsificar</span>
        </h1>

        <p>
          <strong>Tecnologia quântica + blockchain</strong> que entrega
          <strong> autenticidade matemática</strong> para seus certificados digitais.
          Sem depender de MEC, sem burocracia.
        </p>

        {referralStats && (
          <div className="social-proof">
            <div><strong>{referralStats.totalUsers}+</strong> instituições</div>
            <div><strong>{referralStats.totalCertificates}+</strong> certificados emitidos</div>
          </div>
        )}

        <div className="hero-cta">
          <a href="/cadastro" className="btn-hero-start">
            🚀 Emitir Meu Certificado
            <small>MVP Gratuito - Sem Cartão</small>
          </a>
          <a href="#demo" className="btn-hero-demo">
            📺 Ver Caso Real (2min)
          </a>
        </div>

        <div className="guarantee">
          ✅ <strong>Garantia Quantum:</strong> Se alguém falsificar, devolvemos 20
          <strong>R$ 10.000</strong>
        </div>
      </div>
    </header>
  );
}

export default Hero;
