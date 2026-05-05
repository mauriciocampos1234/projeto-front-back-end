# 📋 Cadastro de Usuários

Aplicação full-stack para cadastro e listagem de usuários, composta por uma API REST em Node.js/Express (back-end) e uma interface em React/Vite (front-end), com persistência de dados no MongoDB Atlas.

---

## 📁 Estrutura do Projeto

```
projeto-front-back-end/
├── back-end/          # API REST com Node.js, Express e Mongoose
│   ├── .env.example   # Modelo de variáveis de ambiente
│   ├── .gitignore
│   ├── index.js       # Ponto de entrada do servidor
│   ├── package.json
│   └── package-lock.json
│
└── front-end/         # Interface React com Vite
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── UserCard.jsx   # Card de exibição de cada usuário
    │   │   └── UserCard.css
    │   ├── App.jsx            # Componente principal (formulário + listagem)
    │   ├── App.css
    │   ├── main.jsx           # Ponto de entrada do React
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── eslint.config.js
    └── package.json
```

---

## 🚀 Tecnologias Utilizadas

### Back-end
| Tecnologia | Versão | Descrição |
|---|---|---|
| [Node.js](https://nodejs.org/) | — | Runtime JavaScript |
| [Express](https://expressjs.com/) | ^5.2.1 | Framework web para criação de APIs |
| [Mongoose](https://mongoosejs.com/) | ^9.3.3 | ODM para MongoDB |
| [MongoDB](https://www.mongodb.com/atlas) | Atlas | Banco de dados NoSQL em nuvem |
| [dotenv](https://github.com/motdotla/dotenv) | ^17.2.2 | Gerenciamento de variáveis de ambiente |
| [cors](https://github.com/expressjs/cors) | ^2.8.6 | Middleware para habilitar CORS |

### Front-end
| Tecnologia | Versão | Descrição |
|---|---|---|
| [React](https://react.dev/) | ^19.2.4 | Biblioteca para construção de interfaces |
| [Vite](https://vitejs.dev/) | ^8.0.1 | Ferramenta de build e servidor de desenvolvimento |
| [Axios](https://axios-http.com/) | ^1.14.0 | Cliente HTTP para consumir a API |
| [ESLint](https://eslint.org/) | ^9.39.4 | Linter para qualidade de código |

---

## ⚙️ Funcionalidades

- **Cadastro de usuários** — formulário com campos de nome, e-mail e idade
- **Listagem de usuários** — exibe todos os usuários cadastrados no banco de dados
- **Avatar automático** — cada usuário recebe um avatar gerado pelo [RoboHash](https://robohash.org/) com base no seu ID
- **API REST** — endpoints GET e POST para gerenciar usuários
- **Persistência** — dados armazenados no MongoDB Atlas

---

## 🗄️ Modelo de Dados

Coleção `usuarios` no MongoDB:

| Campo | Tipo | Obrigatório | Único | Descrição |
|---|---|---|---|---|
| `nome` | String | ✅ | ❌ | Nome completo do usuário |
| `email` | String | ✅ | ✅ | Endereço de e-mail |
| `idade` | Number | ✅ | ❌ | Idade do usuário |
| `createdAt` | Date | auto | — | Data de criação (gerado pelo Mongoose) |
| `updatedAt` | Date | auto | — | Data de atualização (gerado pelo Mongoose) |

---

## 🔌 Endpoints da API

Base URL: `http://localhost:3000`

| Método | Rota | Descrição | Body (JSON) |
|---|---|---|---|
| `GET` | `/usuarios` | Retorna todos os usuários | — |
| `POST` | `/usuarios` | Cria um novo usuário | `{ "nome": "...", "email": "...", "idade": ... }` |

### Exemplos

**GET /usuarios**
```bash
curl http://localhost:3000/usuarios
```

**POST /usuarios**
```bash
curl -X POST http://localhost:3000/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nome": "João Silva", "email": "joao@email.com", "idade": 25}'
```

---

## 🛠️ Como Executar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) (v18 ou superior)
- [npm](https://www.npmjs.com/)
- Conta no [MongoDB Atlas](https://www.mongodb.com/atlas) com um cluster configurado

---

### 1. Clone o repositório

```bash
git clone https://github.com/mauriciocampos1234/projeto-front-back-end.git
cd projeto-front-back-end
```

---

### 2. Configurar e iniciar o Back-end

```bash
cd back-end
npm install
```

Crie o arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

Edite o arquivo `.env` e insira a URI de conexão do seu MongoDB Atlas:

```env
MONGODB_URI=mongodb+srv://<USUARIO>:<SENHA>@<HOST>/<DATABASE>?appName=<APP>
```

> ⚠️ **Importante:** Não use aspas e não deixe espaços ao redor do `=`. Se a senha contiver caracteres especiais, aplique URL-encoding.

Inicie o servidor:

```bash
node index.js
```

O servidor estará disponível em **http://localhost:3000**.

---

### 3. Configurar e iniciar o Front-end

Abra um novo terminal:

```bash
cd front-end
npm install
npm run dev
```

A aplicação estará disponível em **http://localhost:5173**.

---

## 🖥️ Interface da Aplicação

A interface é composta por:

1. **Formulário de Cadastro** — campos de Nome, E-mail e Idade com botão "Cadastrar"
2. **Lista de Usuários** — cards exibindo avatar, nome, e-mail e idade de cada usuário registrado

Os dados são carregados automaticamente ao abrir a página via `useEffect` e enviados ao servidor via `axios.post` ao submeter o formulário.

---

## 📦 Scripts Disponíveis

### Back-end (`/back-end`)

| Comando | Descrição |
|---|---|
| `node index.js` | Inicia o servidor na porta 3000 |

### Front-end (`/front-end`)

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento (Vite) |
| `npm run build` | Gera o build de produção |
| `npm run preview` | Pré-visualiza o build de produção |
| `npm run lint` | Executa o ESLint para verificar o código |

---

## 🔒 Variáveis de Ambiente

| Variável | Descrição | Obrigatório |
|---|---|---|
| `MONGODB_URI` | String de conexão completa do MongoDB Atlas | ✅ |

> O arquivo `.env` **nunca** deve ser commitado no repositório. Ele já está listado no `.gitignore`.

---

## 👤 Autor

**Mauricio Campos**

---

## 📄 Licença

Este projeto está sob a licença **ISC**.
