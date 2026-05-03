import { defineConfig, devices } from "@playwright/test";
import { execSync } from "child_process";

function findSystemChromium(): string | undefined {
  try {
    const nixPaths = "/nix/var/nix/profiles/default/bin:/home/runner/.nix-profile/bin";
    const env = { ...process.env, PATH: `${nixPaths}:${process.env.PATH ?? ""}` };
    const found = execSync("which chromium 2>/dev/null || which google-chrome 2>/dev/null", {
      encoding: "utf8",
      env,
    }).trim();
    return found || undefined;
  } catch {
    return undefined;
  }
}

const executablePath = findSystemChromium();

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,

  use: {
    baseURL: "http://localhost:3000",
    ...(executablePath
      ? {
          executablePath,
          launchOptions: {
            executablePath,
            args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
          },
        }
      : {}),
  },

  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
  ],

  webServer: {
    command: "PORT=3000 BASE_PATH=/ pnpm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
