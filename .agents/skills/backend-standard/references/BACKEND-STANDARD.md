# Backend Architecture Standard — v1.0

Padrão normativo para novas APIs REST. MUST = obrigatório quando aplicável; SHOULD = preferencial, desvios documentados em ADR; MAY = opcional; MUST NOT = proibido. Decisões das etapas 1–5 preservadas; pendências e etapas 6–17 definidas por recomendação autorizada. Não é uma implementação executada.

## 1. Stack
MUST: TypeScript strict, Node.js LTS, NestJS com Fastify, pnpm. Fixar versões do runtime e gerenciador, versionar lockfile, instalar com `pnpm install --frozen-lockfile` em CI. Validar compatibilidade de plugins Fastify; não assumir compatibilidade Express.

## 2. Arquitetura
MUST: monólito modular, Clean Architecture pragmática, SOLID, DDD completo como disciplina de modelagem (bounded contexts, linguagem ubíqua, entidades, aggregates, value objects, serviços e eventos de domínio quando semanticamente necessários). Contratos de repositories separados das implementações; DI pelo NestJS na composição, domínio independente do framework. Services simples para CRUD, use cases para operações complexas. Comunicação entre módulos por contratos públicos e eventos; não importar internals nem acessar repositories de outro módulo diretamente. CQRS, event-driven e event sourcing MAY mediante justificativa. Microsserviços somente por necessidade comprovada e ADR. Dependências: presentation → application → domain; infrastructure → contratos internos; composição conecta implementações. Evitar dependências circulares.

## 3. Organização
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

## 4. Persistência
PostgreSQL + Prisma como padrão relacional; MongoDB + Mongoose como documental. Múltiplos bancos somente mediante necessidade comprovada. Cache conforme projeto. UUID v7 no SQL (geração compatível com versão do banco/biblioteca), ObjectId nativo no MongoDB; IDs públicos strings. Tabelas e collections plurais em inglês snake_case; campos SQL snake_case, MongoDB e TS camelCase; Prisma @map/@@map. createdAt/updatedAt obrigatórios quando aplicáveis. Instantes UTC; datas civis sem conversão indevida. Dinheiro Decimal ou inteiros em unidades mínimas; não usar float para cálculos monetários exatos. Soft delete obrigatório quando recuperação/histórico necessários, com filtros e unicidade planejados; não substitui auditoria.

Transações obrigatórias para atomicidade; Unit of Work para operações complexas, propagando contexto transacional aos repositories. MongoDB transacional requer replica set ou cluster compatível. Não presumir atomicidade entre bancos; avaliar saga/outbox. Foreign keys e constraints SQL, regras explícitas MongoDB. Unicidade no banco e tratamento de conflito na aplicação. Optimistic locking preferencial quando necessário, pessimistic em casos específicos. SQL nativo/pipelines permitidos na infraestrutura, parametrizados e justificados. Índices conforme consultas, EXPLAIN/explain; evitar N+1 com projeções, joins, agregações ou lote. Cursor para grandes volumes, offset para simples. Pool reutilizado por processo, configurável e monitorado; dimensionar considerando réplicas. Alta disponibilidade conforme requisitos.

Prisma Migrate obrigatório: migrations versionadas e revisadas; `pnpm exec prisma migrate dev` em desenvolvimento, `pnpm exec prisma migrate deploy` em etapa controlada de CI/CD. MongoDB: scripts versionados, idempotentes, rastreáveis. Proibido db push/sincronização automática de schema em produção. Mudanças destrutivas exigem plano de recuperação; preferir expand/contract. Seeds versionados/idempotentes, separar produção/testes. Backups automáticos e testes de restauração em produção. Auditoria de operações críticas. Segredos fora do código; privilégio mínimo e credencial separada de migration. Rede privada e TLS remoto em produção. Multi-tenancy opcional com isolamento explícito; retenção/exclusão conforme domínio e legislação.

## 5. REST
Prefixo /api, versão na URL (/api/v1/users); nova versão principal somente para mudanças incompatíveis. Recursos substantivos plurais em inglês kebab-case. :id para recurso principal, nomes específicos para relacionados. Aninhamento apenas para relação real, sem excesso. GET consulta sem efeitos de negócio, POST cria/ação, PUT substitui completamente, PATCH altera parcialmente, DELETE exclui. Ações explícitas permitidas quando CRUD inadequado (POST /orders/:id/cancel). 201 com representação e Location quando aplicável; atualização 200 com recurso; exclusão concluída 204 sem corpo; assíncrono 202 com ID e URL de acompanhamento. Lotes com limites, autorização por item e atomicidade documentada.

Paginação obrigatória em coleções potencialmente grandes; offset page (inicia em 1) e limit para tabelas; cursor opaco e limit para grandes volumes. Default 20, máximo 100 configurável. Ordenação `sort=-createdAt,name` com allowlist e desempate por ID; cursor vinculado a filtros/ordem, validado. Filtros explícitos tipados e operadores documentados; rejeitar parâmetros desconhecidos. search com comportamento documentado; total em offset quando necessário, opcional em cursor. fields/include opcionais com allowlist, profundidade e custo limitados; nunca expor campos privados.

Idempotency-Key obrigatório para operações críticas: escopo por consumidor/operação, fingerprint do payload, registro atômico, replay de resultado e TTL definido; conflito para reutilização com payload distinto. ETag/If-Match quando risco de concorrência (412 para precondição falha). Cache-Control conforme recurso; evitar cache compartilhado de dados privados. Descontinuação documentada com Deprecation/Sunset quando aplicáveis. JSON padrão; formatos especiais conforme necessidade. RFC 3339 UTC para instantes, YYYY-MM-DD para datas civis. IDs strings. /health/live e /health/ready separados, detalhes protegidos. Upload multipart ou URL assinada; exportação síncrona pequena, assíncrona grande. Webhooks opcionais, assinatura, idempotência e anti-replay. Status HTTP semântico e documentado.

## 6. DTOs e validação
Zod 4, schema-first, inferência de tipos; pipe global compatível com NestJS e integração OpenAPI validada na versão escolhida. Mesma biblioteca para configuração, falhar no startup se inválida. Uma biblioteca principal; exceções em ADR. DTOs entrada/saída e por operação separados; inputs/outputs internos independentes de HTTP. Compartilhar contratos públicos opcionalmente via pacote ou geração OpenAPI. Mapeamento explícito; composição de schemas sem acoplamento indevido.

Validar body, query, params e headers contratuais; rejeitar campos desconhecidos no payload/query (não rejeitar headers HTTP comuns). Conversão explícita, defaults no schema e documentação; distinguir ausência/null/vazio. PATCH somente campos graváveis, rejeitar vazio; limites de strings/arrays/profundidade. Normalização por campo, nunca alterar senha silenciosamente. Regras de negócio no domínio/application; validação assíncrona na application via contratos. Value Objects para invariantes relevantes. Validar UUID v7/ObjectId conforme recurso. Allowlist de campos graváveis; uploads com tamanho, tipo real, assinatura e análise conforme risco. Saída via mapper explícito; validação runtime em testes/dev e produção conforme criticidade. Erros de validação com código estável, campo, mensagem segura, quantidade limitada; códigos em inglês, mensagens localizáveis. Testar entradas inválidas, limites, extras e casos críticos.

## 7. Respostas e erros
JSON de sucesso: `{ "data": ... }`; listas `{ "data": [], "meta": { ... } }`. Offset meta: page, limit, total e totalPages quando total disponível; cursor: limit, nextCursor, hasMore. Sem envelope para 204, arquivos, streams e protocolos especiais. RFC 9457 Problem Details (`application/problem+json`) para erros, com type URI estável, title, status, detail seguro, instance quando útil, code e traceId; errors[] para validação. Não retornar stack, SQL, segredos ou detalhes internos. Global Exception Filter mapeia erros de domínio/aplicação/infraestrutura para HTTP; domínio não importa HttpException. 400 entrada estrutural inválida; 422 regra semântica inválida; 401 autenticação; 403 autorização; 404 inexistência; 409 conflito/unicidade; 412 precondição; 413 tamanho; 415 mídia; 429 limite; 500 inesperado; 503 indisponibilidade. Logar erro interno uma vez, correlacionado. Respeitar WWW-Authenticate, Retry-After e Allow quando aplicáveis.

```json
{"type":"https://api.example.com/problems/validation","title":"Invalid request","status":400,"code":"VALIDATION_ERROR","traceId":"req-123","errors":[{"field":"email","code":"INVALID_EMAIL","message":"E-mail inválido"}]}
```

## 8. Autenticação e autorização
Preferir provedor OIDC/OAuth 2.0 existente; Authorization Code + PKCE para clientes interativos, Client Credentials para serviços autorizados. JWT access token curto, validar assinatura, algoritmo permitido, issuer, audience, exp/nbf; rotação de chaves via JWKS. Não usar ID token como access token. Se autenticação própria necessária: Argon2id com parâmetros aferidos, refresh token rotativo armazenado como hash, detecção de reutilização/revogação, expiração e MFA conforme risco. Cookies Secure/HttpOnly/SameSite quando usados, proteção CSRF; evitar persistência insegura de tokens. Guards globais deny-by-default, rotas públicas explícitas; RBAC para permissões gerais e políticas por recurso/tenant para impedir BOLA. Verificar autorização em cada operação e objeto, não confiar em role/tenant fornecido pelo cliente. Auditoria de eventos de segurança, rate limit de login e recuperação, mensagens que evitem enumeração.

## 9. Segurança
OWASP API Security Top 10 e threat modeling conforme risco. HTTPS, CORS allowlist explícita, headers de segurança via plugin Fastify compatível, limites de payload e timeout, rate limiting por identidade/IP conforme contexto. Configurar trust proxy somente para proxies confiáveis. Prevenir SQL/NoSQL injection com parâmetros e allowlists; SSRF com destinos permitidos e controles de rede; uploads isolados, sem execução, URLs assinadas curtas. Segredos em secret manager/env, nunca Git/logs. Dependências verificadas, secret scanning, SAST e scan de imagens em CI. Dados mínimos, mascaramento, LGPD e retenção. Swagger e métricas protegidos em produção. Não desativar TLS verification. HSTS no HTTPS após validar cobertura do domínio.

## 10. Cache e desempenho
Cache opcional conforme projeto; Redis + ioredis é preferência quando distribuído, não requisito. Cache-aside, TTL com jitter, invalidação após commit, chaves com tenant/escopo e versão, prevenção de stampede. Não cachear dados sensíveis sem política explícita. API stateless para escala horizontal; evitar sessões locais, CPU intensiva no event loop e consultas ilimitadas. Timeouts e limites de concorrência; retries limitados com backoff/jitter apenas para operações seguras/idempotentes. Medir p95/p99, throughput, erros, CPU/memória e banco antes de otimizar. Teste de carga com k6 quando necessário.

## 11. Filas e eventos
Não instalar broker sem requisito. BullMQ + Redis preferencial para jobs; RabbitMQ para roteamento de mensagens; Kafka para streams duráveis e replay quando justificado. Workers separados da API quando necessário. Contratos de eventos versionados, ID, tipo, timestamp e correlation ID; consumidores idempotentes, retries limitados, DLQ, monitoramento e política de reprocessamento. Outbox transacional quando consistência entre commit e publicação for necessária; não prometer exactly-once de ponta a ponta. Eventos internos não substituem transações.

## 12. Logs, auditoria e observabilidade
Pino estruturado JSON; níveis debug/info/warn/error, requestId/traceId, contexto do módulo e duração. Redaction de tokens, senhas, cookies e PII; não logar body integral por padrão. Auditoria separada para ações críticas: ator, ação, alvo, resultado, instante, tenant e correlation ID; acesso restrito e retenção. OpenTelemetry para traces/métricas conforme ambiente; Prometheus/Grafana como opção. Monitorar latência, tráfego, erros, saturação, pool e filas; alertas acionáveis e SLOs por projeto. Liveness não depende de serviços externos; readiness verifica dependências essenciais com timeout. Graceful shutdown e flush de telemetria.

## 13. Testes
Jest como padrão, unitários próximos ao código; integração e E2E em test/. Testcontainers para PostgreSQL/MongoDB reais quando aplicável (replica set para testes transacionais). Fastify inject ou cliente HTTP compatível para E2E. Testar domínio, use cases, contratos de repository, migrations, autorização, isolamento tenant, concorrência, idempotência e erros. Mocks nas fronteiras, não substituir toda integração por mocks. Fixtures determinísticas, banco descartável, nunca produção. Cobertura inicial sugerida 80% de linhas e branches, ajustada por risco em ADR; caminhos críticos obrigatórios independentemente do percentual. CI bloqueia falhas. Testes de contrato e carga conforme necessidade.

## 14. OpenAPI
OpenAPI 3.x na versão suportada pelo tooling; Swagger UI via integração NestJS/Fastify/Zod compatível. Documentar operationId estável, tags, autenticação, DTOs, exemplos, filtros, paginação, status, Problem Details e headers. Gerar spec versionada como artefato CI; detectar breaking changes. Proteger/desabilitar UI pública em produção conforme projeto. Contrato e implementação devem permanecer sincronizados; validar geração dos schemas Zod e limitações de transformações. Clientes tipados gerados opcionalmente.

## 15. Infraestrutura e CI/CD
Docker multi-stage, imagem Node LTS fixada, usuário não root, dependências de produção, .dockerignore, sem segredos em layers. Compose para dev e deploy simples quando adequado. Nginx ou load balancer gerenciado com TLS, timeouts, limites e headers corretos. API stateless, graceful shutdown, health checks, rede privada para banco. GitHub Actions como referência: instalação congelada → lint/format check → typecheck → dependency-cruiser → unit/integration/E2E → build → scans → imagem → deploy homologação → smoke → aprovação produção → migration controlada → rollout → smoke/monitoramento. Rollback de aplicação e estratégia compatível de banco; não reverter dados cegamente. Kubernetes somente se necessidade operacional comprovada. PM2 opcional em VPS sem containers, não obrigatório dentro de Docker.

## 16. Código e convenções
ESLint com regras TypeScript type-aware, Prettier, strict, evitar any (exceções justificadas), unknown em fronteiras, tratamento explícito de erros e promises. Classes/types PascalCase, variáveis/funções camelCase, constantes globais UPPER_SNAKE_CASE quando adequado, arquivos kebab-case com sufixo. Inglês em código e contratos; documentação pode ser PT-BR. Preferir composição, funções pequenas, nomes expressivos; sem abstrações especulativas. Não usar barrel interno, imports circulares, lógica de negócio em controllers, ORM no domínio ou process.env espalhado. Conventional Commits e revisão de PR; scripts pnpm lint, format:check, typecheck, test, test:integration, test:e2e, arch:check, build. Configurar scripts efetivamente no projeto; nomes são convenção, não comandos já implementados.

## 17. SDD, Spec Kit e IA
Manter constitution em .specify/memory/constitution.md, specs por feature, ADRs em docs/adr e AGENTS.md na raiz. Fluxo: especificar requisitos e critérios de aceite → esclarecer ambiguidades → planejar arquitetura/contratos/migrations/segurança → decompor tarefas → analisar consistência → implementar incrementalmente → validar testes e documentação. Usar comandos/skills da versão instalada do Spec Kit. Agentes devem ler padrão e constitution antes de alterar código, preservar limites, não introduzir dependências ou decisões arquiteturais sem justificativa, não executar migrations destrutivas nem acessar produção sem autorização. Não declarar testes executados sem evidência. Atualizar docs e ADRs com mudanças reais.

## Checklist de aceite da base
- [ ] Runtime e pnpm fixados; lockfile versionado; build reproduzível.
- [ ] NestJS/Fastify, configuração Zod, shutdown e health checks.
- [ ] Módulo de referência com quatro camadas e contratos DI.
- [ ] ESLint/Prettier/dependency-cruiser e testes em CI.
- [ ] Banco escolhido, migrations e testes de persistência.
- [ ] Versionamento, DTOs, paginação, envelope e Problem Details.
- [ ] Autenticação/autorização conforme requisitos, deny-by-default.
- [ ] Logs redigidos, request ID, limites HTTP e proteção de segredos.
- [ ] OpenAPI validado e documentação de setup/deploy.
- [ ] Docker/CI, backups e recuperação conforme ambiente.
- [ ] Spec Kit, constitution, AGENTS e ADRs.
- [ ] Serviços opcionais só quando justificados.

## Referências técnicas
- https://docs.nestjs.com/
- https://fastify.dev/docs/latest/
- https://zod.dev/
- https://www.prisma.io/docs/
- https://mongoosejs.com/docs/
- https://www.rfc-editor.org/rfc/rfc9110
- https://www.rfc-editor.org/rfc/rfc9457
- https://www.rfc-editor.org/rfc/rfc9562
- https://owasp.org/API-Security/
- https://spec.openapis.org/oas/latest.html
- https://opentelemetry.io/docs/
- https://github.com/github/spec-kit

Referências indicadas para consulta; versões e compatibilidade devem ser verificadas na implementação.
