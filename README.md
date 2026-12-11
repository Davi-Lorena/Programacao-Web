# 🌐 Programação Web

> Repositório com tudo o que estudei e pratiquei na disciplina **Programação Web**: da estrutura de uma página em HTML até aplicações **full stack** com React, Express, banco de dados e autenticação JWT.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat&logo=prisma&logoColor=white)

---

## 📑 Sumário

1. [Sobre o repositório](#-sobre-o-repositório)
2. [Trilha de aprendizado](#-trilha-de-aprendizado)
3. [Estrutura do repositório](#-estrutura-do-repositório)
4. [Tarefas e exercícios (HTML, CSS e JavaScript)](#-tarefas-e-exercícios-html-css-e-javascript)
5. [Exemplos de manipulação do DOM](#-exemplos-de-manipulação-do-dom)
6. [Fullstack: Express + React](#-fullstack-express--react)
7. [Aulas 17 e 18: autenticação](#-aulas-17-e-18-autenticação)
8. [Treinamento de CRUD no back-end](#-treinamento-de-crud-no-back-end)
9. [Projeto final: Bola Cheia](#-projeto-final-bola-cheia)
10. [Principais aprendizados](#-principais-aprendizados)
11. [Como executar os projetos](#-como-executar-os-projetos)
12. [Tecnologias e conceitos estudados](#-tecnologias-e-conceitos-estudados)
13. [Autor](#-autor)

---

## 📖 Sobre o repositório

Este repositório reúne a **evolução prática** da disciplina de Programação Web. Cada pasta representa uma etapa do aprendizado:

| Etapa | O que foi feito |
| --- | --- |
| **1. Fundamentos** | Páginas estáticas com HTML semântico, formulários e estilização com CSS |
| **2. Interatividade** | JavaScript no navegador, manipulação do DOM e eventos |
| **3. Back-end** | Servidor HTTP com Node.js e Express, rotas, leitura de dados e CORS |
| **4. Integração** | Front-end em React consumindo uma API própria (fullstack) |
| **5. CRUD e autenticação** | Criação, leitura, atualização e remoção de dados, com login via JWT |
| **6. Projeto final** | Sistema completo, em equipe, separado em dois repositórios (front-end e back-end) |

---

## 🧭 Trilha de aprendizado

```
HTML  →  CSS  →  JavaScript  →  DOM e eventos  →  Node + Express  →  React  →  CRUD  →  Autenticação (JWT)  →  Projeto final
```

Cada conceito novo foi aplicado logo em seguida em um exercício, e os exercícios foram ficando mais complexos até chegar ao projeto final.

---

## 🗂 Estrutura do repositório

```
Programa--o-Web/
├── Tarefas-Exercícios/        # Exercícios de HTML, CSS e JavaScript (1 a 5)
│   ├── exercicio-1/           # Formulário em HTML puro
│   ├── exercicio-2/           # Tela de login estilizada com CSS
│   ├── exercício-3/           # Carrinho de compras com manipulação do DOM
│   ├── exercicio-4/           # Jogo da adivinhação
│   ├── exercício-5/           # Carrinho de compras (versão 2)
│   └── exercicios.zip         # Pacote com todos os exercícios
│
├── Exemplos DOM/
│   └── Exemplo 1/             # Troca de cor de fundo aleatória
│
├── fullstack/
│   ├── back/                  # API em Node.js + Express
│   └── front/                 # Interface em React + Vite
│
└── Aulas 17 e 18/
    ├── aula-17-backend-autenticacao/
    └── aula-18-frontend-autencicacao/
```

---

## ✏️ Tarefas e exercícios (HTML, CSS e JavaScript)

### Exercício 1: Formulário de apresentação de projetos de extensão

**Foco:** HTML semântico e formulários.

Página com um formulário completo para equipes cadastrarem projetos de extensão.

- **Estrutura semântica:** `header`, `nav`, `main`, `form`, `fieldset`, `legend` e `footer`
- **Navegação:** menu com links que abrem em nova aba (`target="_blank"`)
- **Campos de texto** com `label` associado ao `input` pelo atributo `for`/`id` (acessibilidade)
- **Radio buttons** agrupados pelo mesmo `name`, para permitir escolher só uma área de atuação
- **Select** para o tipo de fomento (Empresa Júnior, Competição, PET, ONG)
- **Validação nativa** do navegador com o atributo `required`

📁 `Tarefas-Exercícios/exercicio-1/`

---

### Exercício 2: PokéCatch (tela de login)

**Foco:** CSS, layout com Flexbox e organização de estilos.

Tela de login com tema Pokémon, com a estilização separada em um arquivo próprio.

- **Reset de CSS** (`margin`, `padding` e `box-sizing: border-box`)
- **Flexbox** (`display: flex`, `flex-direction`, `justify-content`) para menu e centralização
- **CSS Nesting:** seletores aninhados com `&`, deixando o CSS mais organizado
- **Fonte personalizada** via Google Fonts
- **Altura mínima** com `min-height: 100vh` e rodapé fixo na base da página
- **Campos do tipo `email` e `password`**

📁 `Tarefas-Exercícios/exercicio-2/`

---

### Exercício 3: Carrinho de Compras Mágico

**Foco:** primeiro contato com JavaScript e manipulação do DOM.

Carrinho em que o usuário digita o nome de um produto e o adiciona a uma lista.

- Seleção de elementos com `document.querySelector`
- Evento de clique com `addEventListener`
- Validação de campo vazio, com `alert` para o usuário
- Geração dinâmica de itens com **template literals**
- Botões **+** e **-** para alterar a quantidade de cada produto
- Remoção automática do item quando a quantidade chega a zero (`li.remove()`)
- Navegação entre elementos com `parentNode` e `querySelector` dentro do item

📁 `Tarefas-Exercícios/exercício-3/`

---

### Exercício 4: Jogo da Adivinhação

**Foco:** lógica de programação, estado e eventos.

O computador "pensa" em um número dentro de um intervalo definido pelo usuário, e o jogador tenta adivinhar.

- Geração de número aleatório dentro de um intervalo (`Math.random` e `Math.floor`)
- **Controle de estado** com variáveis (`pensarClicado`, `contador`, `numeroPensado`)
- Dicas de "maior" e "menor" a cada tentativa
- Contagem de tentativas, exibida na mensagem de vitória
- **Tratamento de casos inválidos:** campos vazios e tentativa antes de "pensar"
- Conversão de `string` para `number` com `Number()`
- Uso de `id` para ligar HTML e JavaScript

📁 `Tarefas-Exercícios/exercicio-4/`

---

### Exercício 5: Carrinho de compras (versão 2)

**Foco:** evolução do exercício 3, com mais funcionalidades.

- Seletor de quantidade **antes** de adicionar o produto (botões **+** e **-**, com mínimo de 1)
- Limpeza dos campos após cada inserção
- **Contador de total de produtos**, atualizado ao adicionar e remover
- Uso de `.trim()` para evitar nomes preenchidos só com espaços
- Eventos definidos diretamente via propriedade (`onclick`), comparados com `addEventListener`

📁 `Tarefas-Exercícios/exercício-5/`

---

## 🎨 Exemplos de manipulação do DOM

### Exemplo 1: Cor de fundo aleatória

Ao clicar no botão, o fundo da página muda para uma cor RGB aleatória, e o valor aparece na tela.

- Função que gera um objeto `{ r, g, b }` com valores de 0 a 255
- Alteração de estilo via JavaScript (`element.style.backgroundColor`)
- Atualização de texto com `innerText`
- Interpolação de strings para montar o valor `rgb(r, g, b)`

📁 `Exemplos DOM/Exemplo 1/`

---

## 🔗 Fullstack: Express + React

Primeira aplicação completa, com **back-end e front-end separados** conversando por HTTP.

### Back-end (`fullstack/back`)

Servidor em **Node.js + Express** que lê os dados de um arquivo JSON (`db/pokemon.json`) e os expõe por rotas `GET`.

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/buscar` | Retorna todos os registros |
| GET | `/buscar/:tipo` | Filtra os registros por tipo |
| GET | `/buscar/id/:id` | Retorna um registro pelo `id` |

**O que foi praticado:**

- Criação do servidor com Express e escuta na porta `3000`
- Leitura de arquivos com o módulo `fs` e montagem de caminhos com `path.join(__dirname, ...)`
- **Parâmetros de rota** (`req.params`) para filtros e busca por id
- Métodos de array (`filter`, `find`) para consultar os dados
- Resposta em JSON com `res.json`
- **CORS** (`cors`) para liberar o acesso do front-end, que roda em outra porta

📁 `fullstack/back/`

### Front-end (`fullstack/front`)

Interface em **React 19 + Vite** que consome a API do back-end e exibe os dados em cards.

- Projeto criado com **Vite** (servidor de desenvolvimento rápido e build)
- **Componentização:** `App`, `MaisCards` (lista) e `Card` (item)
- **Estado** com o hook `useState`
- **Requisição HTTP** com `fetch`, usando `async/await`
- **Renderização de listas** com `map` e a prop `key`
- Passagem de dados entre componentes via **props** (incluindo o *spread* `{...card}`)
- ESLint configurado e **React Compiler** habilitado no template

📁 `fullstack/front/`

---

## 🔐 Aulas 17 e 18: autenticação

Pastas reservadas para as aulas sobre **autenticação**:

- 📁 `Aulas 17 e 18/aula-17-backend-autenticacao/`: autenticação no back-end (cadastro, login, hash de senha e JWT)
- 📁 `Aulas 17 e 18/aula-18-frontend-autencicacao/`: autenticação no front-end (login, armazenamento do token e rotas privadas)

O que foi estudado nessas aulas foi aplicado na prática no [projeto final](#-projeto-final-bola-cheia), com `bcrypt` para criptografar senhas, `jsonwebtoken` para gerar e validar tokens e rotas privadas no front-end.

---

## 🛠 Treinamento de CRUD no back-end

Antes do projeto final, fiz uma tarefa para **treinar a criação de CRUDs no back-end**, que serviu de preparação direta para o projeto.

🔗 **Repositório:** https://github.com/Davi-Lorena/Tarefa-Crud-Backend

**O que o CRUD representa:**

| Letra | Operação | Método HTTP | Exemplo de rota |
| --- | --- | --- | --- |
| **C**reate | Criar um registro | `POST` | `POST /itens` |
| **R**ead | Listar ou buscar registros | `GET` | `GET /itens` e `GET /itens/:id` |
| **U**pdate | Atualizar um registro | `PUT` | `PUT /itens/:id` |
| **D**elete | Remover um registro | `DELETE` | `DELETE /itens/:id` |

**O que esse treino reforçou:**

- Criação de rotas para cada operação
- Leitura de dados enviados no corpo (`req.body`), nos parâmetros (`req.params`) e na query string (`req.query`)
- Códigos de status HTTP adequados (`200`, `201`, `204`, `400`, `404`)
- Organização do código em camadas

---

## ⚽ Projeto final: Bola Cheia

**Bola Cheia** é um sistema web para **cadastro e gerenciamento de jogadores de futebol**, desenvolvido **em equipe** como projeto final. Cada usuário cria sua conta, faz login e cadastra jogadores com time, divisão e número de gols, podendo listar, buscar, editar e excluir. No cadastro, o sistema busca dados reais de jogadores (time, posição e foto) em uma API externa de futebol, a **TheSportsDB**.

O projeto está dividido em **dois repositórios**:

| Parte | Repositório | Stack |
| --- | --- | --- |
| 🖥 **Front-end** | [bola-cheia-frontend](https://github.com/Davi-Lorena/bola-cheia-frontend) | Next.js 16, React 19, TypeScript, Tailwind CSS 4, Zod, Sonner |
| ⚙️ **Back-end** | [bola-cheia-Backend](https://github.com/Davi-Lorena/bola-cheia-Backend) | Node.js, Express, TypeScript, Prisma, SQLite, JWT, bcrypt, Zod |

### Funcionalidades

- Cadastro de usuário e login, com validação de campos, e-mail, senha e confirmação
- **Rotas privadas:** sem login, o usuário é levado para a tela de login
- **Dashboard** com total de jogadores, times e gols, ranking dos 5 artilheiros e gols por divisão
- **CRUD de jogadores:** cadastrar, listar, ver detalhes, editar e excluir (com confirmação)
- **Busca e filtros** por nome, time e divisão
- **Integração com API externa:** ao digitar o nome do jogador, o formulário é preenchido com time, posição, foto e divisão
- **Tolerância a falhas:** se a API externa estiver fora do ar, o sistema avisa e o cadastro continua manualmente
- Layout responsivo, com barra de abas no celular

### Arquitetura do back-end

```
src/
├── configs/       # configurações (JWT, TheSportsDB)
├── controllers/   # recebem a requisição e validam os dados com Zod
├── middlewares/   # autenticação (JWT) e tratamento de erros
├── prisma/        # conexão com o banco de dados
├── routes/        # definição das rotas
├── services/      # regras de negócio e acesso ao banco / API externa
└── utils/         # AppError e cache em memória
```

**Rotas da API** (as protegidas exigem `Authorization: Bearer <token>`):

| Método | Rota | Descrição | Protegida |
| --- | --- | --- | :---: |
| POST | `/users` | Cadastra usuário | ❌ |
| POST | `/sessions` | Faz login e devolve o token JWT | ❌ |
| GET | `/jogadores` | Lista jogadores (filtros `busca`, `time`, `divisao`) | ✅ |
| GET | `/jogadores/times` | Lista os times cadastrados | ✅ |
| GET | `/jogadores/:id` | Detalhe de um jogador | ✅ |
| POST | `/jogadores` | Cadastra jogador | ✅ |
| PUT | `/jogadores/:id` | Atualiza jogador | ✅ |
| DELETE | `/jogadores/:id` | Remove jogador | ✅ |
| GET | `/externo/times?busca=` | Busca times na TheSportsDB | ✅ |
| GET | `/externo/jogadores?busca=` | Busca jogadores na TheSportsDB | ✅ |

**Modelo de dados (Prisma):** um `User` possui vários `Jogador`. Cada jogador pertence a um usuário, e cada usuário só enxerga os jogadores que cadastrou.

**Boas práticas aplicadas:**

- Separação em **controller → service → banco**, com responsabilidades bem definidas
- **Validação** dos dados de entrada com Zod
- Senhas **criptografadas** com bcrypt e tokens **JWT** com expiração de 24 horas
- **Middleware de autenticação** protegendo todas as rotas após `/sessions`
- Classe **`AppError`** e middleware de tratamento de erros, com `express-async-errors`
- **Regra de negócio:** impede cadastrar o mesmo jogador (mesmo nome e time) duas vezes para o mesmo usuário (erro `409`)
- **Cache em memória** de 10 minutos para as chamadas à API externa, que passam pelo back-end para proteger a chave e tratar falhas (`503` com mensagem amigável)
- Segredos em variáveis de ambiente, com `.env.example` documentado

### Arquitetura do front-end

```
src/
├── app/          # páginas (rotas do Next.js) e schemas Zod
├── components/   # componentes reutilizáveis (Header, JogadorForm, BuscaJogadorExterno...)
├── hooks/        # hooks próprios (useUsuarioLogado)
├── services/     # chamadas ao back-end (auth, jogadores, externo)
├── tipos/        # tipos TypeScript
└── utils/        # funções de apoio (estatísticas do dashboard, tradução da API externa)
```

### Minha participação

| Integrante | GitHub | Responsabilidades |
| --- | --- | --- |
| **Davi Lorena** | [@Davi-Lorena](https://github.com/Davi-Lorena) | **Autenticação:** cadastro, login, JWT, middleware de autenticação e rotas privadas |
| Diego Nadur | [@diegonadurcrv-ux](https://github.com/diegonadurcrv-ux) | CRUD de jogadores, filtros e validação |
| Théo Fellipe | [@TheoFellipe](https://github.com/TheoFellipe) | API externa, cache, estilos globais, Header, Dashboard e busca no formulário |

---

## 💡 Principais aprendizados

### Front-end

- **HTML semântico** melhora a organização, a acessibilidade e o SEO, usando tags com significado em vez de `div` para tudo.
- **Formulários:** `label`, `fieldset`, tipos de `input` e validação nativa já resolvem boa parte do trabalho.
- **CSS moderno:** reset, Flexbox, nesting e fontes externas para layouts consistentes.
- **DOM e eventos:** o JavaScript lê, altera, cria e remove elementos da página em resposta às ações do usuário.
- **React:** pensar em componentes, estado e props, em vez de manipular o DOM manualmente.
- **Consumo de APIs:** `fetch` com `async/await` e atualização da tela a partir do estado.
- **Validação com Zod** nos formulários e **feedback ao usuário** com notificações.

### Back-end

- **Como funciona uma API REST:** rotas, métodos HTTP, parâmetros e respostas em JSON.
- **CORS:** por que o navegador bloqueia requisições entre origens diferentes e como liberar.
- **CRUD completo** com banco de dados e ORM (Prisma), no lugar de arquivos JSON.
- **Arquitetura em camadas:** rotas → controllers → services, para manter o código organizado e testável.
- **Autenticação e segurança:** hash de senha, JWT, middleware de proteção de rotas e isolamento dos dados por usuário.
- **Tratamento de erros** padronizado, com códigos HTTP corretos (`400`, `401`, `404`, `409`, `503`).
- **Integração com APIs externas**, usando cache para reduzir chamadas e fallback para quando o serviço cai.
- **Variáveis de ambiente** para não expor segredos no código.

### Boas práticas e trabalho em equipe

- **TypeScript** para encontrar erros antes de rodar o código.
- **Git e GitHub:** commits, repositórios separados para front e back e documentação com README.
- **Divisão de responsabilidades** em equipe, com integração entre as partes por contrato de API.
- **Evolução do código:** os primeiros exercícios usavam `innerHTML +=` para montar listas, e o projeto final já usa componentes e estado.

---

## ▶️ Como executar os projetos

### Exercícios (HTML/CSS/JS)

Não precisam de instalação. Abra o `index.html` (ou o `.html` da pasta) no navegador.

### Fullstack (Express + React)

**Pré-requisito:** Node.js 20 ou superior.

```bash
# 1. Back-end (porta 3000)
cd fullstack/back
npm install
node server.js

# 2. Front-end (em outro terminal)
cd fullstack/front
npm install
npm run dev
```

Acesse o endereço que o Vite mostrar no terminal (normalmente `http://localhost:5173`).

### Projeto final

**Back-end** (`http://localhost:3001`):

```bash
git clone https://github.com/Davi-Lorena/bola-cheia-Backend.git
cd bola-cheia-Backend
npm install
cp .env.example .env      # troque o JWT_SECRET por um texto só seu
npx prisma db push
npx prisma generate
npm run dev
```

**Front-end** (`http://localhost:3000`):

```bash
git clone https://github.com/Davi-Lorena/bola-cheia-frontend.git
cd bola-cheia-frontend
npm install
echo "NEXT_PUBLIC_API_URL=http://localhost:3001" > .env.local
npm run dev
```

> Suba primeiro o back-end e depois o front-end.

---

## 🧰 Tecnologias e conceitos estudados

| Área | Tecnologias e conceitos |
| --- | --- |
| **Marcação** | HTML5, semântica, formulários, acessibilidade básica |
| **Estilo** | CSS3, Flexbox, CSS Nesting, Google Fonts, Tailwind CSS |
| **Linguagem** | JavaScript (ES6+), TypeScript, template literals, arrow functions, `async/await` |
| **Navegador** | DOM, eventos, `fetch`, `querySelector` |
| **Front-end** | React, Vite, Next.js, hooks, props, componentização |
| **Back-end** | Node.js, Express, rotas, middlewares, CORS |
| **Dados** | Arquivos JSON, SQLite, Prisma ORM |
| **Segurança** | bcrypt, JWT, rotas protegidas, variáveis de ambiente |
| **Validação** | Zod, validação nativa de formulários |
| **Ferramentas** | Git, GitHub, npm, ESLint, `tsx` |
| **Integração** | API REST própria e API externa (TheSportsDB), cache em memória |

---

## 👤 Autor

**Davi Lorena**

[![GitHub](https://img.shields.io/badge/GitHub-Davi--Lorena-181717?style=flat&logo=github)](https://github.com/Davi-Lorena)

Feito com ♥ durante a disciplina de Programação Web.
