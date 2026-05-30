// @ts-check
import { test, expect } from "@playwright/test";

test.describe("Landing Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("displays the GreenIQ branding", async ({ page }) => {
    const heading = page.locator("text=GreenIQ").first();
    await expect(heading).toBeVisible();
  });

  test("has a GET STARTED button that links to login", async ({ page }) => {
    const getStarted = page.locator("a", { hasText: "GET STARTED" }).first();
    await expect(getStarted).toBeVisible();
    await getStarted.click();
    await expect(page).toHaveURL(/\/login/);
  });

  test("has a working chatbot toggle", async ({ page }) => {
    const chatbotBtn = page.locator('button[aria-label="Open chatbot"]');
    await expect(chatbotBtn).toBeVisible();
    await chatbotBtn.click();
    // Chatbot panel should appear
    const closeBtn = page.locator('button[aria-label="Close chatbot"]');
    await expect(closeBtn).toBeVisible();
    await closeBtn.click();
    // Chatbot should close
    await expect(closeBtn).not.toBeVisible();
  });

  test("displays User Reviews section", async ({ page }) => {
    await expect(page.locator("text=User Reviews")).toBeVisible();
  });

  test("displays footer with copyright", async ({ page }) => {
    await expect(page.locator("text=© GreenIQ 2023")).toBeVisible();
  });
});
