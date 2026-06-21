import { test, expect } from "@playwright/test";

test.describe("quiz", () => {
  test("practising a subject shows feedback and a results screen", async ({
    page,
  }) => {
    // Basic Science has a small, known bank — enough to reach the end quickly.
    await page.goto("/exam?subject=basic-science");

    await expect(
      page.getByRole("heading", { name: "Basic Science" })
    ).toBeVisible();

    const counter = page.getByText(/^Question \d+\/\d+$/);
    await expect(counter).toBeVisible();
    const total = Number((await counter.innerText()).split("/")[1]);
    expect(total).toBeGreaterThan(0);

    for (let i = 0; i < total; i++) {
      await page.getByTestId("quiz-option").first().click();
      // Selecting an answer reveals the explanation feedback.
      await expect(page.getByTestId("quiz-feedback")).toBeVisible();
      await page.getByTestId("quiz-next").click();
    }

    const results = page.getByTestId("quiz-results");
    await expect(results).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Session Complete!" })
    ).toBeVisible();
    await expect(results.getByText("Score")).toBeVisible();
  });

  test("the timed mock can be launched from the dashboard", async ({ page }) => {
    await page.goto("/dashboard");
    await page.getByRole("link", { name: /Start Timed Mock Exam/ }).click();
    await expect(page).toHaveURL(/\/exam$/);
    await expect(page.getByText(/^Question \d+\/\d+$/)).toBeVisible();
    // The countdown timer is present and running.
    await expect(page.getByText(/^00:\d{2}:\d{2}$/)).toBeVisible();
  });

  test("an unseeded subject shows a friendly empty state", async ({ page }) => {
    await page.goto("/exam?subject=history");
    await expect(page.getByText(/No questions yet/)).toBeVisible();
    await page.getByRole("link", { name: "Back to Dashboard" }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
  });
});
