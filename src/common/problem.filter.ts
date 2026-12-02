import { ArgumentsHost, Catch, ExceptionFilter, HttpException, Logger } from '@nestjs/common';
import { FastifyReply, FastifyRequest } from 'fastify';
import { ZodError } from 'zod';
@Catch()
export class ProblemFilter implements ExceptionFilter {
  catch(error: unknown, host: ArgumentsHost) {
    const http = host.switchToHttp(); const reply = http.getResponse<FastifyReply>(); const req = http.getRequest<FastifyRequest>();
    const status = error instanceof ZodError ? 400 : error instanceof HttpException ? error.getStatus() : 500;
    if (status >= 500) Logger.error({traceId: req.id, status}, 'ProblemFilter');
    if (status === 401) reply.header('WWW-Authenticate', 'Bearer');
    reply.status(status).type('application/problem+json').send({type: 'about:blank', title: status === 500 ? 'Internal Server Error' : status === 400 ? 'Bad Request' : ({401:'Unauthorized',403:'Forbidden',404:'Not Found',503:'Service Unavailable'} as Record<number,string>)[status] ?? 'Request failed', status, code: error instanceof ZodError ? 'VALIDATION_ERROR' : `HTTP_${status}`, traceId: req.id, ...(error instanceof ZodError ? {errors: error.issues.slice(0,20).map(i=>({field:i.path.join('.'),code:i.code,message:'Invalid value'}))} : {})});
  }
}
