import 'reflect-metadata';
import { RequestMethod, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { ProblemFilter } from './common/problem.filter';
import { env } from './config/env';
async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(AppModule,new FastifyAdapter({logger:{redact:['req.headers.authorization','req.headers.cookie']},bodyLimit:1048576,requestTimeout:30000}));
  await app.register(helmet); await app.register(rateLimit,{max:100,timeWindow:'1 minute'});
  app.enableCors({origin:env.CORS_ORIGIN});
  app.setGlobalPrefix('api',{exclude:[{path:'health/live',method:RequestMethod.GET},{path:'health/ready',method:RequestMethod.GET}]});
  app.enableVersioning({type:VersioningType.URI}); app.useGlobalFilters(new ProblemFilter()); app.enableShutdownHooks();
  if(process.env.NODE_ENV !== 'production') SwaggerModule.setup('docs',app,SwaggerModule.createDocument(app,new DocumentBuilder().setTitle('Backend Starter').setVersion('1').addBearerAuth().build()));
  await app.listen(env.PORT,'0.0.0.0');
}
void bootstrap();
