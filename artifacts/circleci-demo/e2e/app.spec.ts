// app.spec.ts — End-to-end tests for the CircleCI Demo App
// Run with: pnpm test
//
// Playwright opens a real browser, clicks the button, and checks the result.

import { test, expect } from "@playwright/test";

test("clicking the button shows the success message", async ({ page }) => {
  // 1. Open the app in the browser
  await page.goto("/");

  // 2. Check the page title is visible
  await expect(page.getByText("CircleCI Demo App")).toBeVisible();

  // 3. The success message should NOT be visible yet
  await expect(page.getByText("Button clicked successfully!")).not.toBeVisible();

  // 4. Click the "Click Me" button
  await page.getByRole("button", { name: "Click Me" }).click();

  // 5. The success message should now appear
  await expect(page.getByText("Button clicked successfully!")).toBeVisible();
});
