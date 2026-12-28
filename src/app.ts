import { Elysia } from "elysia";
import { healthRoutes } from "./routes/health";

export const app = new Elysia()
  .get("/", () => ({
    message: "ElysiaJS + Drizzle + MySQL API is running",
  }))
  .use(healthRoutes);
