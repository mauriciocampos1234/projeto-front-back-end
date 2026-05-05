// express é um framework para Node.js que facilita a criação de servidores web e APIs.
// Ele fornece uma série de recursos e funcionalidades para lidar com rotas, requisições HTTP, middleware,
// entre outros aspectos do desenvolvimento web. Com o Express, os desenvolvedores podem criar aplicativos web de forma rápida e eficiente,
// aproveitando sua simplicidade e flexibilidade.
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const envPath = join(__dirname, ".env");
const dotenvResult = dotenv.config({ path: envPath, quiet: true });

const app = express(); // app é uma variável que representa a aplicação Express.
// Ela é usada para configurar rotas, middleware e outras funcionalidades do servidor web.
app.use(express.json()); // Aqui a variável app que guarda a aplicação Exepress, nós estamos avisando para o Express que use json que criamos abaixo
app.use(cors()); // O CORS (Cross-Origin Resource Sharing) é um mecanismo de segurança implementado pelos navegadores para controlar o acesso a recursos em um servidor a partir de um domínio diferente daquele que originou a requisição. O middleware cors() do Express é usado para habilitar o CORS em uma aplicação Express, permitindo que o servidor aceite requisições de origens diferentes, o que é especialmente útil em aplicações web onde o front-end e o back-end estão hospedados em domínios diferentes.

const mongoUri = (process.env.MONGODB_URI ?? "").trim();

if (!mongoUri) {
  if (dotenvResult.error) {
    console.error(
      `Falha ao carregar o arquivo .env em ${envPath}: ${dotenvResult.error.message}`,
    );
  } else {
    const chavesCarregadas = Object.keys(dotenvResult.parsed ?? {});
    console.error(
      `Arquivo .env lido em ${envPath}, mas MONGODB_URI não foi encontrada (ou está vazia). Chaves carregadas: ${chavesCarregadas.length ? chavesCarregadas.join(", ") : "(nenhuma)"}`,
    );
  }
  console.error(
    "Defina MONGODB_URI no arquivo .env (ex.: MONGODB_URI=mongodb+srv://USUARIO:SENHA@host/db). Sem aspas e sem espaços ao redor do '='.",
  );
  process.exit(1);
}

mongoose
  .connect(mongoUri)
  .then(() => console.log("Conexão com o MongoDB estabelecida com sucesso!"))
  .catch((error) => console.log(error));

// Enviando para o BD MongoDB os dados do usuário, que estão contidos em req.body, para o banco de dados MongoDB usando o Mongoose.
const usuarioSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true },
    email: { type: String, required: true, unique: true }, // O campo email é do tipo String, é obrigatório (required: true) e deve ser único (unique: true) no banco de dados, ou seja, não pode haver dois usuários com o mesmo email.
    idade: { type: Number, required: true },
  },
  { timestamps: true },
); // O timestamps: true é uma opção que, quando habilitada, adiciona automaticamente os campos createdAt e updatedAt ao esquema do Mongoose. Esses campos armazenam a data e hora de criação e atualização de cada documento no banco de dados, respectivamente.

const Usuario = mongoose.model("Usuario", usuarioSchema); // O método mongoose.model() é usado para criar um modelo de dados com base em um esquema definido. Ele recebe dois argumentos: o nome do modelo (neste caso, "Usuario") e o esquema que define a estrutura dos documentos desse modelo (neste caso, usuarioSchema). O modelo criado é então armazenado na variável Usuario, que pode ser usada para interagir com a coleção de usuários no banco de dados MongoDB.

// Request (req) ⇒ requisição que o front-end faz para o back-end response (res) ⇒ resposta que o back-end envia para o front-end
app.get("/usuarios", async (req, res) => {
  const usuariosDoBanco = await Usuario.find(); // O método find() do modelo Usuario é usado para buscar todos os documentos da coleção de usuários no banco de dados MongoDB. Ele retorna uma promessa (Promise) que resolve para um array de objetos representando os usuários encontrados.
  res.json(usuariosDoBanco); // res.json() é um método do objeto de resposta (res) em Express que é usado para enviar uma resposta JSON para o cliente.
});

// Criando um novo usuário
// Promisse (Promessa) é: Quanto tempo o BD demora para responder
// async é Você coloca antes de uma função para dizer: "Ei, esta função vai realizar tarefas que podem demorar".
// await é Você usa dentro da função para dizer: "Espere este resultado específico aqui antes de continuar para a próxima linha desta função, mas deixe o resto do programa rodar normalmente"
app.post("/usuarios", async (req, res) => {
  const usuarioCriado = await Usuario.create(req.body); // O método create() do modelo Usuario é usado para criar um novo documento no banco de dados MongoDB com os dados fornecidos em req.body. Ele recebe os dados do usuário como argumento e retorna uma promessa (Promise) que resolve para o documento criado.
  res.json(usuarioCriado);
});

// .listem faz o servidor rodar na porta 3000, e a função de callback(Escutar) é executada quando o servidor começa a rodar
// Esta => é a sintaxe de arrow function, que é uma forma mais curta de escrever funções em JavaScript
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000 do navegador");
});
