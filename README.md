# Formula 1 Drivers API

API REST para consultar e manter dados demonstrativos de pilotos de Fórmula 1. O projeto oferece operações CRUD, filtros por equipe e consultas de estatísticas.

## Tecnologias

Node.js, TypeScript, Fastify e CORS.

## Executar localmente

Requisitos: Node.js e npm.

```bash
git clone https://github.com/CampiteliRafael/api_formula1.git
cd api_formula1
npm install
cp .env.example .env
npm run dev
```

A API fica disponível em `http://localhost:3000`. Para compilar e iniciar a versão de produção:

```bash
npm run build
npm start
```

## Endpoints

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Informações da API |
| GET | `/health` | Verificação de disponibilidade |
| GET | `/drivers` | Lista pilotos |
| GET | `/drivers/:id` | Consulta piloto por identificador |
| GET | `/drivers/search?team=<nome>` | Filtra pilotos por equipe |
| GET | `/drivers/champions` | Lista campeões mundiais |
| GET | `/drivers/stats` | Consulta estatísticas |
| POST | `/drivers` | Cadastra piloto |
| PUT | `/drivers/:id` | Atualiza piloto |
| DELETE | `/drivers/:id` | Remove piloto |

## Modelo de dados

Um piloto inclui identificador, nome, equipe, nacionalidade, idade, títulos, vitórias e pódios.

Os dados são mantidos em memória e reiniciados quando o servidor reinicia. O projeto é demonstrativo e não utiliza banco persistente.
