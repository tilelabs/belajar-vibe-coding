const parsedPort = Number(Bun.env.PORT ?? 3000);

export const env = {
  port: Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 3000,
  databaseUrl: Bun.env.DATABASE_URL ?? "",
};
