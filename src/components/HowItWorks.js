import React from "react";
import "../styles/HowItWorks.css";

function HowItWorks() {
  return (
    <section id="como-funciona" className="how-section">
      <h2>Funciona em <span className="purple">2 Minutos</span>, Protege por <span className="green">Séculos</span></h2>
      <p className="subtitle">Tecnologia complexa, experiência simples</p>

      <div className="steps">
        <div className="step">
          <div className="step-icon purple">1</div>
          <h3>Upload do Certificado</h3>
          <p>Envie seu PDF ou imagem (qualquer formato)</p>
        </div>

        <div className="step">
          <div className="step-icon blue">2</div>
          <h3>Assinatura Quântica</h3>
          <p>Hash único gerado com tecnologia QRNG</p>
        </div>

        <div className="step">
          <div className="step-icon green">3</div>
          <h3>Registro Blockchain</h3>
          <p>Certificado registrado permanentemente</p>
        </div>
      </div>

      <div className="demo">
        <h4>🧪 Veja Funcionando Agora</h4>
        <div className="qr-demo">
          <span>[QR Code Demo]</span>
        </div>
        <p className="valid">✅ Certificado Válido - Emitido em 15/12/2024</p>
        <p>Escaneie este QR code com sua câmera</p>
      </div>
    </section>
  );
}

export default HowItWorks;
