import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("homepage, project filtering, detail evidence and draft exclusion", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Alikhan",
  );
  await expect(page.locator(".project-card")).toHaveCount(7);
  await page.getByRole("button", { name: "Backend", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(2);
  await page.getByRole("button", { name: "AI / ML", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(3);
  await page.locator('a[href="/projects/household-classification"]').click();
  await expect(
    page.getByRole("heading", { name: "Results", exact: true }),
  ).toBeVisible();
  await expect(page.locator("main")).toContainText("83.3%");
  await expect(page.locator(".detail-image")).toBeVisible();
  await page.goto("/projects/twinturbo");
  await expect(
    page.getByRole("heading", { name: "This path ends here." }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
test("meaningful eye collection, persistence, no duplicate awards and reverse XP", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".eye-count")).toContainText("0 / 12");
  for (const id of [
    "about",
    "education",
    "skills",
    "workflow",
    "projects",
    "achievements",
    "goals",
  ]) {
    await page
      .locator(`#${id}`)
      .evaluate((el) =>
        el.scrollIntoView({ block: "start", behavior: "instant" }),
      );
    await page.waitForTimeout(950);
  }
  await expect(page.locator(".eye-count")).toContainText("12 / 12");
  await page
    .locator("#about")
    .evaluate((el) =>
      el.scrollIntoView({ block: "start", behavior: "instant" }),
    );
  await page.waitForTimeout(950);
  await expect(page.locator(".eye-count")).toContainText("12 / 12");
  await page.reload();
  await expect(page.locator(".eye-count")).toContainText("12 / 12");
  await page.evaluate(() =>
    scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "instant",
    }),
  );
  await expect(
    page.getByRole("progressbar", { name: "World explored" }),
  ).toHaveAttribute("aria-valuenow", "100");
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(
    page.getByRole("progressbar", { name: "World explored" }),
  ).toHaveAttribute("aria-valuenow", "0");
});
test("direct contact reveals twelve-slot portal without recording fake eyes", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#contact");
  await expect(page.locator(".portal-active")).toBeVisible();
  await expect(page.locator(".portal-slot")).toHaveCount(12);
  await expect(page.locator(".eye-count")).toContainText("0 / 12");
  await expect(
    page.locator("#contact").getByRole("button", { name: "Download CV" }),
  ).toBeEnabled();
});
test("CV browser download and endpoint semantics, fail-open without Redis", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const downloadPromise = page.waitForEvent("download");
  await page
    .locator("#contact")
    .getByRole("button", { name: "Download CV" })
    .click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("Alikhan_Nauanov_CV.pdf");
  const response = await request.post("/api/resume", {
    form: { source: "malicious-key-name" },
  });
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toBe("application/pdf");
  expect(response.headers()["cache-control"]).toBe("private, no-store");
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  expect((await request.get("/api/resume")).status()).toBe(405);
  expect((await request.head("/api/resume")).status()).toBe(405);
  expect(
    (
      await request.post("/api/resume", {
        headers: { origin: "https://untrusted.example" },
        form: { source: "direct" },
      })
    ).status(),
  ).toBe(403);
});
test("admin blocks anonymous users and application carries correct source", async ({
  page,
  request,
}) => {
  expect((await request.get("/api/admin/analytics")).status()).toBe(401);
  await page.goto("/admin/analytics");
  await expect(page).toHaveURL(/admin\/login/);
  await expect(
    page.getByRole("heading", { name: "Owner access" }),
  ).toBeVisible();
  await page.goto("/apply/skywhisper-monolotus");
  await expect(page.locator('input[name="source"]').first()).toHaveValue(
    "skywhisper_monolotus",
  );
  expect(
    await page.locator('meta[name="robots"]').getAttribute("content"),
  ).toContain("noindex");
  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).not.toMatch(/playground|admin|apply|twinturbo/);
});
test("playground controls simulate without a resume request", async ({
  page,
}) => {
  let requests = 0;
  page.on("request", (r) => {
    if (r.url().includes("/api/resume")) requests++;
  });
  await page.goto("/playground");
  await page.getByLabel("Resume item").selectOption("book");
  await page
    .getByRole("button", { name: "Activate portal", exact: true })
    .click();
  await expect(page.locator(".portal-active")).toBeVisible();
  await page.getByRole("button", { name: "Simulate download" }).click();
  await expect(page.getByRole("status")).toContainText("No file downloaded");
  await page.getByRole("button", { name: "Reset demo" }).click();
  await expect(page.locator(".portal-active")).toHaveCount(0);
  expect(requests).toBe(0);
});
for (const width of [320, 390, 768, 1440])
  test(`responsive navigation and no horizontal overflow at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    if (width < 761) {
      await page.getByRole("button", { name: "Toggle navigation" }).click();
      await page
        .getByRole("navigation")
        .getByRole("link", { name: "Projects", exact: true })
        .click();
      await expect(
        page.getByRole("button", { name: "Toggle navigation" }),
      ).toHaveAttribute("aria-expanded", "false");
    } else
      await page
        .getByRole("navigation")
        .getByRole("link", { name: "Projects", exact: true })
        .click();
    await expect(page.locator('nav a[href="#projects"]')).toHaveAttribute(
      "aria-current",
      "location",
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  });
test("keyboard entry and WCAG A/AA automated scan", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(result.violations).toEqual([]);
});
