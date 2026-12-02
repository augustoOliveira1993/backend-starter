export class Product {
  constructor(readonly id: string, readonly name: string, readonly createdAt: Date) {
    if (name.trim().length < 1 || name.length > 120) throw new Error('Invalid product name');
  }
}
