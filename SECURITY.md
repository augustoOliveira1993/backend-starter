# SECURITY — v1.0

Complemento normativo de BACKEND-STANDARD.md.

## Autenticação e autorização
Preferir provedor OIDC/OAuth 2.0 existente; Authorization Code + PKCE para clientes interativos, Client Credentials para serviços autorizados. JWT access token curto, validar assinatura, algoritmo permitido, issuer, audience, exp/nbf; rotação de chaves via JWKS. Não usar ID token como access token. Se autenticação própria necessária: Argon2id com parâmetros aferidos, refresh token rotativo armazenado como hash, detecção de reutilização/revogação, expiração e MFA conforme risco. Cookies Secure/HttpOnly/SameSite quando usados, proteção CSRF; evitar persistência insegura de tokens. Guards globais deny-by-default, rotas públicas explícitas; RBAC para permissões gerais e políticas por recurso/tenant para impedir BOLA. Verificar autorização em cada operação e objeto, não confiar em role/tenant fornecido pelo cliente. Auditoria de eventos de segurança, rate limit de login e recuperação, mensagens que evitem enumeração.


## Segurança
OWASP API Security Top 10 e threat modeling conforme risco. HTTPS, CORS allowlist explícita, headers de segurança via plugin Fastify compatível, limites de payload e timeout, rate limiting por identidade/IP conforme contexto. Configurar trust proxy somente para proxies confiáveis. Prevenir SQL/NoSQL injection com parâmetros e allowlists; SSRF com destinos permitidos e controles de rede; uploads isolados, sem execução, URLs assinadas curtas. Segredos em secret manager/env, nunca Git/logs. Dependências verificadas, secret scanning, SAST e scan de imagens em CI. Dados mínimos, mascaramento, LGPD e retenção. Swagger e métricas protegidos em produção. Não desativar TLS verification. HSTS no HTTPS após validar cobertura do domínio.


## Logs, auditoria e observabilidade
Pino estruturado JSON; níveis debug/info/warn/error, requestId/traceId, contexto do módulo e duração. Redaction de tokens, senhas, cookies e PII; não logar body integral por padrão. Auditoria separada para ações críticas: ator, ação, alvo, resultado, instante, tenant e correlation ID; acesso restrito e retenção. OpenTelemetry para traces/métricas conforme ambiente; Prometheus/Grafana como opção. Monitorar latência, tráfego, erros, saturação, pool e filas; alertas acionáveis e SLOs por projeto. Liveness não depende de serviços externos; readiness verifica dependências essenciais com timeout. Graceful shutdown e flush de telemetria.
