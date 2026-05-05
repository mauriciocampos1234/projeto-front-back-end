import "./App.css";
import { useState, useEffect } from "react";
import UserCard from "./components/UserCard";
import axios from "axios";
function App() {
  //Aqui vai o código JavaScript do componente, como funções, estados, etc.
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [age, setAge] = useState();
  const [users, setUsers] = useState([]);
  // useState é um hook do React que permite adicionar estado a um componente funcional.
  // Ele retorna um array com dois elementos: o valor atual do estado e uma função para atualizá-lo.
  // No exemplo acima, estamos criando quatro estados: name, email, age e users, cada um com sua respectiva
  // função de atualização (setName, setEmail, setAge e setUsers).
  // setName, setEmail, setAge e setUsers são as funções(set) que colocam os valores da variável.
  // O REACT funciona como clone do DOM, ou seja, ele tem uma cópia do DOM real e quando o estado de um componente muda,
  // o React atualiza a cópia do DOM e depois compara com o DOM real para fazer as mudanças necessárias de forma eficiente. Que é o
  // que chamamos de Virtual DOM.

  // useEffect é buscar dados em uma API
  useEffect(() => {
    async function buscarUsuarios(){
      const resposta = await axios.get("http://localhost:3000/usuarios")
      setUsers(resposta.data) // resposta.data (data em inglês é dados) é a parte da resposta da requisição HTTP que contém os dados retornados pelo servidor. No caso de uma requisição GET para "http://localhost:3000/usuarios", espera-se que o servidor retorne uma lista de usuários em formato JSON, e essa lista estará disponível em resposta.data. A função setUsers é então chamada para atualizar o estado users com os dados recebidos do servidor.
    }
    buscarUsuarios()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault(); // Evita que a página seja recarregada ao enviar o formulário, o que é o comportamento padrão do HTML.

    await axios.post("http://localhost:3000/usuarios", {
      nome: name,
      email: email,
      idade: age
    })
  }

  return (
    //Aqui vai o código JSX, que é a parte visual do componente, onde você pode usar HTML misturado com JavaScript.

    <div className="app">
      <h1>Cadastro de Usuários</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <input
          type="number"
          placeholder="Idade"
          value={age}
          onChange={(event) => setAge(event.target.value)}
        />

        <button type="submit">Cadastrar</button>
      </form>

      <div className="user-list">
        
        {users.map((user) => (
          <UserCard key={user._id} user={user} />
        ))}
      
      </div>-
    
    </div>
  )
}

export default App; // Exporta o componente App para que ele possa ser importado e utilizado em outros arquivos,
// como no main.jsx onde é renderizado na tela.
