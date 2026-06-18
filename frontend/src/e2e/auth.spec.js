// @ts-check
import { test, expect } from "@playwright/test";

test.describe("Authentication Pages", () => {
  test.describe("Login Page", () => {
    test.beforeEach(async ({ page }) => {
      await page.goto("/login");
    });

    test("displays the login form with email and password fields", async ({ page }) => {
      await expect(page.locator("text=Sign in to your account")).toBeVisible();
      await expect(page.locator("text=Sign In").first()).toBeVisible();
      // Should have email and password fields
      await expect(page.locator('input[type="email"]')).toBeVisible();
      await expect(page.locator('input[type="password"]').first()).toBeVisible();
    });

    test("has a link to the register page", async ({ page }) => {
      await expect(page.locator("text=Create one")).toBeVisible();
      await page.locator("text=Create one").click();
      await expect(page).toHaveURL(/\/register/);
    });

    test("login form has working password visibility toggle", async ({ page }) => {
      const toggleBtn = page.locator('button[aria-label="Show password"]');
      await expect(toggleBtn).toBeVisible();
      await toggleBtn.click();
      // After clicking show, the password field becomes text
      await expect(page.locator('input[type="text"]').first()).toBeVisible();
    });

    test("role toggle switches between student and admin modes", async ({ page }) => {
      const adminBtn = page.locator("button", { hasText: "Admin/Staff" });
      await expect(adminBtn).toBeVisible();
      await adminBtn.click();
      // Admin demo credentials should appear
      await expect(page.locator("text=admin@greeniq.edu")).toBeVisible();

      const studentBtn = page.locator("button", { hasText: "Student" });
      await studentBtn.click();
      // Student demo credentials should appear
      await expect(page.locator("text=alice@example.com")).toBeVisible();
    });
  });

  test.describe("Register Page", () => {
    test.beforeEach(async ({ page }) => {
      await page.goto("/register");
    });

    test("displays all required fields", async ({ page }) => {
      await expect(page.locator("text=Create Account").first()).toBeVisible();
      // Check for all form fields using input labels
      await expect(page.locator('input[id="name"]')).toBeVisible();
      await expect(page.locator('input[id="classname"]')).toBeVisible();
      await expect(page.locator('input[id="phonenumber"]')).toBeVisible();
      await expect(page.locator('input[id="email"]')).toBeVisible();
      await expect(page.locator('input[id="password"]')).toBeVisible();
      await expect(page.locator('input[id="confirmPassword"]')).toBeVisible();
    });

    test("has link to sign in", async ({ page }) => {
      await expect(page.locator("text=Sign In").first()).toBeVisible();
      await page.locator("text=Sign In").first().click();
      await expect(page).toHaveURL(/\/login/);
    });
  });
});
