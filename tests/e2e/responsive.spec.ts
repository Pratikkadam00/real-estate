import { expect, test } from "@playwright/test";

const routes = ["/", "/services", "/case-studies", "/about", "/contact", "/demo-booking", "/privacy", "/insights"];

for (const route of routes) {
  test(`route ${route} renders without horizontal overflow`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("body")).toBeVisible();

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
}

test("mobile menu opens and CTA text stays inside its button", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await page.getByRole("button", { name: "Toggle navigation menu" }).click();
  const cta = page.getByRole("banner").getByRole("link", { name: /Inquire for Partnership/ });
  await expect(cta).toBeVisible();

  const box = await cta.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.x + box!.width).toBeLessThanOrEqual(390);
});

test("case-study archive CTA is responsive and does not overflow on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByText("View Case Study Archive").scrollIntoViewIfNeeded();

  const cta = page.getByRole("link", { name: /View Case Study Archive/ });
  await expect(cta).toBeVisible();
  const box = await cta.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(390);
});
