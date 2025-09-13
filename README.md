# FIAP Chat

Este projeto foi desenvolvido durante a **pós-graduação da FIAP** com o objetivo de **aprimorar os conceitos de BFF (Backend for Frontend), SSR (Server-Side Rendering), CSR (Client-Side Rendering) e comunicação em tempo real via Socket.io** utilizando **Next.js**.

---

## 🔗 Dependência de Backend

O frontend deste repositório depende de um backend disponibilizado pela FIAP, que pode ser encontrado no link abaixo:

➡️ [chatapi - Backend FIAP](https://github.com/GabouKing/chatapi)

Certifique-se de clonar e rodar o backend antes de iniciar este projeto.

---

## 🚀 Tecnologias Utilizadas

- **Next.js 15** (com suporte a Turbopack)
- **React 19**
- **Socket.IO Client** para comunicação em tempo real
- **TailwindCSS 4** para estilização
- **Lucide React** para ícones
- **React Toastify** para notificações
- **TypeScript** para tipagem estática

---

## 📦 Scripts Disponíveis

No diretório do projeto, você pode executar:

- `npm run dev` → Roda o projeto em modo de desenvolvimento com Turbopack
- `npm run build` → Cria a build de produção com Turbopack
- `npm run start` → Inicia o servidor em modo de produção
- `npm run lint` → Executa o ESLint para análise de código

---

## ⚙️ Pré-requisitos

- **Node.js 20+**
- **NPM ou Yarn**
- Backend rodando localmente ([chatapi](https://github.com/GabouKing/chatapi))

---

## ▶️ Como rodar o projeto

1. Clone este repositório e o backend:

   ```bash
   git clone https://github.com/GabouKing/chatapi
   git clone https://github.com/JoaoGSSantana/fiap-chat
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o backend (siga as instruções do [chatapi](https://github.com/GabouKing/chatapi)).

4. Rode o frontend:

   ```bash
   npm run dev
   ```

5. Acesse no navegador:

   ```
   http://localhost:3000
   ```

---

## 🎯 Objetivo

Este projeto tem como finalidade **prática acadêmica** para compreender melhor:

- Diferença entre SSR e CSR no Next.js
- Implementação de um **BFF** no frontend
- Comunicação em tempo real via **WebSockets (Socket.IO)**
- Integração entre frontend e backend em um ambiente moderno

---

## 📚 Autor

Projeto desenvolvido durante a **pós-graduação FIAP** como parte de práticas de aprendizado.
