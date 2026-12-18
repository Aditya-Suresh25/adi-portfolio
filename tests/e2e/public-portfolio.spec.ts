import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("public page introduces the owner and exposes confirmed contact links", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Aditya Suresh");
  await expect(page.getByRole("link", { name: "GitHub", exact: true }).first()).toHaveAttribute("href", "https://github.com/Aditya-Suresh25");
  await expect(page.getByRole("link", { name: /adityasuresh688@gmail.com/i })).toHaveAttribute("href", "mailto:adityasuresh688@gmail.com");
  await expect(page.getByRole("link", { name: /admin/i })).toHaveCount(0);
});

test("mobile navigation opens, navigates and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Open navigation" });
  await menu.click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Open navigation" })).toBeFocused();
});

test("anonymous users cannot access admin projects", async ({ page }) => {
  await page.goto("/admin/projects");
  await expect(page).toHaveURL(/\/admin\/login/);
});

test("home page has no serious automated accessibility violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(results.violations.filter((item) => item.impact === "critical" || item.impact === "serious")).toEqual([]);
});
