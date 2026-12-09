# Portfólio

Site de portfólio feito em React, com uma API em Node que guarda os projetos no banco de dados.

**Site publicado:** https://henriquegnatta.github.io/portfolio-angular/

## O que tem no projeto

- `portfolio-react`: o site (front-end)
- `api-node`: a API em Node, com login e token
- `api`: a mesma API feita em PHP
- `sql`: os scripts que criam o banco
- `docs`: o site já pronto, que o GitHub Pages mostra

## Como rodar a API

```bash
sudo service mariadb start
sudo mysql < sql/setup.sql
sudo mysql < sql/usuarios.sql
cd api-node
npm install
node criar-usuario.js seu@email.com suasenha
node server.js
```

A API fica em http://localhost:3000. Deixe a porta 3000 em Public para o site conseguir acessar.

## Como testar a API

### Consultar todos os projetos (GET)

Não precisa de login.

```bash
curl -i http://localhost:3000/api/projetos
```

### Consultar um projeto pelo ID (GET)

Não precisa de login. Substitua `1` pelo ID desejado.

```bash
curl -i http://localhost:3000/api/projetos/1
```

### Consultar tecnologias (GET)

Não precisa de login.

```bash
curl -i http://localhost:3000/api/tecnologias
```

### Fazer login e obter o token (POST)

O token vale por 2 horas.

```bash
curl -i -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"seu@email.com","senha":"suasenha"}'
```

Guarde o token retornado em uma variável:

```bash
TOKEN="cole_seu_token_aqui"
```

Com o token é possível criar, editar e apagar projetos.

### Cadastrar um projeto (POST)

```bash
curl -i -X POST http://localhost:3000/api/projetos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"nome":"Projeto de teste","ano":2026}'
```

### Editar um projeto (PUT)

Substitua `1` pelo ID do projeto que deseja editar.

```bash
curl -i -X PUT http://localhost:3000/api/projetos/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"nome":"Projeto editado","ano":2026}'
```

### Excluir um projeto (DELETE)

Substitua `1` pelo ID do projeto que deseja excluir.

```bash
curl -i -X DELETE http://localhost:3000/api/projetos/1 \
  -H "Authorization: Bearer $TOKEN"
```

As operações de cadastro, edição e exclusão exigem autenticação. Sem um token válido, a API retorna erro HTTP 401.

## Como publicar o site

Dentro de `portfolio-react`:

```bash
npm run publicar
cd ..
git add .
git commit -m "Atualiza o site"
git push
```

No GitHub, em Settings → Pages, deixe a branch `main` e a pasta `/docs`.

## Antes de mostrar o site

1. Ligar o banco: `sudo service mariadb start`
2. Ligar a API: `cd api-node` e `node server.js`
3. Conferir se a porta 3000 está em Public.

Sem a API ligada, o site abre, mas mostra só a mensagem de erro no lugar dos projetos.