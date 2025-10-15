import React from 'react';
import './styles/App.css';

function App() {
  const remainingSpots = 50;
  const referralStats = {
    totalUsers: 120,
    totalCertificates: 350
  };

  return (
    <div className="app">
      <Header remainingSpots={remainingSpots} />
      <Hero remainingSpots={remainingSpots} referralStats={referralStats} />
      <PainSection />
      <HowItWorks />
      <TechComparison />
      <ReferralSection stats={referralStats} />
      <PricingSection />
      <FinalCTA remainingSpots={remainingSpots} />
      <Footer />
    </div>
  );
}

// ===================== HEADER =====================
function Header() {
  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">QuantumCert</div>
        <nav className="nav">
          <a href="#como-funciona">Como Funciona</a>
          <a href="#planos">Planos</a>
          <a href="#indicacao">Ganhe Indicando</a>
        </nav>
        <div className="nav-actions">
          <a href="/login" className="btn-login">Entrar</a>
          <a href="/cadastro" className="btn-primary">🚀 Começar Grátis</a>
        </div>
      </div>
    </header>
  );
}

// ===================== HERO =====================
function Hero({ remainingSpots, referralStats }) {
  return (
    <section className="hero">
      <div className="container">
        <div className="launch">
          🚀 <strong>MVP GRATUITO</strong> - {remainingSpots} vagas restantes
        </div>
        <h1 className="hero-title">
          Seus Certificados São <span className="highlight">Impossíveis de Falsificar</span>
        </h1>
        <p className="hero-subtitle">
          Tecnologia quântica + blockchain que entrega autenticidade matemática para seus certificados digitais. Sem depender de MEC, sem burocracia.
        </p>
        <div className="stats">
          <span>{referralStats.totalUsers}+ instituições</span>
          <span>{referralStats.totalCertificates}+ certificados emitidos</span>
        </div>
        <div className="hero-cta">
          <a href="/cadastro" className="btn-primary">
            🚀 Emitir Meu Certificado <small>MVP Gratuito - Sem Cartão</small>
          </a>
          <a href="#demo" className="btn-secondary">📺 Ver Caso Real (2min)</a>
        </div>
      </div>
    </section>
  );
}

// ===================== PAIN SECTION =====================
function PainSection() {
  return (
    <section id="problema" className="pain">
      <div className="container">
        <h2>
          Seus Alunos Estão Sendo Prejudicados por <span className="text-red">Certificados Falsos</span>
        </h2>
        <div className="pain-cards">
          <div className="card red">
            <div className="icon">😰</div>
            <h3>Diplomas Falsos Circulam</h3>
            <p>+68% de certificados falsos detectados em 2024 (ABMES)</p>
          </div>
          <div className="card orange">
            <div className="icon">💸</div>
            <h3>Prejuízos Financeiros</h3>
            <p>Instituições perdem até R$ 2,8mi/ano com processos</p>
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
      </div>
    </section>
  );
}

// ===================== HOW IT WORKS =====================
function HowItWorks() {
  return (
    <section id="como-funciona" className="how-it-works">
      <div className="container">
        <h2>
          Funciona em <span className="highlight">2 Minutos</span>, Protege por <span className="highlight-blue">Séculos</span>
        </h2>
        <p className="subtitle">Tecnologia complexa, experiência simples</p>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Upload do Certificado</h3>
            <p>Envie seu PDF ou imagem (qualquer formato)</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Assinatura Quântica</h3>
            <p>Hash único gerado com tecnologia QRNG</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Registro Blockchain</h3>
            <p>Certificado registrado permanentemente</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== TECH COMPARISON =====================
function TechComparison() {
  return (
    <section className="tech-comparison">
      <div className="container">
        <h2>
          Por que somos <span className="highlight">10x Mais Seguros</span>?
        </h2>
        <div className="comparison-cards">
          <div className="card red">
            <h4>❌ Método Tradicional</h4>
            <ul>
              <li>PDF com senha fraca</li>
              <li>Validação manual demorada</li>
              <li>Burocracia do MEC</li>
              <li>Fácil de falsificar</li>
            </ul>
          </div>
          <div className="card green">
            <h4>✅ Quantum Cert</h4>
            <ul>
              <li>QRNG - Aleatoriedade quântica</li>
              <li>Blockchain - Registro imutável</li>
              <li>Verificação em 3s - Via QR Code</li>
              <li>Zero falsificação - Garantia matemática</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== REFERRAL =====================
function ReferralSection({ stats }) {
  return (
    <section id="indicacao" className="referral">
      <div className="container">
        <h2>🎁 Ganhe Dinheiro Indicando a Quantum Cert</h2>
        <div className="referral-steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Compartilhe Seu Código</h3>
            <p>Use seu link exclusivo com amigos</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Eles se Cadastram</h3>
            <p>Amigos ganham certificados grátis</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Ganhe 5% Para Sempre</h3>
            <p>Comissão vitalícia em todos os certificados</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== PRICING =====================
function PricingSection() {
  return (
    <section id="planos" className="pricing-section">
      <div className="container">
        <h2 className="gradient-text">Comece Agora - MVP 100% Gratuito</h2>
        <div className="pricing-cards">
          <div className="card">
            <h3>Pessoa Física</h3>
            <p>R$ 0 para sempre nos primeiros 100</p>
            <ul>
              <li>5 certificados grátis</li>
              <li>Apenas R$ 10,00 por certificado adicional</li>
            </ul>
            <a href="/cadastro?plano=individual" className="btn-primary">Começar como Pessoa Física</a>
          </div>
          <div className="card popular">
            <h3>Instituição</h3>
            <p>R$ 0 para sempre nos primeiros 100</p>
            <ul>
              <li>50 certificados grátis</li>
              <li>Apenas R$ 5,00 por certificado adicional</li>
            </ul>
            <a href="/cadastro?plano=institution" className="btn-primary">Começar como Instituição</a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== FINAL CTA =====================
function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container">
        <h2>Duas Escolhas Simples:</h2>
        <div className="cta-cards">
          <div className="card red">
            <h3>❌ Continuar Como Está</h3>
            <ul>
              <li>Risco de falsificação crescente</li>
              <li>Desconfiança no mercado</li>
            </ul>
          </div>
          <div className="card green">
            <h3>✅ Adotar Quantum Cert</h3>
            <ul>
              <li>Autenticidade matemática</li>
              <li>Credibilidade instantânea</li>
            </ul>
            <a href="/cadastro" className="btn-primary">Escolher Segurança</a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== FOOTER =====================
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="logo">QuantumCert</div>
        <p>Infraestrutura de certificação digital antifraude com tecnologia Quântica e Blockchain.</p>
        <div className="footer-links">
          <a href="#">Política de Privacidade</a>
          <a href="#">Termos de Uso</a>
          <a href="#">Contato</a>
        </div>
        <p>&copy; 2025 Quantum Cert. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export default App;
