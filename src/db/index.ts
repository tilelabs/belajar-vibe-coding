import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { env } from "../config/env";
import * as schema from "./schema";

const pool = env.databaseUrl ? mysql.createPool(env.databaseUrl) : null;

export const db = pool ? drizzle(pool, { schema, mode: "default" }) : null;

export async function checkDbConnection(): Promise<{
  connected: boolean;
  message: string;
}> {
  if (!pool) {
    return {
      connected: false,
      message: "DATABASE_URL is not configured",
    };
  }

  try {
    await pool.query("SELECT 1");
    return {
      connected: true,
      message: "ok",
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown database error";
    return {
      connected: false,
      message,
    };
  }
}
