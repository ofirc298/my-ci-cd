import { test, expect } from "@playwright/test";

test.describe("Home page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("shows the title", async ({ page }) => {
    await expect(page).toHaveTitle("CI/CD Demo");
    await expect(page.getByRole("heading", { name: "CI/CD Demo" })).toBeVisible();
  });

  test("greets the user by name", async ({ page }) => {
    await page.getByLabel("Your name").fill("Dana");
    await page.getByRole("button", { name: "Greet me" }).click();
    await expect(page.locator("#result")).toHaveText("Hello, Dana!");
  });

  test("shows an error when the name is empty", async ({ page }) => {
    await page.getByRole("button", { name: "Greet me" }).click();
    await expect(page.locator("#result")).toHaveText("name is required");
    await expect(page.locator("#result")).toHaveClass(/error/);
  });
});

test("health endpoint answers", async ({ request }) => {
  const res = await request.get("/health");
  expect(res.ok()).toBeTruthy();
  expect((await res.json()).status).toBe("ok");
});
