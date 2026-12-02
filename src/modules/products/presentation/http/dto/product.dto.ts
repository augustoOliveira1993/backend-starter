import { z } from 'zod';
export const createProductSchema = z.strictObject({name:z.string().trim().min(1).max(120)});
export const productIdSchema = z.uuidv7();
