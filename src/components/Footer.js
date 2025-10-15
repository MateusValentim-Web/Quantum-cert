import React from "react";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="brand">
          <div className="logo">
            <span>Q</span>
          </div>
          <span className="brand-name">QuantumCert</span>
        </div>

        <p className="description">
          Infraestrutura de certificação digital antifraude com tecnologia Quântica e Blockchain.
        </p>

        <div className="footer-links">
          <a href="#">Política de Privacidade</a>
          <a href="#">Termos de Uso</a>
          <a href="#">Contato</a>
        </div>

        <p className="copyright">
          &copy; 2024 Quantum Cert. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
