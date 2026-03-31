// src/components/Pilha.tsx
import { useEffect, useState } from "react";
import { api } from "../services/api";

export function Pilha() {
  const [item, setItem] = useState("");
  const [lista, setLista] = useState<string[]>([]);
  const [topo, setTopo] = useState("");
  const [erro, setErro] = useState("");

  const carregar = async () => {
    try {
      const res = await api.get("/pilha");
      setLista(res.data.itens);
    } catch {
      setErro("Erro ao carregar pilha");
    }
  };

  const adicionar = async () => {
    if (!item) return;

    await api.post("/pilha", { item });
    setItem("");
    carregar();
  };

  const remover = async () => {
    await api.delete("/pilha");
    carregar();
  };

  const verTopo = async () => {
    try {
      const res = await api.get("/pilha/topo");
      setTopo(res.data.topo);
    } catch {
      setTopo("Pilha vazia");
    }
  };

  const limpar = async () => {
    await api.delete("/pilha/limpar");
    setTopo("");
    carregar();
  };

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div>
      <h2>Pilha (LIFO)</h2>

      <input
        value={item}
        onChange={(e) => setItem(e.target.value)}
        placeholder="Digite um item"
      />

      <button onClick={adicionar}>Adicionar</button>
      <button onClick={remover}>Remover</button>
      <button onClick={verTopo}>Topo</button>
      <button onClick={limpar}>Limpar</button>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <p><strong>Topo:</strong> {topo}</p>

      <ul>
        {lista.map((i, index) => (
          <li key={index}>{i}</li>
        ))}
      </ul>
    </div>
  );
}