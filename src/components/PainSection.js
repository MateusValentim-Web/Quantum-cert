import React from "react";
import "../styles/PainSection.css";

function PainSection() {
  return (
    <section id="problema" className="pain-section">
      <h2>Seus Alunos Estão Sendo Prejudicados por <span className="highlight-red">Certificados Falsos</span></h2>
      
      <div className="pain-cards">
        <div className="card red">
          <div className="icon">😰</div>
          <h3>Diplomas Falsos Circulam</h3>
          <p>+68% de certificados falsos detectados em 2024 (ABMES)</p>
        </div>

        <div className="card orange">
          <div className="icon">💸</div>
          <h3>Prejuízos Financeiros</h3>
          <p>Instituições perdem até R$ 2,8mi/ano com processos relacionados a certificados falsos</p>
        </div>

        <div className="card yellow">
          <div className="icon">📉</div>
          <h3>Credibilidade em Risco</h3>
          <p>87% das empresas desconfiam de certificados sem verificação</p>
        </div>
      </div>

      <div className="solution">
        <h3>Solução Definitiva: Autenticidade Matemática</h3>
        <a href="/cadastro" className="btn-primary">🔒 Resolver Agora - Grátis</a>
      </div>
    </section>
  );
}

export default PainSection;
