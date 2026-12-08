import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("Aegis platform route inventory", () => {
  it("keeps the requested landing, auth, and workspace routes registered", () => {
    const app = readFileSync(resolve(process.cwd(), "client/src/App.tsx"), "utf8");
    for (const route of ["/landing-new", "/login", "/signup", "/forgot-password", "/reset-password", "/verify-email", "/dashboard", "/profile", "/settings", "/reports", "/threats", "/passwords", "/404"]) {
      expect(app).toContain(route);
    }
  });
});
