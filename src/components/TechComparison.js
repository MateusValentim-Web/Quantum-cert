import React from "react";
import "../styles/TechComparison.css";

function TechComparison() {
  return (
    <section className="tech-section">
      <h2>Por que somos <span className="gradient-text">10x Mais Seguros</span>?</h2>

      <div className="comparison">
        <div className="method traditional">
          <h3>❌ Método Tradicional</h3>
          <ul>
            <li>PDF com senha fraca</li>
            <li>Validação manual demorada</li>
            <li>Burocracia do MEC</li>
            <li>Fácil de falsificar</li>
          </ul>
        </div>

        <div className="method quantum">
          <h3>✅ Quantum Cert</h3>
          <ul>
            <li><strong>QRNG</strong> - Aleatoriedade quântica</li>
            <li><strong>Blockchain</strong> - Registro imutável</li>
            <li><strong>Verificação em 3s</strong> - Via QR Code</li>
            <li><strong>Zero falsificação</strong> - Garantia matemática</li>
          </ul>
        </div>
      </div>

      <div className="science">
        <h4>🔬 Comprovado Cientificamente</h4>
        <p>Usamos <strong>Geradores Quânticos de Números Aleatórios (QRNG)</strong> – a mesma tecnologia que protege transações bancárias de US$ 1 trilhão.</p>
      </div>
    </section>
  );
}

export default TechComparison;
