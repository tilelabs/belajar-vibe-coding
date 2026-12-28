import { Elysia } from "elysia";
import { checkDbConnection } from "../db";

export const healthRoutes = new Elysia({ prefix: "/health" }).get(
  "/",
  async () => {
    const database = await checkDbConnection();

    return {
      status: "ok",
      database,
      timestamp: new Date().toISOString(),
    };
  },
);
