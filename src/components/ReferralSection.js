import React from "react";
import "../styles/ReferralSection.css";

function ReferralSection({ stats }) {
  return (
    <section className="referral-section">
      <h2>🎁 Ganhe Dinheiro Indicando a Quantum Cert</h2>

      <div className="steps">
        <div className="step">
          <div className="circle">1</div>
          <h3>Compartilhe Seu Código</h3>
          <p>Use seu link exclusivo com amigos</p>
        </div>

        <div className="step">
          <div className="circle">2</div>
          <h3>Eles se Cadastram</h3>
          <p>Amigos ganham certificados grátis</p>
        </div>

        <div className="step">
          <div className="circle">3</div>
          <h3>Ganhe 5% Para Sempre</h3>
          <p>Comissão vitalícia em todos os certificados</p>
        </div>
      </div>

      <div className="math">
        <h4>💰 Veja como seu ganho cresce</h4>
        <div className="math-items">
          <div>10 indicações × 20 certificados/ano = <strong>R$ 500/ano</strong></div>
          <div>50 indicações × 20 certificados/ano = <strong>R$ 2.500/ano</strong></div>
        </div>
      </div>

      <div className="cta">
        <a href="/cadastro" className="btn">
          🚀 Quero Meu Código de Indicação
        </a>
      </div>
    </section>
  );
}

export default ReferralSection;
