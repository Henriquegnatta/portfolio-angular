import CardProjeto from './CardProjeto.jsx';
import Catalogo from './Catalogo.jsx';
import Contato from './Contato.jsx';

function Inicio({ projetos = [], carregando, erro }) {
  return (
    <>
      <h2>Meus Projetos</h2>

      {carregando && <p>Carregando projetos...</p>}

      {erro && <p className="erro">{erro}</p>}

      {!carregando && !erro && (
        <div className="cards">
          {projetos.map((p) => (
            <CardProjeto
              key={p.id}
              nome={p.nome}
              descricao={p.descricao}
              tecnologias={p.tecnologias}
              link_github={p.link_github}
              ano={p.ano}
            />
          ))}
        </div>
      )}

      <Catalogo />

      <Contato />
    </>
  );
}

export default Inicio;
