# Checklist de aceite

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


## Antes de cada release
- [ ] Testes negativos de autorização e validação
- [ ] OpenAPI revisado
- [ ] Plano de rollback e migrations compatíveis
- [ ] Smoke tests e monitoramento
