import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Use a global singleton to avoid creating many clients in serverless
// environments. Add ?connection_limit=1 to the pooler URL to avoid
// exhausting the Supabase session pooler.
export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
