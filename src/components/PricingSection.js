import React from "react";
import "../styles/PricingSection.css";

function PricingSection() {
  return (
    <section className="pricing-section" id="planos">
      <h2>Comece Agora - MVP 100% Gratuito</h2>
      <p>Planos acessíveis para todos os tamanhos</p>

      <div className="plans">
        {/* Plano Individual */}
        <div className="plan">
          <div className="icon">👤</div>
          <h3>Pessoa Física</h3>
          <div className="price">R$ 0</div>
          <p className="note">para sempre nos primeiros 100</p>
          <ul>
            <li>✅ 5 certificados grátis no cadastro</li>
            <li>✅ Apenas R$ 10,00 por certificado adicional</li>
            <li>✅ Perfil pessoal profissional</li>
            <li>✅ Sistema de indicação 5%</li>
          </ul>
          <a href="/cadastro?plano=individual" className="btn">Começar como Pessoa Física</a>
        </div>

        {/* Plano Instituição */}
        <div className="plan popular">
          <div className="badge">MAIS POPULAR</div>
          <div className="icon">🏫</div>
          <h3>Instituição</h3>
          <div className="price">R$ 0</div>
          <p className="note">para sempre nos primeiros 100</p>
          <ul>
            <li>✅ 50 certificados grátis no cadastro</li>
            <li>✅ Apenas R$ 5,00 por certificado adicional</li>
            <li>✅ Dashboard completo para equipe</li>
            <li>✅ Sistema de indicação 5%</li>
          </ul>
          <a href="/cadastro?plano=institution" className="btn">Começar como Instituição</a>
        </div>
      </div>

      {/* Garantia */}
      <div className="guarantee">
        <h4>🛡 Garantia Quantum Total</h4>
        <p>
          Se em 30 dias você não <strong>eliminar 100% das falsificações</strong>,<br/>
          devolvemos <strong>200% do valor pago</strong> + <strong>R$ 10.000 se alguém falsificar</strong>.
        </p>
      </div>
    </section>
  );
}

export default PricingSection;
