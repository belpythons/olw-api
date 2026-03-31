import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis;

// Prisma 7+ client instantiation
export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma;
}


// Trigger restart 6
