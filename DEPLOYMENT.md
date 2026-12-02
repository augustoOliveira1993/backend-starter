# DEPLOYMENT — v1.0

Complemento normativo de BACKEND-STANDARD.md.

## Logs, auditoria e observabilidade
Pino estruturado JSON; níveis debug/info/warn/error, requestId/traceId, contexto do módulo e duração. Redaction de tokens, senhas, cookies e PII; não logar body integral por padrão. Auditoria separada para ações críticas: ator, ação, alvo, resultado, instante, tenant e correlation ID; acesso restrito e retenção. OpenTelemetry para traces/métricas conforme ambiente; Prometheus/Grafana como opção. Monitorar latência, tráfego, erros, saturação, pool e filas; alertas acionáveis e SLOs por projeto. Liveness não depende de serviços externos; readiness verifica dependências essenciais com timeout. Graceful shutdown e flush de telemetria.


## Infraestrutura e CI/CD
Docker multi-stage, imagem Node LTS fixada, usuário não root, dependências de produção, .dockerignore, sem segredos em layers. Compose para dev e deploy simples quando adequado. Nginx ou load balancer gerenciado com TLS, timeouts, limites e headers corretos. API stateless, graceful shutdown, health checks, rede privada para banco. GitHub Actions como referência: instalação congelada → lint/format check → typecheck → dependency-cruiser → unit/integration/E2E → build → scans → imagem → deploy homologação → smoke → aprovação produção → migration controlada → rollout → smoke/monitoramento. Rollback de aplicação e estratégia compatível de banco; não reverter dados cegamente. Kubernetes somente se necessidade operacional comprovada. PM2 opcional em VPS sem containers, não obrigatório dentro de Docker.
