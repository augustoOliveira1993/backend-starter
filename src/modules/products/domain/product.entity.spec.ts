import { Product } from './product.entity';
describe('Product',()=>{it('rejects empty name',()=>expect(()=>new Product('id','',new Date())).toThrow());it('keeps valid name',()=>expect(new Product('id','Book',new Date()).name).toBe('Book'));});
