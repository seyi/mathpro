import { test, expect } from "@playwright/test";

test.describe("navigation & exam switcher", () => {
  test("the exam switcher updates the dashboard and persists", async ({
    page,
  }) => {
    await page.goto("/dashboard");
    await expect(
      page.getByText("Ready to ace your Common Entrance today?")
    ).toBeVisible();

    await page.getByRole("button", { name: /Common Entrance/ }).click();
    await page.getByRole("button", { name: /ISL Entrance/ }).click();

    await expect(
      page.getByText("Ready to ace your ISL Entrance today?")
    ).toBeVisible();

    // Selection is persisted across a reload.
    await page.reload();
    await expect(
      page.getByText("Ready to ace your ISL Entrance today?")
    ).toBeVisible();
  });

  test("the bottom nav moves between sections", async ({ page }) => {
    // The bottom nav is a mobile pattern (hidden at md+ on some screens).
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/dashboard");

    await page.getByRole("link", { name: "Progress" }).click();
    await expect(page).toHaveURL(/\/parent$/);
    await expect(
      page.getByRole("heading", { name: "Academic Progress" })
    ).toBeVisible();

    await page.getByRole("link", { name: "Settings" }).click();
    await expect(page).toHaveURL(/\/settings$/);
    await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();

    await page.getByRole("link", { name: "Learn" }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test("logging out returns to the login screen", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email or Student ID").fill("ada");
    await page.getByRole("button", { name: "Log In" }).click();
    await expect(page).toHaveURL(/\/dashboard$/);

    await page.goto("/settings");
    await page.getByRole("button", { name: "Log Out" }).click();
    await expect(page).toHaveURL(/\/login$/);
  });
});
