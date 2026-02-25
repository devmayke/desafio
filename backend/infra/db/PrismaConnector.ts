import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

let prisma: PrismaClient | null = null;

export function PrismaConnector() {
    if (prisma) return prisma;

    const connectionString = `${process.env.DATABASE_URL}`
    const pool = new pg.Pool({ connectionString })
    const adapter = new PrismaPg(pool)
    prisma = new PrismaClient({ adapter })
    return prisma;
}