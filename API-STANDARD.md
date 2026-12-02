# API-STANDARD — v1.0

Complemento normativo de BACKEND-STANDARD.md.

## REST
Prefixo /api, versão na URL (/api/v1/users); nova versão principal somente para mudanças incompatíveis. Recursos substantivos plurais em inglês kebab-case. :id para recurso principal, nomes específicos para relacionados. Aninhamento apenas para relação real, sem excesso. GET consulta sem efeitos de negócio, POST cria/ação, PUT substitui completamente, PATCH altera parcialmente, DELETE exclui. Ações explícitas permitidas quando CRUD inadequado (POST /orders/:id/cancel). 201 com representação e Location quando aplicável; atualização 200 com recurso; exclusão concluída 204 sem corpo; assíncrono 202 com ID e URL de acompanhamento. Lotes com limites, autorização por item e atomicidade documentada.

Paginação obrigatória em coleções potencialmente grandes; offset page (inicia em 1) e limit para tabelas; cursor opaco e limit para grandes volumes. Default 20, máximo 100 configurável. Ordenação `sort=-createdAt,name` com allowlist e desempate por ID; cursor vinculado a filtros/ordem, validado. Filtros explícitos tipados e operadores documentados; rejeitar parâmetros desconhecidos. search com comportamento documentado; total em offset quando necessário, opcional em cursor. fields/include opcionais com allowlist, profundidade e custo limitados; nunca expor campos privados.

Idempotency-Key obrigatório para operações críticas: escopo por consumidor/operação, fingerprint do payload, registro atômico, replay de resultado e TTL definido; conflito para reutilização com payload distinto. ETag/If-Match quando risco de concorrência (412 para precondição falha). Cache-Control conforme recurso; evitar cache compartilhado de dados privados. Descontinuação documentada com Deprecation/Sunset quando aplicáveis. JSON padrão; formatos especiais conforme necessidade. RFC 3339 UTC para instantes, YYYY-MM-DD para datas civis. IDs strings. /health/live e /health/ready separados, detalhes protegidos. Upload multipart ou URL assinada; exportação síncrona pequena, assíncrona grande. Webhooks opcionais, assinatura, idempotência e anti-replay. Status HTTP semântico e documentado.


## DTOs e validação
Zod 4, schema-first, inferência de tipos; pipe global compatível com NestJS e integração OpenAPI validada na versão escolhida. Mesma biblioteca para configuração, falhar no startup se inválida. Uma biblioteca principal; exceções em ADR. DTOs entrada/saída e por operação separados; inputs/outputs internos independentes de HTTP. Compartilhar contratos públicos opcionalmente via pacote ou geração OpenAPI. Mapeamento explícito; composição de schemas sem acoplamento indevido.

Validar body, query, params e headers contratuais; rejeitar campos desconhecidos no payload/query (não rejeitar headers HTTP comuns). Conversão explícita, defaults no schema e documentação; distinguir ausência/null/vazio. PATCH somente campos graváveis, rejeitar vazio; limites de strings/arrays/profundidade. Normalização por campo, nunca alterar senha silenciosamente. Regras de negócio no domínio/application; validação assíncrona na application via contratos. Value Objects para invariantes relevantes. Validar UUID v7/ObjectId conforme recurso. Allowlist de campos graváveis; uploads com tamanho, tipo real, assinatura e análise conforme risco. Saída via mapper explícito; validação runtime em testes/dev e produção conforme criticidade. Erros de validação com código estável, campo, mensagem segura, quantidade limitada; códigos em inglês, mensagens localizáveis. Testar entradas inválidas, limites, extras e casos críticos.


## Respostas e erros
JSON de sucesso: `{ "data": ... }`; listas `{ "data": [], "meta": { ... } }`. Offset meta: page, limit, total e totalPages quando total disponível; cursor: limit, nextCursor, hasMore. Sem envelope para 204, arquivos, streams e protocolos especiais. RFC 9457 Problem Details (`application/problem+json`) para erros, com type URI estável, title, status, detail seguro, instance quando útil, code e traceId; errors[] para validação. Não retornar stack, SQL, segredos ou detalhes internos. Global Exception Filter mapeia erros de domínio/aplicação/infraestrutura para HTTP; domínio não importa HttpException. 400 entrada estrutural inválida; 422 regra semântica inválida; 401 autenticação; 403 autorização; 404 inexistência; 409 conflito/unicidade; 412 precondição; 413 tamanho; 415 mídia; 429 limite; 500 inesperado; 503 indisponibilidade. Logar erro interno uma vez, correlacionado. Respeitar WWW-Authenticate, Retry-After e Allow quando aplicáveis.

```json
{"type":"https://api.example.com/problems/validation","title":"Invalid request","status":400,"code":"VALIDATION_ERROR","traceId":"req-123","errors":[{"field":"email","code":"INVALID_EMAIL","message":"E-mail inválido"}]}
```


## OpenAPI
OpenAPI 3.x na versão suportada pelo tooling; Swagger UI via integração NestJS/Fastify/Zod compatível. Documentar operationId estável, tags, autenticação, DTOs, exemplos, filtros, paginação, status, Problem Details e headers. Gerar spec versionada como artefato CI; detectar breaking changes. Proteger/desabilitar UI pública em produção conforme projeto. Contrato e implementação devem permanecer sincronizados; validar geração dos schemas Zod e limitações de transformações. Clientes tipados gerados opcionalmente.
