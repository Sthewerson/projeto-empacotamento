# 📦 Embalagem API

<p align="center">
  <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" />
</p>

<p align="center">
  <b>API inteligente para automatizar o processo de embalagem de pedidos</b><br/>
  Receba uma lista de pedidos com produtos + dimensões e obtenha a caixa ideal para cada um 📦
</p>

<p align="center">
  <img src="https://img.shields.io/badge/node-20.x-green" />
  <img src="https://img.shields.io/badge/typescript-5.x-blue" />
  <img src="https://img.shields.io/badge/nestjs-11-red" />
  <img src="https://img.shields.io/badge/swagger-docs-brightgreen" />
  <img src="https://img.shields.io/badge/docker-ready-2496ED" />
</p>

---

## 🚀 Tecnologias

- **Node.js + NestJS** → framework rápido e escalável
- **TypeScript** → tipagem estática e segurança no desenvolvimento
- **Swagger** → documentação interativa (http://localhost:3000/docs)
- **Docker** → fácil deploy e execução isolada
- **JWT** → autenticação (opcional, permissiva)

---

## 📂 Estrutura do projeto

src/
├─ app.module.ts
├─ main.ts
├─ common/
│ └─ boxes.ts # Caixas disponíveis
├─ auth/
│ └─ jwt.guard.ts # Guard de autenticação
└─ packing/
├─ packing.controller.ts # Rotas principais
├─ packing.service.ts # Lógica de empacotamento
└─ dto/ # DTOs de validação

---

## ⚙️ Como rodar

### Instalação

```bash
npm install

Ambiente de desenvolvimento (hot reload)
npm run start:dev

Produção local (compilado JS)
npm run build
npm run start:prod

Docker
docker compose up -d --build

API → http://localhost:3000
Swagger → http://localhost:3000/docs

## 📑 Endpoint

🔹 POST /api/v1/packing/calculate-br

Request:

{
  "pedidos": [
    {
      "pedido_id": 1,
      "produtos": [
        { "produto_id": "PS5", "dimensoes": { "altura": 40, "largura": 10, "comprimento": 25 } },
        { "produto_id": "Volante", "dimensoes": { "altura": 40, "largura": 30, "comprimento": 30 } }
      ]
    }
  ]
}

Response:

{
  "pedidos": [
    {
      "pedido_id": 1,
      "caixas": [
        { "caixa_id": "Caixa 2", "produtos": ["PS5", "Volante"] }
      ]
    }
  ]
}
```
