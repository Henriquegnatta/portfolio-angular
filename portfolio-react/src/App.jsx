
import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';

import API from './api.js';
import Cabecalho from './Cabecalho.jsx';
import Gestao from './Gestao.jsx';
import Inicio from './Inicio.jsx';
import Rodape from './Rodape.jsx';

function App() {
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function buscarProjetos() {
      try {
        const resposta = await API.get('/projetos');

        setProjetos(resposta.data);
      } catch (falha) {
        console.error('Erro ao buscar projetos:', falha);
        setErro('Não foi possível carregar os projetos: ' + falha.message);
      } finally {
        setCarregando(false);
      }
    }

    buscarProjetos();
  }, []);

  return (
    <>
      <Cabecalho />

      <main>
        <Routes>
          <Route path="/" element={<Inicio />}/>
          <Route path="/gestao"element={<Gestao />} />
        </Routes>
      </main>

      <Rodape />
    </>
  );
}

export default App;
