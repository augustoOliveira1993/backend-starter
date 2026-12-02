import { v7 } from 'uuid';
import { Product } from '../domain/product.entity';
import { ProductRepository } from '../domain/product.repository';
export class ProductsService {
  constructor(private readonly repository: ProductRepository) {}
  create(input: {name: string}) { return this.repository.save(new Product(v7(), input.name, new Date())); }
  find(id: string) { return this.repository.find(id); }
}
