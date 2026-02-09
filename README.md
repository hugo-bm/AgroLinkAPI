# AgroLink API

API REST para catálogo de fornecedores agrícolas, desenvolvida como **desafio técnico**, com foco em **boas práticas de backend**, **clean code**, **segurança**, **observabilidade** e **prontidão para produção**.

---

## 📌 Visão Geral

A AgroLink API permite:

- Cadastro e gerenciamento de fornecedores agrícolas
- Consulta e busca textual de fornecedores
- Autenticação segura via JWT (access + refresh token)
- Monitoramento de saúde e métricas da aplicação
- Execução em ambiente containerizado (Docker)

---

## 🧠 Stack Tecnológica

- **Node.js**
- **TypeScript**
- **Express 4**
- **MongoDB (Mongoose)**
- **Zod (validação de dados)**
- **JWT (jsonwebtoken)**
- **Swagger / OpenAPI**
- **Prometheus**
- **Grafana**
- **Docker / Docker Compose**
- **Jest + Supertest**

---

## 📂 Estrutura do Projeto
```bash
src/
├── @types/
    └── express/
├── controllers/
├── services/
├── routes/
├── middlewares/
├── models/
├── schemas/
├── config/
├── shared/
├── test/
├── app.ts
└── server.ts
```

### Organização baseada em Clean Code

- **Controllers** → camada HTTP
- **Services** → regras de negócio
- **Models** → persistência
- **Schemas** → validação
- **Middlewares** → autenticação, erros, métricas
- **Config** → infraestrutura e bootstrap

---

## 🔐 Autenticação

- JWT com **access token** e **refresh token**
- Renovação de token sem novo login
- Princípio do **menor privilégio**
- Configuração totalmente via variáveis de ambiente

---

## 📑 Documentação da API (Swagger)

Após iniciar a aplicação:
[Swagger Docs - AgroLink API](http://localhost:3000/docs)

A documentação inclui:
- Endpoints
- Schemas
- Exemplos
- Autenticação
- Respostas de erro

---

## ❤️ Health Check

``GET /api/v1/health``

Utilizado para:
- Monitoramento
- Liveness / Readiness probes
- Verificação de disponibilidade

---

## 📊 Métricas (Prometheus)

``GET /api/v1/metrics``

Métricas expostas:
- Latência média
- Taxa de erro por operação
- Requisições por segundo
- Uso de memória e CPU

---

## 🐳 Execução com Docker (Recomendado)

### 🔧 Pré-requisitos

- Docker
- Docker Compose

### ▶️ Subir todo o ambiente

```bash
docker-compose up --build
```

Serviços iniciados:

- API
- MongoDB
- Prometheus
- Grafana

### 🌐 Serviços Disponíveis

| Serviço    | URL                                                                          |
| ---------- | ---------------------------------------------------------------------------- |
| API        | [http://localhost:3000](http://localhost:3000)                               |
| Swagger    | [http://localhost:3000/docs](http://localhost:3000/docs)             |
| Health     | [http://localhost:3000/api/v1/health](http://localhost:3000/api/v1/health)   |
| Metrics    | [http://localhost:3000/api/v1/metrics](http://localhost:3000/api/v1/metrics) |
| Prometheus | [http://localhost:9090](http://localhost:9090)                               |
| Grafana    | [http://localhost:3001](http://localhost:3001)                               |

### Grafana

Credências padrão:

```make
Usuário: admin
Senha: admin
```
Datasource e dashboards são configurados automaticamente.

---

## ⚙️ Variáveis de Ambiente

Toda a aplicação é configurada via variáveis de ambiente.

Exemplo (.env.example):

```bash
PORT=3000
MONGO_URI=mongodb://mongo:27017/agrolink

JWT_SECRET=super-secret
JWT_EXPIRES_IN=1h
JWT_REFRESH_EXPIRES_IN=7d

SALT_ROUNDS=10
```

Ambientes suportados:

.env

.env.dev

.env.prod

As configurações são carregadas uma única vez no startup, utilizando padrão Singleton.

Ambientes suportados:

.env

.env.dev

.env.prod

As configurações são carregadas uma única vez no startup, utilizando padrão Singleton.

---

## 🧪 Testes

**Executar testes localmente:**

```bash
npm install
npm test
```
**Cobertura de testes**

- Rota de health
- Rota de métricas
- Atualização de fornecedor (autenticado)
- Validação de status codes
- Fluxos principais da aplicação

Ferramentas utilizadas:

- Jest
- Supertest

---

🧱 Tratamento de Erros

- Classe centralizada AppError
- Mensagens claras para erros do usuário (4xx)
- Erros internos (5xx) logados e não expostos
- Status HTTP apropriados para cada cenário

---

## 📝 Logs

Todas as operações geram logs classificados como:

- info
- warn
- error

---
## 🌱 Seed de Dados (Opcional)

Existe suporte para carga de dados de exemplo via MongoDB dump:

```bash
mongorestore --db agrolink ./mongo-dump
```

As senhas deste dump:

| Nome                              | Senha      |
| --------------------------------- | ---------- |
| Agro Forte LTDA                   | Agro1234   |
| cenouras e fertilizantes LTDA     | 1234Agro   |
| Berry Bee LTDA                    | Agro1234   |


---

## 🔀 Fluxo de Git

### Branches

- main → produção
- develop → integração

### Commits

- Padrão Conventional Commits
- Commits atômicos
- Mensagens claras e objetivas

Exemplos:

```scss
feat(auth): implementa login e refresh token
fix(metrics): corrige exposição das métricas Prometheus
```

### Pull Requests

- Título descritivo
- Escopo bem definido

---

## 🏁 Considerações Finais

Este projeto foi desenvolvido com foco em qualidade de código, clareza arquitetural e boas práticas reais de mercado, mantendo o escopo adequado para um desafio técnico, mas preparado para evolução futura.
