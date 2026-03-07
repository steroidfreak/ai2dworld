import { PrismaClient } from '@prisma/client';

export * from './repositories/interfaces.js';
export * from './seed/index.js';

let prismaSingleton: PrismaClient | null = null;

export const getPrismaClient = (): PrismaClient => {
  if (!prismaSingleton) {
    prismaSingleton = new PrismaClient();
  }

  return prismaSingleton;
};
