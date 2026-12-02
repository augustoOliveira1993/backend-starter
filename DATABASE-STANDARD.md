# DATABASE-STANDARD — v1.0

Complemento normativo de BACKEND-STANDARD.md.

## Persistência
PostgreSQL + Prisma como padrão relacional; MongoDB + Mongoose como documental. Múltiplos bancos somente mediante necessidade comprovada. Cache conforme projeto. UUID v7 no SQL (geração compatível com versão do banco/biblioteca), ObjectId nativo no MongoDB; IDs públicos strings. Tabelas e collections plurais em inglês snake_case; campos SQL snake_case, MongoDB e TS camelCase; Prisma @map/@@map. createdAt/updatedAt obrigatórios quando aplicáveis. Instantes UTC; datas civis sem conversão indevida. Dinheiro Decimal ou inteiros em unidades mínimas; não usar float para cálculos monetários exatos. Soft delete obrigatório quando recuperação/histórico necessários, com filtros e unicidade planejados; não substitui auditoria.

Transações obrigatórias para atomicidade; Unit of Work para operações complexas, propagando contexto transacional aos repositories. MongoDB transacional requer replica set ou cluster compatível. Não presumir atomicidade entre bancos; avaliar saga/outbox. Foreign keys e constraints SQL, regras explícitas MongoDB. Unicidade no banco e tratamento de conflito na aplicação. Optimistic locking preferencial quando necessário, pessimistic em casos específicos. SQL nativo/pipelines permitidos na infraestrutura, parametrizados e justificados. Índices conforme consultas, EXPLAIN/explain; evitar N+1 com projeções, joins, agregações ou lote. Cursor para grandes volumes, offset para simples. Pool reutilizado por processo, configurável e monitorado; dimensionar considerando réplicas. Alta disponibilidade conforme requisitos.

Prisma Migrate obrigatório: migrations versionadas e revisadas; `pnpm exec prisma migrate dev` em desenvolvimento, `pnpm exec prisma migrate deploy` em etapa controlada de CI/CD. MongoDB: scripts versionados, idempotentes, rastreáveis. Proibido db push/sincronização automática de schema em produção. Mudanças destrutivas exigem plano de recuperação; preferir expand/contract. Seeds versionados/idempotentes, separar produção/testes. Backups automáticos e testes de restauração em produção. Auditoria de operações críticas. Segredos fora do código; privilégio mínimo e credencial separada de migration. Rede privada e TLS remoto em produção. Multi-tenancy opcional com isolamento explícito; retenção/exclusão conforme domínio e legislação.


## Cache e desempenho
Cache opcional conforme projeto; Redis + ioredis é preferência quando distribuído, não requisito. Cache-aside, TTL com jitter, invalidação após commit, chaves com tenant/escopo e versão, prevenção de stampede. Não cachear dados sensíveis sem política explícita. API stateless para escala horizontal; evitar sessões locais, CPU intensiva no event loop e consultas ilimitadas. Timeouts e limites de concorrência; retries limitados com backoff/jitter apenas para operações seguras/idempotentes. Medir p95/p99, throughput, erros, CPU/memória e banco antes de otimizar. Teste de carga com k6 quando necessário.


## Filas e eventos
Não instalar broker sem requisito. BullMQ + Redis preferencial para jobs; RabbitMQ para roteamento de mensagens; Kafka para streams duráveis e replay quando justificado. Workers separados da API quando necessário. Contratos de eventos versionados, ID, tipo, timestamp e correlation ID; consumidores idempotentes, retries limitados, DLQ, monitoramento e política de reprocessamento. Outbox transacional quando consistência entre commit e publicação for necessária; não prometer exactly-once de ponta a ponta. Eventos internos não substituem transações.
