import { useState } from 'react';
import Home from './pages/Home';
import Categorias from './pages/Categorias';
import Pacotes from './pages/Pacotes';
import Orcamento from './pages/Orcamento';

function App() {
  const [etapa, setEtapa] = useState(1);
  const [dados, setDados] = useState({ categoriaId: -1, categoriaNome: '', aulasA: 0, aulasB: 0 });

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', fontFamily: 'Arial' }}>
      {etapa === 1 && <Home aoAvancar={() => setEtapa(2)} />}
      
      {etapa === 2 && <Categorias aoVoltar={() => setEtapa(1)} aoSelecionar={(id, nome) => {
        setDados({...dados, categoriaId: id, categoriaNome: nome});
        setEtapa(3);
      }} />}

      {etapa === 3 && <Pacotes categoriaId={dados.categoriaId} aoVoltar={() => setEtapa(2)} aoAvancar={(a, b) => {
        setDados({...dados, aulasA: a, aulasB: b});
        setEtapa(4);
      }} />}

      {etapa === 4 && <Orcamento dados={dados} aoReiniciar={() => setEtapa(1)} />}
    </div>
  );
}

export default App;