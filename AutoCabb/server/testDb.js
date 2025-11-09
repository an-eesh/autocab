const { PrismaClient } = require('./generated/prisma');

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: "postgresql://postgres@localhost:5432/uber?schema=public"
    }
  }
});

async function testDb() {
  try {
    await prisma.$connect();
    console.log("✅ Database connected successfully");

    // List all tables in public schema
    const tables = await prisma.$queryRaw`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema='public';
    `;
    console.log("Tables in public schema:", tables);
  } catch (error) {
    console.error("❌ Connection failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

testDb();
