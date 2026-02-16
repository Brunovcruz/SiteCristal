export default function Orcamento({ dados, aoReiniciar }) {
  const { categoriaId, categoriaNome, aulasA, aulasB } = dados;

  // Lógica de valores do seu código C++
  const valorBaseA = (a) => ({ 2: 300, 4: 475, 6: 650.1, 8: 825.12, 10: 1000 }[a] || 0);
  const valorBaseB = (a) => ({ 2: 300, 4: 525, 6: 750, 8: 974.96, 10: 1200 }[a] || 0);
  
  const taxas = categoriaId === 2 ? 1010.21 : (categoriaId >= 3 ? 510.75 : 834.23);

  let vEscola = valorBaseA(aulasA) + valorBaseB(aulasB);
  if ((categoriaId !== 2 && (aulasA <= 4 || aulasB <= 4)) || (categoriaId === 2 && (aulasA + aulasB) <= 8)) {
    vEscola += 100; // Taxa de serviço/matrícula
  }

  const totalGeral = vEscola + taxas;

  return (
    <div style={{ border: '1px solid #1a2a6c', padding: '15px', borderRadius: '8px' }}>
      <h3>{categoriaNome}</h3>
      <p>Autoescola: R$ {vEscola.toFixed(2)}</p>
      <p>Taxas Detran/Clínica: R$ {taxas.toFixed(2)}</p>
      <div style={{ backgroundColor: '#1a2a6c', color: '#fff', padding: '10px', textAlign: 'center', fontSize: '20px', fontWeight: 'bold' }}>
        TOTAL: R$ {totalGeral.toFixed(2)}
      </div>
      
      <button onClick={() => window.print()} style={estiloAcao}>SALVAR PDF</button>
      <button onClick={() => window.open(`https://wa.me/5588999138424?text=Orçamento: ${categoriaNome}`)} style={{...estiloAcao, backgroundColor: '#25d366'}}>WHATSAPP</button>
      <button onClick={aoReiniciar} style={{...estiloAcao, backgroundColor: '#c0392b'}}>NOVO ORÇAMENTO</button>
    </div>
  );
}

const estiloAcao = { width: '100%', padding: '12px', marginTop: '10px', color: 'white', backgroundColor: '#27ae60', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' };