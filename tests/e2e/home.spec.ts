import { expect, test } from "@playwright/test";

test("homepage renders hero, command center, aligned live data, and animated conversation", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Veloriq \| Real Estate Revenue Operations/);
  await expect(page.getByRole("heading", { name: /The Operating Layer/i })).toBeVisible();
  await expect(page.getByText("Deal-flow command center")).toBeVisible();
  await expect(page.getByText("Live concierge conversation")).toBeVisible();

  const liveData = page.getByText("Live Data");
  await expect(liveData).toHaveCount(3);
  await expect(page.getByText("1,240").first()).toBeVisible();
  await expect(page.getByText("12.4x").first()).toBeVisible();
  await expect(page.getByText("0x")).toHaveCount(0);

  if (test.info().project.name.includes("desktop")) {
    const boxes = await liveData.evaluateAll((nodes) =>
      nodes.map((node) => node.closest(".glass-panel")?.getBoundingClientRect().top ?? 0)
    );
    expect(Math.max(...boxes) - Math.min(...boxes)).toBeLessThanOrEqual(2);
  }

  await expect(page.getByText(/Relocating to Dubai|Still interested|Can you update/i)).toBeVisible();
  await page.waitForTimeout(1_600);
  await expect(page.getByText(/Veloriq Desk/i).first()).toBeVisible();
});

test("homepage sections and micro-animations mount without console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    const text = message.text();
    const ignoredResourceNoise =
      text.includes("Failed to load resource") &&
      (text.includes("ERR_NETWORK_ACCESS_DENIED") || text.includes("500"));

    if (["error", "warning"].includes(message.type()) && !ignoredResourceNoise) {
      errors.push(text);
    }
  });

  await page.goto("/");
  await page.mouse.wheel(0, 2200);
  await expect(page.getByText("Revenue modules for the moments where deal flow leaks.")).toBeVisible();
  await expect(page.getByText("Respond to New Enquiries in Under 60 Seconds")).toBeVisible();
  await expect(page.getByText("View Case Study Archive")).toBeVisible();
  expect(errors).toEqual([]);
});
