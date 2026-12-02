# TESTING-STANDARD — v1.0

Complemento normativo de BACKEND-STANDARD.md.

## Testes
Jest como padrão, unitários próximos ao código; integração e E2E em test/. Testcontainers para PostgreSQL/MongoDB reais quando aplicável (replica set para testes transacionais). Fastify inject ou cliente HTTP compatível para E2E. Testar domínio, use cases, contratos de repository, migrations, autorização, isolamento tenant, concorrência, idempotência e erros. Mocks nas fronteiras, não substituir toda integração por mocks. Fixtures determinísticas, banco descartável, nunca produção. Cobertura inicial sugerida 80% de linhas e branches, ajustada por risco em ADR; caminhos críticos obrigatórios independentemente do percentual. CI bloqueia falhas. Testes de contrato e carga conforme necessidade.


## Código e convenções
ESLint com regras TypeScript type-aware, Prettier, strict, evitar any (exceções justificadas), unknown em fronteiras, tratamento explícito de erros e promises. Classes/types PascalCase, variáveis/funções camelCase, constantes globais UPPER_SNAKE_CASE quando adequado, arquivos kebab-case com sufixo. Inglês em código e contratos; documentação pode ser PT-BR. Preferir composição, funções pequenas, nomes expressivos; sem abstrações especulativas. Não usar barrel interno, imports circulares, lógica de negócio em controllers, ORM no domínio ou process.env espalhado. Conventional Commits e revisão de PR; scripts pnpm lint, format:check, typecheck, test, test:integration, test:e2e, arch:check, build. Configurar scripts efetivamente no projeto; nomes são convenção, não comandos já implementados.
