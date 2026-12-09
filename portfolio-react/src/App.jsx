import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';

import API from './api.js';
import Cabecalho from './Cabecalho.jsx';
import Gestao from './Gestao.jsx';
import Inicio from './Inicio.jsx';
import Rodape from './Rodape.jsx';
import NaoEncontrada from './NaoEncontrada.jsx';

function App() {
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function buscarProjetos() {
      try {
        const resposta = await fetch(`${API.defaults.baseURL}/projetos`);

        if (!resposta.ok) {
          throw new Error('Falha ao buscar projetos (' + resposta.status + ')');
        }

        const dados = await resposta.json();
        setProjetos(dados);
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
          <Route
            path="/"
            element={
              <Inicio projetos={projetos} carregando={carregando} erro={erro} />
            }
          />
          <Route path="/gestao" element={<Gestao />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>

      <Rodape />
    </>
  );
}

export default App;