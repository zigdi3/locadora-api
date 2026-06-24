# Locadora API

API REST para gerenciamento de locação de veículos. Permite cadastrar motoristas, veículos e controlar sessões de locação.

## Pacotes utilizados

| Pacote | Versão | Finalidade |
|--------|--------|------------|
| [Express](https://expressjs.com/) | ^5.2 | Framework HTTP |
| [TypeORM](https://typeorm.io/) | ^0.3 | ORM e migrations |
| [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) | ^11.5 | Banco SQLite embutido |
| [Swagger](https://swagger.io/) (jsdoc + ui-express) | ^6.3 / ^5.0 | Documentação OpenAPI |
| [class-validator](https://github.com/typestack/class-validator) + [class-transformer](https://github.com/typestack/class-transformer) | ^0.15 / ^0.5 | Validação de entrada |
| [Jest](https://jestjs.io/) + [Supertest](https://github.com/ladjs/supertest) | ^29 / ^7 | Testes unitários e de integração |
| [TypeScript](https://www.typescriptlang.org/) | ~5.8 | Tipagem estática |

## Versão

Requer **Node.js >= 18.0.0**.

## Instalação

```bash
npm install
```

## Execução

```bash
npm start
```

A API será iniciada em `http://localhost:3000`.

## Documentação (Swagger)

Com o servidor rodando, acesse:

```
http://localhost:3000/api-docs
```

Interface interativa para explorar e testar todos os endpoints.

## Endpoints

### Drivers (Motoristas)

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/drivers` | Criar motorista |
| GET | `/drivers` | Listar todos |
| GET | `/drivers/:id` | Buscar por ID |
| PATCH | `/drivers/:id` | Atualizar |
| DELETE | `/drivers/:id` | Remover |

#### Exemplo — Criar motorista

```bash
curl -X POST http://localhost:3000/drivers \
  -H "Content-Type: application/json" \
  -d '{"name": "João Silva"}'
```

### Vehicles (Veículos)

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/vehicles` | Criar veículo |
| GET | `/vehicles` | Listar todos |
| GET | `/vehicles/:id` | Buscar por ID |
| PATCH | `/vehicles/:id` | Atualizar |
| DELETE | `/vehicles/:id` | Remover |

#### Exemplo — Criar veículo

```bash
curl -X POST http://localhost:3000/vehicles \
  -H "Content-Type: application/json" \
  -d '{"licensePlate": "FGW-2183", "color": "Yellow", "trademark": "Jac"}'
```

### Assignments (Locações)

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/assignments` | Iniciar locação |
| GET | `/assignments` | Listar todas |
| PATCH | `/assignments/:id/end-session` | Encerrar sessão |
| DELETE | `/assignments/:id` | Remover |

#### Exemplo — Iniciar locação

```bash
curl -X POST http://localhost:3000/assignments \
  -H "Content-Type: application/json" \
  -d '{
    "vehicleId": "<uuid-do-veiculo>",
    "driverId": "<uuid-do-motorista>",
    "startDate": "2025-01-15T08:00:00.000Z",
    "reason": "Entrega de mercadorias"
  }'
```

#### Exemplo — Encerrar sessão

```bash
curl -X PATCH http://localhost:3000/assignments/<uuid>/end-session \
  -H "Content-Type: application/json" \
  -d '{"endDate": "2025-01-15T18:00:00.000Z"}'
```

## Testes

```bash
# Todos os testes (unitários + integração)
npm test

# Apenas unitários
npm run test:unit

# Apenas integração
npm run test:integration
```

O banco usado nos testes é o SQLite rodando em memória.
