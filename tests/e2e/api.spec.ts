import { expect, test } from "@playwright/test";

test("lead API accepts a valid payload in local-preview mode", async ({ request }) => {
  const response = await request.post("/api/lead", {
    data: {
      name: "QA Principal",
      email: "qa@example.com",
      phone: "+1 646 555 0198",
      "agency-size": "6-20 agents",
      "lead-volume": "100-500",
      crm: "HubSpot",
      pain: "Slow response",
      consent: "true"
    }
  });

  expect(response.ok()).toBeTruthy();
  await expect(response).toBeOK();
  const body = await response.json();
  expect(body.ok).toBe(true);
});

test("lead API rejects invalid payloads before webhook delivery", async ({ request }) => {
  const response = await request.post("/api/lead", {
    data: {
      name: "QA Principal",
      email: "not-an-email",
      phone: "",
      "agency-size": "6-20 agents",
      "lead-volume": "100-500",
      pain: "Slow response"
    }
  });

  expect(response.status()).toBe(400);
  const body = await response.json();
  expect(body.ok).toBe(false);
  expect(body.errors).toContain("A valid email is required");
  expect(body.errors).toContain("Phone or WhatsApp is required");
  expect(body.errors).toContain("Consent is required");
});

test("lead API rejects non-object JSON payloads", async ({ request }) => {
  const response = await request.post("/api/lead", {
    data: []
  });

  expect(response.status()).toBe(400);
  const body = await response.json();
  expect(body).toEqual({ ok: false, errors: ["Payload must be an object"] });
});

test("lead API rejects oversized payloads before parsing", async ({ request }) => {
  const response = await request.post("/api/lead", {
    data: {
      name: "QA Principal",
      email: "qa@example.com",
      phone: "+1 646 555 0198",
      "agency-size": "6-20 agents",
      "lead-volume": "100-500",
      crm: "HubSpot",
      pain: "x".repeat(25_000),
      consent: "true"
    }
  });

  expect(response.status()).toBe(413);
  const body = await response.json();
  expect(body).toEqual({ ok: false, error: "Payload too large" });
});
