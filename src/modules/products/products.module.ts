import { Module } from '@nestjs/common';
import { ProductsService } from './application/products.service';
import { PRODUCT_REPOSITORY, ProductRepository } from './domain/product.repository';
import { PrismaProductRepository } from './infrastructure/prisma-product.repository';
import { ProductsController } from './presentation/http/products.controller';
@Module({controllers:[ProductsController],providers:[{provide:PRODUCT_REPOSITORY,useClass:PrismaProductRepository},{provide:ProductsService,useFactory:(r:ProductRepository)=>new ProductsService(r),inject:[PRODUCT_REPOSITORY]}]})
export class ProductsModule {}
