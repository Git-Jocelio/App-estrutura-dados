// src/components/Fila.tsx
import { useEffect, useState } from "react";
import { api } from "../services/api";

export function Fila() {
  const [item, setItem] = useState("");
  const [lista, setLista] = useState<string[]>([]);
  const [frente, setFrente] = useState("");

  const carregar = async () => {
    const res = await api.get("/fila");
    setLista(res.data.itens);
  };

  const adicionar = async () => {
    if (!item) return;

    await api.post("/fila", { item });
    setItem("");
    carregar();
  };

  const remover = async () => {
    await api.delete("/fila");
    carregar();
  };

const verFrente = async () => {
  const res = await api.get("/fila");

  const itens = res.data.itens;

  if (itens.length === 0) {
    setFrente("Fila vazia");
  } else {
    setFrente(itens[0]); // 👈 primeiro elemento
  }
};

  const limpar = async () => {
    await api.delete("/fila/limpar");
    setFrente("");
    carregar();
  };

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div>
      <h2>Fila (FIFO)</h2>

      <input value={item} onChange={(e) => setItem(e.target.value)} />

      <button onClick={adicionar}>Adicionar</button>
      <button onClick={remover}>Remover</button>
      <button onClick={verFrente}>Frente</button>
      <button onClick={limpar}>Limpar</button>

      <p><strong>Frente:</strong> {frente}</p>

      <ul>
        {lista.map((i, index) => (
          <li key={index}>{i}</li>
        ))}
      </ul>
    </div>
  );
}