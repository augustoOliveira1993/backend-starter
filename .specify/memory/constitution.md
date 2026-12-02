# Constituição Backend — v1.0
## I. Arquitetura
Monólito modular, DDD, SOLID e Clean Architecture pragmática. Domínio independente; contratos públicos entre módulos; dependências verificadas.
## II. Contratos
REST versionado, Zod, DTOs separados, Problem Details e OpenAPI sincronizado. Mudanças incompatíveis exigem versão nova.
## III. Dados
PostgreSQL/Prisma ou MongoDB/Mongoose; migrations revisadas, integridade no banco, atomicidade e privilégio mínimo.
## IV. Segurança
Deny-by-default, autorização por objeto, segredos fora do código, logs redigidos e testes negativos.
## V. Qualidade
Testes proporcionais ao risco, CI obrigatório, revisão e evidência real de execução. Cobertura inicial recomendada de 80%.
## VI. SDD
Especificação e aceite antes de implementação; plano, tarefas, análise e validação. ADR para desvios e infraestrutura opcional.
## Governança
Alterações constitucionais exigem revisão explícita, versão e avaliação de impacto. Nenhum agente pode dispensar regras obrigatórias silenciosamente.
