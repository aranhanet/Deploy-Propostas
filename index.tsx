import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  return (
    <main className="link-in-bio-container">
      <header className="header">
        <h1>Ghideon Films</h1>
        <p>Visual Storyteller & Produtor Criativo</p>
      </header>
      
      <div className="card-list">
        <a href="#" className="card-link with-icon" aria-label="Saiba mais sobre a Ghideon Films">
          <img src="https://i.imgur.com/uGHfyPS.png" alt="Ícone de câmera de cinema" className="card-icon" />
          <div>
            <h2>Além da Câmera</h2>
            <p>Somos a Ghideon Films. Contamos histórias que transcendem o tempo, com alma e cinema.</p>
          </div>
        </a>
        
        <a href="#" className="card-link with-icon icon-right" aria-label="Veja nossos serviços">
          <div>
            <h2>Sua História, Nossa Direção</h2>
            <p>Direção criativa e storytelling para casamentos e eventos que marcam.</p>
          </div>
          <img src="https://i.imgur.com/lWo3Q4w.png" alt="Ícone de claquete de cinema" className="card-icon" />
        </a>
        
        <a href="#" className="card-link with-icon" aria-label="Explore nosso portfólio">
          <img src="https://i.imgur.com/cpHL6oR.png" alt="Ícone de rolo de filme" className="card-icon" />
          <div>
            <h2>Portfólio de Emoções</h2>
            <p>Explore filmes únicos, criados para quem valoriza o inesquecível.</p>
          </div>
        </a>
        
        <a href="https://wa.me/5573998165510" target="_blank" rel="noopener noreferrer" className="card-link whatsapp-cta" aria-label="Entre em contato pelo WhatsApp">
          <h2>Vamos Criar Juntos?</h2>
          <p>Inicie a conversa pelo WhatsApp e vamos dar vida ao seu projeto.</p>
        </a>
        
        <a href="#" className="card-link" aria-label="Leia os testemunhos de nossos clientes">
          <h2>O Que Dizem Sobre Nós</h2>
          <p>A confiança e a emoção de quem já viveu a experiência Ghideon Films.</p>
        </a>
      </div>
    </main>
  );
}

const rootElement = document.getElementById('root');

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}
