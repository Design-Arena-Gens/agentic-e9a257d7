import { test, expect } from "@playwright/test";

test("shows hero call to action", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "What you can do with an agentic workspace" })).toBeVisible();
  await expect(page.getByRole("link", { name: "See actionable tracks" })).toBeVisible();
});
