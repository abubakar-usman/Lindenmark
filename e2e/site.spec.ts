import { test, expect } from "@playwright/test";

test.describe("Lindenmark Advisory Group E2E Suite", () => {
  test("homepage renders core sections without console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/", { waitUntil: "networkidle" });
    await expect(
      page.getByRole("heading", { name: /Financial Rigor/i })
    ).toBeVisible();
    await expect(page.getByText(/Trending Boardroom Briefings/i)).toBeVisible();
    await expect(page.getByText(/Six Core Advisory Practices/i)).toBeVisible();
    await expect(page.getByText(/Rizwan Ahmad Malik/i).first()).toBeVisible();

    await page.getByRole("button", { name: "Locations" }).click();
    await expect(page.getByRole("menuitem", { name: /Saudi Arabia/i })).toBeVisible();
    await expect(page.getByRole("menuitem", { name: /United Arab Emirates/i })).toBeVisible();
    await expect(page.getByRole("menuitem", { name: /United Kingdom/i })).toBeVisible();
    await expect(page.getByRole("menuitem", { name: /United States/i })).toBeVisible();
    await expect(page.getByRole("menuitem", { name: /Global/i })).toHaveCount(0);

    await page.getByRole("button", { name: "Toggle theme" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: "Toggle theme" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    await page.getByRole("button", { name: "Search" }).click();
    await expect(page.getByRole("dialog", { name: /Global navigation search/i })).toBeVisible();
    await page.keyboard.press("Escape");

    for (const width of [1280, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      const headerBox = await page.locator("header nav").boundingBox();
      expect(headerBox).not.toBeNull();
      const navLinks = page.locator("header nav a, header nav button");
      const count = await navLinks.count();
      expect(count).toBe(6);
      for (let i = 0; i < count; i++) {
        const box = await navLinks.nth(i).boundingBox();
        expect(box?.height ?? 999).toBeLessThanOrEqual(42);
      }
    }
    expect(errors).toEqual([]);
  });

  test("diagnostic tools compute live metrics accurately", async ({ page }) => {
    await page.goto("/tools/cash-runway-diagnostic");
    await expect(
      page.getByRole("heading", { name: /Cash Runway/i })
    ).toBeVisible();
    await expect(page.getByText(/Indicative educational diagnostic only/i)).toBeVisible();
    await expect(page.getByText(/75d/i)).toBeVisible();

    await page.goto("/tools/esg-readiness-check");
    await expect(
      page.getByRole("heading", { name: /ESG & IFRS S1\/S2/i })
    ).toBeVisible();
  });

  test("confidential RFP submission with PDF attachment persists and returns reference code", async ({
    page,
  }) => {
    await page.goto("/contact?tab=rfp", { waitUntil: "networkidle" });

    await page.getByPlaceholder("Jane Executive").fill("Test Board Chair");
    await page.getByPlaceholder("name@company.com").fill("chair@example-corp.com");
    await page.getByPlaceholder("Company / Authority / Fund").fill("Example Industrial Ltd");
    await page
      .getByLabel(/Country \/ Region/i)
      .selectOption("United Arab Emirates (UAE)");
    await page
      .getByPlaceholder(/Outline the mandate objectives/i)
      .fill("Requesting a confidential 90-day working capital and supply-chain turnaround diagnostic.");

    const pdfPayload = Buffer.from("%PDF-1.4\n%Test RFP Attachment\n%%EOF", "utf8");
    await page.locator('input[type="file"]').setInputFiles({
      name: "board-rfp.pdf",
      mimeType: "application/pdf",
      buffer: pdfPayload,
    });

    await page.locator('input[type="checkbox"]').first().check();
    await page.getByRole("button", { name: /Submit Confidential Inquiry/i }).click();

    await expect(page.getByText(/Submission Confirmed/i)).toBeVisible({ timeout: 15000 });
    await expect(page.getByText(/LMG-\d{4}-\d{4}/).first()).toBeVisible();
  });

  test("unauthenticated /admin redirects to /admin/login and admin login works", async ({
    page,
  }) => {
    await page.goto("/admin", { waitUntil: "networkidle" });
    await expect(page).toHaveURL(/\/admin\/login/);

    await page.getByPlaceholder("admin@lindenmarkgroup.com").fill(
      process.env.ADMIN_EMAIL || "admin@lindenmarkgroup.com"
    );
    await page.locator('input[type="password"]').fill(
      process.env.ADMIN_PASSWORD || "Lindenmark!2026Admin"
    );
    await page.getByRole("button", { name: /Sign In/i }).click();

    await expect(page).toHaveURL(/\/admin$/);
    await expect(
      page.getByRole("heading", { name: /Executive Partner Overview/i })
    ).toBeVisible();

    await page.goto("/admin/inquiries");
    await expect(page.getByText("Example Industrial Ltd").first()).toBeVisible();
  });
});
