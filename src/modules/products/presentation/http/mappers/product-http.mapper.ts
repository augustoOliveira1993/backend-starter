import { Product } from '../../../domain/product.entity';
export const toResponse = (p: Product) => ({id:p.id,name:p.name,createdAt:p.createdAt.toISOString()});
