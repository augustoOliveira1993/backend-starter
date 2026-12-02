import { Product } from './product.entity';
export const PRODUCT_REPOSITORY = Symbol('PRODUCT_REPOSITORY');
export interface ProductRepository { save(product: Product): Promise<Product>; find(id: string): Promise<Product | null>; }
