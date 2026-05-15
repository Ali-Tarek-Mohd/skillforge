const { PrismaClient } = require("@prisma/client");
const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");

// Prisma 7 uses a SQLite adapter to connect Prisma Client to the database.
const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || "file:./prisma/dev.db",
});

// Single Prisma Client instance used across controllers.
const prisma = new PrismaClient({ adapter });

module.exports = prisma;