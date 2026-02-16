// src/pages/Home.jsx
export default function Home({ aoAvancar }) {
  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1 style={{ color: '#1a2a6c' }}>AUTOESCOLA CRISTAL</h1>
      <p>Bem-vindo ao nosso sistema de orçamentos online.</p>
      <button 
        style={{ padding: '15px 30px', backgroundColor: '#1a2a6c', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
        onClick={aoAvancar}
      >
        CONHECER OS PLANOS
      </button>
    </div>
  );
}