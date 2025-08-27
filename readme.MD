# Cadastro de Agricultores

Uma aplicação full-stack básica para o cadastro e gerenciamento de agricultores, desenvolvida como um desafio técnico. O projeto inclui uma API RESTful com regras de negócio e uma interface de usuário para interação.

---

## 💻 Tecnologias Utilizadas

* **Backend:** NestJS, MongoDB, Mongoose, TypeScript
* **Frontend:** Next.js, React, TailwindCSS
* **Ambiente:** Docker

---

## 🚀 Como Rodar

1.  **Banco de Dados:** `docker-compose up -d`
2.  **Backend:** `cd backend && npm install && npm run start:dev`
3.  **Frontend:** `cd frontend && npm install && npm run dev`

---

## 📄 Endpoints da API

| Método | Endpoint                 | Descrição                                         |
| :----- | :----------------------- | :------------------------------------------------ |
| `POST` | `/agricultores`          | Cria um novo agricultor.                          |
| `GET`  | `/agricultores`          | Lista todos os agricultores. Suporta filtros.     |
| `GET`  | `/agricultores/{id}`     | Busca um agricultor específico pelo ID.           |
| `PUT`  | `/agricultores/{id}`     | Atualiza os dados de um agricultor.               |
| `DELETE`| `/agricultores/{id}`     | Exclui um agricultor (requer que ele esteja inativo).|