import { z } from 'zod';
export const env = z.object({ DATABASE_URL: z.url(), PORT: z.coerce.number().int().min(1).max(65535).default(3000), OIDC_ISSUER: z.url(), OIDC_AUDIENCE: z.string().min(1), OIDC_JWKS_URL: z.url(), CORS_ORIGIN: z.url() }).parse(process.env);
