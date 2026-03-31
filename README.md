# 📦 App Estrutura de Dados

Projeto desenvolvido para a disciplina de **Técnicas de Programação I**, com o objetivo de aplicar conceitos de **POO** e **Estruturas de Dados** utilizando um backend em Node.js e um frontend em React.

---

## 🚀 Tecnologias utilizadas

### 🔧 Backend

* Node.js
* Express
* TypeScript
* CORS

### 💻 Frontend

* React
* Vite
* TypeScript
* Axios

---

## 📁 Estrutura do Projeto

```
app-estrutura-de-dados/
├── app/         → Backend (API REST)
├── frontend/    → Frontend (React)
```

---

## 🔗 Endpoints da API

### 📌 Pilha (LIFO)

| Método | Rota                | Descrição     |
| ------ | ------------------- | ------------- |
| POST   | `/api/pilha`        | Adiciona item |
| DELETE | `/api/pilha`        | Remove topo   |
| GET    | `/api/pilha/topo`   | Consulta topo |
| GET    | `/api/pilha`        | Lista itens   |
| DELETE | `/api/pilha/limpar` | Limpa pilha   |

---

### 📌 Fila (FIFO)

| Método | Rota               | Descrição        |
| ------ | ------------------ | ---------------- |
| POST   | `/api/fila`        | Adiciona item    |
| DELETE | `/api/fila`        | Remove da frente |
| GET    | `/api/fila`        | Lista itens      |
| DELETE | `/api/fila/limpar` | Limpa fila       |

---

### 📌 Lista

| Método | Rota                | Descrição         |
| ------ | ------------------- | ----------------- |
| POST   | `/api/lista`        | Adiciona item     |
| DELETE | `/api/lista`        | Remove último     |
| GET    | `/api/lista`        | Lista itens       |
| GET    | `/api/lista/ultimo` | Consulta último   |
| GET    | `/api/lista/:index` | Busca por índice  |
| DELETE | `/api/lista/:index` | Remove por índice |
| DELETE | `/api/lista/limpar` | Limpa lista       |

---

## ▶️ Como executar o projeto

### 🔧 Backend

```bash
cd app
npm install
npm run dev
```

Servidor disponível em:

```
http://localhost:3000
```

---

### 💻 Frontend

```bash
cd frontend
npm install
npm run dev
```

Aplicação disponível em:

```
http://localhost:5173
```

---

## ⚠️ Observações

* Certifique-se de que o backend está rodando antes de iniciar o frontend
* O backend utiliza CORS para permitir requisições do frontend
* As respostas da API seguem o padrão:

```json
{
  "estrutura": {...},
  "tamanho": number,
  "itens": []
}
```

---

## 🧠 Conceitos aplicados

* Programação Orientada a Objetos (POO)
* Estruturas de Dados:

  * Pilha (LIFO)
  * Fila (FIFO)
  * Lista
* Integração Frontend + Backend
* Consumo de API com Axios

---

## 🎯 Funcionalidades

✔️ Inserção de dados
✔️ Remoção de elementos
✔️ Consulta de topo/frente/último
✔️ Busca por índice
✔️ Limpeza das estruturas
✔️ Interface interativa em React

---

## 👨‍💻 Autor

Projeto desenvolvido por **Jocelio Gomes da Silva**

---

## 📌 Observação final

Este projeto tem fins educacionais e foi desenvolvido como atividade acadêmica para reforçar conceitos fundamentais de programação e estrutura de dados.
