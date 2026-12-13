import { checkDatabaseConnection } from "@/lib/db";

export async function GET() {
  try {
    await checkDatabaseConnection();
    return Response.json({ status: "ok", database: process.env.DB_NAME });
  } catch {
    return Response.json(
      { status: "error", message: "La base de données est inaccessible." },
      { status: 503 },
    );
  }
}
