// @ts-check
import { test, expect } from "@playwright/test";

test.describe("Landing Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("displays the GreenIQ branding in the navbar", async ({ page }) => {
    // Scroll to top so the fixed navbar is at the top of the viewport
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    // Target the link element inside the nav with font-right class (branding)
    const brandLink = page.locator('nav a[class*="font-right"]').first();
    await expect(brandLink).toBeVisible();
    await expect(brandLink).toContainText("GreenIQ");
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
    // Chatbot panel should appear - the close button switches to aria-label "Close" (without "chatbot")
    const closeBtn = page.locator('button[aria-label="Close"]');
    await expect(closeBtn).toBeVisible();
    await closeBtn.click();
    // Chatbot should close
    await expect(closeBtn).not.toBeVisible();
  });

  test("displays the features section", async ({ page }) => {
    // The features section heading
    await expect(page.locator("text=Why Choose GreenIQ?")).toBeVisible();
    // Feature cards should be present
    await expect(page.locator("text=Interactive Courses")).toBeVisible();
    await expect(page.locator("text=Expert Mentors")).toBeVisible();
    await expect(page.locator("text=Smart Assessments")).toBeVisible();
  });

  test("displays the Our Global Community section", async ({ page }) => {
    await expect(page.locator("text=Our Global Community")).toBeVisible();
  });

  test("displays footer with copyright", async ({ page }) => {
    await expect(page.locator("text=© GreenIQ 2023")).toBeVisible();
  });

  test("has responsive mobile menu toggle", async ({ page }) => {
    // Set viewport to mobile size
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(300);
    // Hamburger menu button should be visible on mobile
    const menuBtn = page.locator('button[aria-label="Open menu"]');
    await expect(menuBtn).toBeVisible();
  });
});
