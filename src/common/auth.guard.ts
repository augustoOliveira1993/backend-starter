import { CanActivate, ExecutionContext, Injectable, UnauthorizedException, ForbiddenException, SetMetadata } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { env } from '../config/env';
export const Public = () => SetMetadata('public', true);
export const Permission = (scope: string) => SetMetadata('scope', scope);
@Injectable()
export class AuthGuard implements CanActivate {
  private readonly jwks = createRemoteJWKSet(new URL(env.OIDC_JWKS_URL));
  constructor(private readonly reflector: Reflector) {}
  async canActivate(ctx: ExecutionContext) {
    const targets = [ctx.getHandler(), ctx.getClass()];
    if (this.reflector.getAllAndOverride<boolean>('public', targets)) return true;
    const req = ctx.switchToHttp().getRequest<{headers: {authorization?: string}}>();
    const match = /^Bearer (\S+)$/i.exec(req.headers.authorization ?? '');
    if (!match) throw new UnauthorizedException();
    let scope: unknown;
    try { const { payload } = await jwtVerify(match[1], this.jwks, {issuer: env.OIDC_ISSUER, audience: env.OIDC_AUDIENCE, algorithms: ['RS256'], requiredClaims: ['exp','sub']}); scope = payload.scope; }
    catch { throw new UnauthorizedException(); }
    const required = this.reflector.getAllAndOverride<string>('scope', targets);
    if (!required || typeof scope !== 'string' || !scope.split(' ').includes(required)) throw new ForbiddenException();
    return true;
  }
}
