import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../common/prisma.service';
import { Product } from '../domain/product.entity';
import { ProductRepository } from '../domain/product.repository';
@Injectable()
export class PrismaProductRepository implements ProductRepository {
  constructor(private readonly prisma: PrismaService) {}
  async save(product: Product) { const row = await this.prisma.product.create({data: {id:product.id,name:product.name,createdAt:product.createdAt}}); return new Product(row.id,row.name,row.createdAt); }
  async find(id: string) { const row = await this.prisma.product.findUnique({where:{id}}); return row ? new Product(row.id,row.name,row.createdAt) : null; }
}
