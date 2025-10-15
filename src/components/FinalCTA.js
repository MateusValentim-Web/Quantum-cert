import React from "react";
import "../styles/FinalCTA.css";

function FinalCTA({ remainingSpots }) {
  return (
    <section className="final-cta">
      <h2>Duas Escolhas Simples:</h2>

      <div className="choices">
        {/* Escolha 1 */}
        <div className="choice risk">
          <h3>❌ Continuar Como Está</h3>
          <ul>
            <li>✗ Risco de falsificação crescente</li>
            <li>✗ Desconfiança no mercado</li>
            <li>✗ Burocracia infinita</li>
            <li>✗ Prejuízos financeiros</li>
          </ul>
        </div>

        {/* Escolha 2 */}
        <div className="choice safe">
          <h3>✅ Adotar Quantum Cert</h3>
          <ul>
            <li>✓ Autenticidade matemática</li>
            <li>✓ Credibilidade instantânea</li>
            <li>✓ Zero burocracia</li>
            <li>✓ Proteção perpétua</li>
          </ul>
          <a href="/cadastro" className="btn">Escolher Segurança</a>
        </div>
      </div>

      {/* Última Chamada */}
      <div className="final-offer">
        <h4>🎯 Oferta Final do MVP Gratuito</h4>
        <p>
          <strong>{remainingSpots} vagas restantes</strong> - Acesso vitalício ao Plano Starter
        </p>
        <a href="/cadastro" className="btn offer-btn">🚀 GARANTIR ACESSO GRATUITO AGORA</a>
      </div>
    </section>
  );
}

export default FinalCTA;
