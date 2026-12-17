import { defineConfig, devices } from "@playwright/test";

// BASE_URL lets us run the same tests locally or against the deployed site
const baseURL = process.env.BASE_URL ?? "http://localhost:3000";
const isLocal = baseURL.includes("localhost");

export default defineConfig({
  testDir: "./tests/e2e",
  retries: process.env.CI ? 1 : 0,
  reporter: [["html", { open: "never" }], ["list"]],
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // start the app automatically only when testing locally
  webServer: isLocal
    ? { command: "npm start", url: "http://localhost:3000/health", reuseExistingServer: true }
    : undefined,
});
