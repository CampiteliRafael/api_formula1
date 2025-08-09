# F1 Minimal API 🏎️

Uma API minimalista da Fórmula 1 desenvolvida com Node.js, TypeScript e Fastify. Esta API oferece operações CRUD básicas para gerenciar informações de pilotos da F1.

## 🚀 Tecnologias

- **Node.js** - Runtime JavaScript
- **TypeScript** - Superset tipado do JavaScript
- **Fastify** - Framework web rápido e eficiente
- **CORS** - Middleware para Cross-Origin Resource Sharing

## 📦 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd f1-minimal-api
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

## 🏃‍♂️ Como executar

### Desenvolvimento
```bash
npm run dev
```

### Produção
```bash
npm run build
npm start
```

A API estará disponível em `http://localhost:3000`

## 📚 Endpoints da API

### Informações Gerais
- `GET /` - Informações da API
- `GET /health` - Health check

### Pilotos
- `GET /drivers` - Listar todos os pilotos
- `GET /drivers/:id` - Buscar piloto por ID
- `GET /drivers/search?team=<nome>` - Buscar pilotos por equipe
- `GET /drivers/champions` - Listar apenas campeões mundiais
- `GET /drivers/stats` - Estatísticas gerais
- `POST /drivers` - Criar novo piloto
- `PUT /drivers/:id` - Atualizar piloto
- `DELETE /drivers/:id` - Deletar piloto

## 📝 Exemplos de Uso

### Listar todos os pilotos
```bash
curl http://localhost:3000/drivers
```

### Buscar piloto por ID
```bash
curl http://localhost:3000/drivers/1
```

### Criar novo piloto
```bash
curl -X POST http://localhost:3000/drivers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Fernando Alonso",
    "team": "Aston Martin",
    "nationality": "Spanish",
    "age": 42,
    "championships": 2,
    "wins": 32,
    "podiums": 98
  }'
```

### Atualizar piloto
```bash
curl -X PUT http://localhost:3000/drivers/1 \
  -H "Content-Type: application/json" \
  -d '{
    "wins": 55,
    "podiums": 100
  }'
```

### Deletar piloto
```bash
curl -X DELETE http://localhost:3000/drivers/1
```

### Buscar por equipe
```bash
curl "http://localhost:3000/drivers/search?team=McLaren"
```

## 🏗️ Estrutura do Projeto

```
src/
├── data/           # Dados simulados
│   └── drivers.ts
├── routes/         # Definição das rotas
│   └── driverRoutes.ts
├── services/       # Lógica de negócio
│   └── driverService.ts
├── types/          # Definições de tipos TypeScript
│   └── driver.ts
└── server.ts       # Servidor principal
```

## 📊 Modelo de Dados

### Driver
```typescript
interface Driver {
  id: number;
  name: string;
  team: string;
  nationality: string;
  age: number;
  championships: number;
  wins: number;
  podiums: number;
}
```

## 🔧 Scripts Disponíveis

- `npm run dev` - Executa em modo desenvolvimento com hot reload
- `npm run build` - Compila o TypeScript para JavaScript
- `npm start` - Executa a versão compilada
- `npm run clean` - Remove a pasta dist

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 🏎️ Sobre a Fórmula 1

Esta API contém dados simulados de pilotos da Fórmula 1. Os dados são mantidos em memória e são resetados a cada reinicialização do servidor. Para um ambiente de produção, considere integrar com um banco de dados real.

---

Desenvolvido com ❤️ para os fãs da Fórmula 1!