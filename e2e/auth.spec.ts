import { test, expect } from "@playwright/test";

test.describe("auth & landing", () => {
  test("a new visitor is sent to the public landing page", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/register$/);
    await expect(
      page.getByRole("heading", { name: "Join the Study Squad!" })
    ).toBeVisible();
  });

  test("a visitor can register and reach the dashboard", async ({ page }) => {
    await page.goto("/register");
    await page.getByLabel("Full Name").fill("Test Pupil");
    await page.getByLabel("Email Address").fill("test.pupil@example.ng");
    await page.getByRole("button", { name: "Create Account" }).click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(
      page.getByRole("heading", { name: "Hello, Test!" })
    ).toBeVisible();
  });

  test("the register page links to login", async ({ page }) => {
    await page.goto("/register");
    await page.getByRole("link", { name: "Log In" }).first().click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(
      page.getByRole("heading", { name: "Welcome Back" })
    ).toBeVisible();
  });

  test("logging in starts a session and lands on the dashboard", async ({
    page,
  }) => {
    await page.goto("/login");
    await page.getByLabel("Email or Student ID").fill("ada");
    await page.getByRole("button", { name: "Log In" }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByRole("heading", { name: "Hello, Ada!" })).toBeVisible();
  });
});
