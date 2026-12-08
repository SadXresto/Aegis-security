import { Hono } from "hono";
import { handle } from "hono/cloudflare-pages";

const app = new Hono();

app.get("/api/health", (c) => c.json({ ok: true, service: "aegis-secure" }));

app.all("*", async (c) => {
  if (c.env?.ASSETS?.fetch) return c.env.ASSETS.fetch(c.req.raw);
  return c.notFound();
});

export const onRequest = handle(app);
