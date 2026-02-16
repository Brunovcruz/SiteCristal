export default function Pacotes({ categoriaId, aoAvancar, aoVoltar }) {
  return (
    <div>
      <h2>Escolha seu Pacote</h2>
      
      {(categoriaId === 0 || categoriaId === 2 || categoriaId === 3) && (
        <div style={{ marginBottom: '15px' }}>
          <label>Aulas de Moto (A): </label>
          <select id="qtdA" style={estiloInput}>
            {[2, 4, 6, 8, 10].map(v => <option key={v} value={v}>{v} aulas</option>)}
          </select>
        </div>
      )}

      {(categoriaId === 1 || categoriaId === 2 || categoriaId === 4) && (
        <div style={{ marginBottom: '15px' }}>
          <label>Aulas de Carro (B): </label>
          <select id="qtdB" style={estiloInput}>
            {[2, 4, 6, 8, 10].map(v => <option key={v} value={v}>{v} aulas</option>)}
          </select>
        </div>
      )}

      <button onClick={() => {
        const a = document.getElementById('qtdA')?.value || 0;
        const b = document.getElementById('qtdB')?.value || 0;
        aoAvancar(parseInt(a), parseInt(b));
      }} style={estiloProximo}>VER ORÇAMENTO</button>
      
      <button onClick={aoVoltar} style={estiloBotaoSimples}>VOLTAR</button>
    </div>
  );
}

const estiloInput = { width: '100%', padding: '10px', marginTop: '5px' };
const estiloProximo = { width: '100%', padding: '15px', backgroundColor: '#1a2a6c', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' };
const estiloBotaoSimples = { width: '100%', padding: '10px', marginTop: '10px', background: 'none', border: 'none', cursor: 'pointer', color: '#666' };