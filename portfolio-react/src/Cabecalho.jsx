import {Link} from 'react-router-dom';
function Cabecalho() {
  return (
    <header>
      <h1>Meu Portfólio</h1>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/gestao"></Link>
      
      </nav>
    </header>
  );
}
export default Cabecalho;