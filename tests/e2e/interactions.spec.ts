import { expect, test } from "@playwright/test";

test("WhatsApp contact opens in a new tab and keeps the local site intact", async ({ page, context }) => {
  await page.goto("/contact");

  const whatsapp = page.getByRole("link", { name: "WhatsApp Veloriq" });
  await expect(whatsapp).toHaveAttribute("target", "_blank");
  await expect(whatsapp).toHaveAttribute("rel", /noreferrer/);

  const popupPromise = context.waitForEvent("page");
  await whatsapp.click();
  const popup = await popupPromise;
  await expect.poll(() => page.url()).toContain("127.0.0.1:3000");
  await popup.close();
});

test("floating side widgets and theme toggle stay disabled", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 900));

  await expect(page.getByRole("button", { name: "Open concierge preview" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Contact Veloriq on WhatsApp" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Toggle dark and light theme" })).toHaveCount(0);
});

test("top navigation opens each page from the top", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 1800));

  const menuButton = page.getByRole("button", { name: "Toggle navigation menu" });
  if (await menuButton.isVisible()) {
    await menuButton.click();
  }

  await page.getByRole("banner").getByRole("link", { name: "Case Studies" }).click();
  await expect(page).toHaveURL(/\/case-studies$/);
  await expect(page.getByRole("heading", { name: /Evidence that better operations/i })).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThanOrEqual(4);
});

test("booking form posts to API and shows right-side success toast", async ({ page }) => {
  await page.goto("/demo-booking");

  await page.getByLabel("Full name").fill("QA Principal");
  await page.getByLabel("Work email").fill("qa@example.com");
  await page.getByLabel("Phone or WhatsApp").fill("+1 646 555 0198");
  await page.getByLabel("Agency size").selectOption({ label: "6-20 agents" });
  await page.getByLabel("Monthly lead volume").selectOption({ label: "100-500" });
  await page.getByLabel("Current CRM").fill("HubSpot");
  await page.getByLabel("Biggest operational bottleneck").fill("Slow lead response and missed follow-up.");
  await page.getByLabel(/I agree to be contacted/).check();
  await page.getByRole("button", { name: /Request Partnership Access/ }).click();

  const toast = page.locator("[data-sonner-toast][data-type='success']");
  await expect(toast).toContainText("Message sent");
  await expect(toast).toContainText("Your access request was received");
});
