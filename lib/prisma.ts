import { PrismaClient } from "@prisma/client";

// Use a module-level singleton to avoid creating multiple PrismaClient
// instances across serverless invocations.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// In production, disconnect after each request handler to avoid keeping
// pooled connections open longer than necessary in serverless environments.
export async function withPrisma<T>(fn: (client: PrismaClient) => Promise<T>): Promise<T> {
  const client = new PrismaClient();
  try {
    return await fn(client);
  } finally {
    await client.$disconnect();
  }
}
