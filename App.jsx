import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {

  const [lista, setLista] = useState([]);
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");

  useEffect(() => {
    axios.get("http://localhost:3001/constelacoes")
      .then(res => setLista(res.data));
  }, []);

  function adicionar() {
    axios.post("http://localhost:3001/constelacoes", {
      nome,
      descricao
    }).then(() => {
      setNome("");
      setDescricao("");

      axios.get("http://localhost:3001/constelacoes")
        .then(res => setLista(res.data));
    });
  }

  function deletar(id) {
    axios.delete("http://localhost:3001/constelacoes/" + id)
      .then(() => {
        axios.get("http://localhost:3001/constelacoes")
          .then(res => setLista(res.data));
      });
  }

  return (
    <div style={{ padding: 20 }}>

      <h1>Catálogo de Constelações</h1>
      <p>Desenvolvido por André Luis</p>

      <input
        placeholder="nome"
        value={nome}
        onChange={e => setNome(e.target.value)}
      />

      <br />

      <input
        placeholder="descricao"
        value={descricao}
        onChange={e => setDescricao(e.target.value)}
      />

      <br />

      <button onClick={adicionar}>
        cadastrar
      </button>

      <hr />

      {lista.map(item => (
        <div key={item.id}>
          <h3>{item.nome}</h3>
          <p>{item.descricao}</p>

          <button onClick={() => deletar(item.id)}>
            excluir
          </button>

          <hr />
        </div>
      ))}

    </div>
  );
}