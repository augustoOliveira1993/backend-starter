import { Body, Controller, Get, NotFoundException, Param, Post, Res } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';
import { FastifyReply } from 'fastify';
import { Permission } from '../../../../common/auth.guard';
import { ProductsService } from '../../application/products.service';
import { createProductSchema, productIdSchema } from './dto/product.dto';
import { toResponse } from './mappers/product-http.mapper';
@ApiTags('products')
@ApiBearerAuth()
@Controller({path:'products',version:'1'})
export class ProductsController {
  constructor(private readonly products: ProductsService) {}
  @Post() @Permission('products:write') @ApiBody({schema:{type:'object',required:['name'],additionalProperties:false,properties:{name:{type:'string',minLength:1,maxLength:120}}}})
  async create(@Body() body: unknown, @Res({passthrough:true}) reply: FastifyReply) { const p = await this.products.create(createProductSchema.parse(body)); reply.header('Location',`/api/v1/products/${p.id}`); return {data:toResponse(p)}; }
  @Get(':id') @Permission('products:read')
  async find(@Param('id') id: string) { const p = await this.products.find(productIdSchema.parse(id)); if (!p) throw new NotFoundException(); return {data:toResponse(p)}; }
}
