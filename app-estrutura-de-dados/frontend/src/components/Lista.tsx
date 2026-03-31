// src/components/Lista.tsx
import { useEffect, useState } from "react";
import { api } from "../services/api";

export function Lista() {
  const [item, setItem] = useState("");
  const [lista, setLista] = useState<string[]>([]);
  const [ultimo, setUltimo] = useState("");
  const [index, setIndex] = useState("");

  const carregar = async () => {
    const res = await api.get("/lista");
    setLista(res.data.itens);
  };

  const adicionar = async () => {
    if (!item) return;

    await api.post("/lista", { item });
    setItem("");
    carregar();
  };

  const removerUltimo = async () => {
    await api.delete("/lista");
    carregar();
  };

  const verUltimo = async () => {
    const res = await api.get("/lista/ultimo");
    setUltimo(res.data);
  };

  const buscarPorIndex = async () => {
    try {
      const res = await api.get(`/lista/${index}`);
      alert("Item: " + res.data.item);
    } catch {
      alert("Não encontrado");
    }
  };

  const removerPorIndex = async () => {
    await api.delete(`/lista/${index}`);
    carregar();
  };

  const limpar = async () => {
    await api.delete("/lista/limpar");
    carregar();
  };

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div>
      <h2>Lista</h2>

      <input value={item} onChange={(e) => setItem(e.target.value)} />
      <button onClick={adicionar}>Adicionar</button>

      <br /><br />

      <input
        placeholder="Index"
        value={index}
        onChange={(e) => setIndex(e.target.value)}
      />

      <button onClick={buscarPorIndex}>Buscar</button>
      <button onClick={removerPorIndex}>Remover</button>

      <br /><br />

      <button onClick={removerUltimo}>Remover Último</button>
      <button onClick={verUltimo}>Ver Último</button>
      <button onClick={limpar}>Limpar</button>

      <p><strong>Último:</strong> {ultimo}</p>

      <ul>
        {lista.map((i, index) => (
          <li key={index}>{i}</li>
        ))}
      </ul>
    </div>
  );
}