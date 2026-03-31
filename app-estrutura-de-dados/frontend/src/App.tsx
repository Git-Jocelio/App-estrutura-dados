// src/App.tsx
import { Pilha } from "./components/Pilha.tsx";
import { Fila } from "./components/fila.tsx";
import { Lista } from "./components/Lista.tsx";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Estruturas de Dados</h1>

      <Pilha />
      <hr />
      <Fila />
      <hr />
      <Lista />
    </div>
  );
}

export default App;