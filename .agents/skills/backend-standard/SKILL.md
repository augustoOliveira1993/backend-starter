---
name: backend-standard
description: Criar, revisar ou evoluir APIs REST NestJS Fastify TypeScript seguindo DDD, Clean Architecture, SDD e o padrão backend oficial.
---
# Backend Standard
1. Leia `references/BACKEND-STANDARD.md` nesta skill e AGENTS.md do projeto, se existir.
2. Identifique se é projeto novo, feature ou revisão. Inspecione a stack atual; não substitua tecnologias existentes sem autorização.
3. Em projeto novo, escolha PostgreSQL/Prisma por padrão ou MongoDB/Mongoose quando o domínio justificar. Use somente serviços necessários.
4. Em feature, defina critérios de aceite, contratos HTTP, regras de domínio, autorização, persistência, testes e plano de migração. Use o fluxo Spec Kit disponível; não invente comandos de uma versão não instalada.
5. Implemente manualmente módulos Feature First; domínio puro, contratos internos, adaptadores, DTOs e mappers explícitos.
6. Rode os checks disponíveis e reporte resultados, riscos e pendências. Nunca afirme execução sem evidência.
7. Em revisão, classifique violações MUST/SHOULD, indique arquivo e correção mínima.
