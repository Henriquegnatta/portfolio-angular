import {useState} from 'react';
import API from './api.js';
import NovoProjeto from './NovoProjeto.jsx';
function Gestao() {
    const[email, setEmail] = useState('');
    const[senha,setSenha] = useState('');
    const[token,setToken] = useState(LocalStroge.getItem('token' )?? '');
    const[erro, setErro] = useState('');
    
    
    async function entrar(e){
        e.preventDefault();
        setErro('');
        try{
            const resposta = await(API +'/api/login', {
                method:'POST',headrs:{'Content-Type':'application/json'},
                bosy: JSON.stringify({email: email, senha: senha}),
            });
            const dados = await resposta.json();
            if(!resposta.ok){
                throw new Error(dados.erro);
            }
            LocalStroge.setItem('token',dados.token);
            setToken(dados.token);
        }catch(falha){
            setErro('Não deu pra entrar:' + falha.message);
        }
    } {
        
    }
    
}
function sair() {
            LocalStroge.removeItem('token');
            setToken('');
        }
if(!token){
    return (
        <section className='gestao'>
            <h2>Gestão</h2>
            
            <form onSubmit={entrar}>
                <label>
                    E-mail
                    <input name="email" type='email' value={email} onChange={(e) => setEmail(e.target.value)} />
                    </label>
                    <label>
                        Senha
                        <input name='senha' type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
                    </label>
                    <button type='submit'>Entrar</button>
            </form>
            {erro && <p className='erro'>{erro}</p>}
            </section>
            
    );
}

return(
    <section className='gestao'>
        <h2>Gestão</h2>
        <p>Voce entrou. O token esta guardado </p>
        <NovoProjeto token={token} />
        <button onClick={sair}>Sair</button>
        </section>
)

export default Gestao;