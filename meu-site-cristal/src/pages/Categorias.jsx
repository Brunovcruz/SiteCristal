export default function Categorias({ aoSelecionar, aoVoltar }) {
  const opcoes = [
    { id: 0, nome: "Categoria A" },
    { id: 1, nome: "Categoria B" },
    { id: 2, nome: "Categoria AB" },
    { id: 3, nome: "Inclusão A" },
    { id: 4, nome: "Inclusão B" }
  ];

  return (
    <div>
      <h2>Selecione a Categoria</h2>
      {opcoes.map(cat => (
        <button key={cat.id} onClick={() => aoSelecionar(cat.id, cat.nome)} style={estiloBotao}>
          {cat.nome}
        </button>
      ))}
      <button onClick={aoVoltar} style={{ ...estiloBotao, backgroundColor: '#666' }}>VOLTAR</button>
    </div>
  );
}

const estiloBotao = { width: '100%', padding: '12px', margin: '5px 0', cursor: 'pointer', backgroundColor: '#fff', border: '1px solid #1a2a6c', borderRadius: '5px', fontWeight: 'bold' };