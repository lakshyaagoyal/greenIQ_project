// @ts-check
import { test, expect } from "@playwright/test";

test.describe("Authentication Pages", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
  });

  test("displays the login form with email and password fields", async ({ page }) => {
    await expect(page.locator("text=Welcome to GreenIQ")).toBeVisible();
    await expect(page.locator("text=Login").first()).toBeVisible();
    // Should have email and password fields
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]').first()).toBeVisible();
  });

  test("has a link to the register page", async ({ page }) => {
    await expect(page.locator("text=Sign up")).toBeVisible();
    await page.locator("text=Sign up").click();
    await expect(page).toHaveURL(/\/register/);
  });

  test("login form has working password visibility toggle", async ({ page }) => {
    const passwordInput = page.locator('input[type="password"]').first();
    const toggleBtn = page.locator('button[aria-label="Show password"]');
    await expect(toggleBtn).toBeVisible();
    await toggleBtn.click();
    // After clicking show, the password field becomes text
    await expect(page.locator('input[type="text"][placeholder="Enter a password"]')).toBeVisible();
  });

  test("register page displays all required fields", async ({ page }) => {
    await page.goto("/register");
    await expect(page.locator("text=Register").first()).toBeVisible();
    // Check for all form fields
    await expect(page.locator("text=Name")).toBeVisible();
    await expect(page.locator("text=Class")).toBeVisible();
    await expect(page.locator("text=Phone Number")).toBeVisible();
    await expect(page.locator("text=Email").first()).toBeVisible();
    await expect(page.locator("text=Password")).toBeVisible();
    await expect(page.locator("text=Confirm Password")).toBeVisible();
  });

  test("register page has link to sign in", async ({ page }) => {
    await page.goto("/register");
    await expect(page.locator("text=Sign In")).toBeVisible();
    await page.locator("text=Sign In").click();
    await expect(page).toHaveURL(/\/login/);
  });
});
