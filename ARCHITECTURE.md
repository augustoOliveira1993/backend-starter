# ARCHITECTURE — v1.0

Complemento normativo de BACKEND-STANDARD.md.

## Arquitetura
MUST: monólito modular, Clean Architecture pragmática, SOLID, DDD completo como disciplina de modelagem (bounded contexts, linguagem ubíqua, entidades, aggregates, value objects, serviços e eventos de domínio quando semanticamente necessários). Contratos de repositories separados das implementações; DI pelo NestJS na composição, domínio independente do framework. Services simples para CRUD, use cases para operações complexas. Comunicação entre módulos por contratos públicos e eventos; não importar internals nem acessar repositories de outro módulo diretamente. CQRS, event-driven e event sourcing MAY mediante justificativa. Microsserviços somente por necessidade comprovada e ADR. Dependências: presentation → application → domain; infrastructure → contratos internos; composição conecta implementações. Evitar dependências circulares.


## Organização
Feature First; quatro camadas; criar somente diretórios necessários. Módulos plurais em inglês, kebab-case; arquivos kebab-case com sufixo de responsabilidade. Aliases absolutos entre módulos e imports relativos locais; configurar resolução também no build/runtime/testes. Barrel files apenas nas interfaces públicas. Criação manual de módulos. Repositório único ou monorepo conforme projeto. ESLint e dependency-cruiser devem fiscalizar limites em CI. DTO HTTP em presentation; contratos internos em application; mappers por camada. shared para contratos/componentes compartilhados independentes; common para recursos transversais NestJS. Config centralizada, tipada, validada.

```text
src/
  main.ts
  app.module.ts
  config/
  common/
  shared/
  modules/
    users/
      domain/
        entities/user.entity.ts
        value-objects/email.value-object.ts
        repositories/user.repository.ts
      application/
        contracts/create-user.input.ts
        use-cases/create-user.use-case.ts
      infrastructure/
        persistence/repositories/prisma-user.repository.ts
        persistence/mappers/user-persistence.mapper.ts
      presentation/http/
        controllers/users.controller.ts
        dto/create-user.dto.ts
        dto/user-response.dto.ts
        mappers/user-http.mapper.ts
      users.module.ts
      index.ts
  health/
test/                    # integração e E2E
prisma/                  # quando SQL
  schema.prisma
  migrations/
docs/adr/
specs/
.specify/
AGENTS.md
README.md
.env.example
```
Unitários junto ao código. Exemplo de nome: create-user.use-case.spec.ts. Estrutura ilustrativa, sem pastas vazias obrigatórias.


## Código e convenções
ESLint com regras TypeScript type-aware, Prettier, strict, evitar any (exceções justificadas), unknown em fronteiras, tratamento explícito de erros e promises. Classes/types PascalCase, variáveis/funções camelCase, constantes globais UPPER_SNAKE_CASE quando adequado, arquivos kebab-case com sufixo. Inglês em código e contratos; documentação pode ser PT-BR. Preferir composição, funções pequenas, nomes expressivos; sem abstrações especulativas. Não usar barrel interno, imports circulares, lógica de negócio em controllers, ORM no domínio ou process.env espalhado. Conventional Commits e revisão de PR; scripts pnpm lint, format:check, typecheck, test, test:integration, test:e2e, arch:check, build. Configurar scripts efetivamente no projeto; nomes são convenção, não comandos já implementados.
