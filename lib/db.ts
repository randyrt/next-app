import "server-only";
import mariadb, { type Pool } from "mariadb";

const globalForMariaDB = globalThis as typeof globalThis & {
  mariadbPool?: Pool;
};

export const db =
  globalForMariaDB.mariadbPool ??
  mariadb.createPool({
    host: process.env.DB_HOST ?? "mariadb",
    port: Number(process.env.DB_PORT ?? 3306),
    database: process.env.DB_NAME ?? "nextjs_db",
    user: process.env.DB_USER ?? "nextjs_user",
    password: process.env.DB_PASSWORD,
    connectionLimit: 5,
  });

if (process.env.NODE_ENV !== "production") {
  globalForMariaDB.mariadbPool = db;
}

export async function checkDatabaseConnection() {
  const connection = await db.getConnection();

  try {
    await connection.query("SELECT 1");
  } finally {
    connection.release();
  }
}
