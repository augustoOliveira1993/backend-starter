import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './common/auth.guard';
import { DatabaseModule } from './common/database.module';
import { ProductsModule } from './modules/products/products.module';
import { HealthController } from './health/health.controller';
@Module({imports:[DatabaseModule,ProductsModule],controllers:[HealthController],providers:[{provide:APP_GUARD,useClass:AuthGuard}]})
export class AppModule {}
