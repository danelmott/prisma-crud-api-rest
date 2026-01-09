import "dotenv/config";
import pkg from "@prisma/client";
import pg from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

const { PrismaClient } = pkg;
const { Pool } = pg;

// Pool de PostgreSQL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Adapter oficial Prisma 7
const adapter = new PrismaPg(pool);

// Prisma Client con adapter
export const prisma = new PrismaClient({
  adapter,
});

