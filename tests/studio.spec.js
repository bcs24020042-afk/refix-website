import { test, expect } from "@playwright/test";

const base = process.env.REFIX_TEST_URL || "http://127.0.0.1:4198";
test.use({
  launchOptions: { channel: "chrome" },
  viewport: { width: 1440, height: 960 },
  reducedMotion: "reduce",
});

test("all six guides complete, persist, and restore their equipment checks", async ({
  page,
}) => {
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(err.message));
  await page.goto(base);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: test.info().outputPath("desktop.png") });
  const cards = page.locator(".guide-hit");
  await expect(cards).toHaveCount(6);
  for (let i = 0; i < 6; i++) {
    await cards.nth(i).click();
    const dialog = page.getByRole("dialog");
    await dialog
      .getByRole("button", { name: "Save guide", exact: true })
      .click();
    const tool = dialog.getByRole("checkbox").first();
    if (await tool.count()) await tool.check();
    const total = await dialog.locator(".step-nav button").count();
    for (let j = 0; j < total; j++) {
      await expect(dialog.locator(".diagram-caption")).not.toHaveText("");
      await expect(dialog.locator(".step-kicker")).toContainText(
        "STEP " + String(j + 1).padStart(2, "0"),
      );
      await dialog.getByRole("button", { name: "Mark step complete" }).click();
    }
    await expect(dialog.getByRole("status")).toContainText("Repair complete");
    await dialog.getByRole("button", { name: "Close panel" }).click();
  }
  await page.reload();
  await page.getByRole("button", { name: /My Workbench/ }).click();
  await page.getByRole("button", { name: "Completed", exact: true }).click();
  await expect(page.locator(".bench-list button")).toHaveCount(6);
  await page.locator(".bench-list button").first().click();
  await expect(page.locator(".kit input").first()).toBeChecked();
  expect(errors).toEqual([]);
});

test("explorer, layers, filters, diagnosis, menu and mobile layout", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  await page.goto(base);
  await page.getByRole("button", { name: "Expand device explorer" }).click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Open USB-C PORT guide" })
    .click();
  await expect(page.locator(".step-body h3")).toHaveText(
    "Release the USB-C module",
  );
  await page.getByRole("button", { name: "Outer shell", exact: true }).click();
  await page
    .getByRole("button", { name: "Return to active component" })
    .click();
  await page.getByRole("button", { name: "1×", exact: true }).click();
  await expect(page.getByRole("button", { name: "2×" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  await page.getByLabel("Difficulty", { exact: true }).selectOption("Easy");
  await page.getByLabel("Maximum duration").selectOption("15");
  await expect(page.locator(".guide-card")).toHaveCount(2);
  await page.getByRole("searchbox").fill("samsung");
  await expect(page.locator(".guide-card")).toHaveCount(1);
  await page.getByRole("searchbox").fill("unknown");
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.locator(".guide-card")).toHaveCount(6);
  await page.locator(".device-select select").selectOption("Handheld Console");
  await page.getByRole("button", { name: "Overheating" }).click();
  await expect(page.locator(".recommend")).toContainText("Shop");
  await page.getByRole("button", { name: "Open visual guide" }).click();
  await expect(page.locator(".studio-title")).toContainText("Nintendo");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Flip Nylon spudger" }).click();
  await expect(page.locator(".tool-card.flipped")).toContainText("connector");
  await page.setViewportSize({ width: 375, height: 812 });
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Guide library" })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
  await page.locator(".guide-hit").first().click();
  expect(
    await page
      .locator("dialog")
      .evaluate((el) => el.scrollWidth <= el.clientWidth),
  ).toBe(true);
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: "Original model catalog" }).click();
  await expect(
    page.getByRole("dialog", { name: "Device library" }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("motion-enabled explorer and draggable footer work in a fresh session", async ({page}) => {
  const errors = [];
  page.on("pageerror", err => errors.push(err.message));
  page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto(base);
  const eyes = page.locator("header .bot g");
  await expect(eyes).toBeVisible();
  const origin = await eyes.boundingBox();
  await page.mouse.move(1200, 420);
  await expect.poll(async () => (await eyes.boundingBox()).x).toBeGreaterThan(origin.x + 0.5);
  await page.getByRole("button", {name:"Exploded", exact:true}).click();
  await expect(page.getByRole("button", {name:"Assembled", exact:true})).toBeVisible();
  await page.getByRole("button", {name:"Assembled", exact:true}).click();
  await page.locator(".scan-chip").click();
  await expect(page.getByRole("dialog", {name:"Repair studio"})).toBeVisible();
  await page.keyboard.press("Escape");
  const badge = page.locator(".badge-tray span").first();
  await badge.scrollIntoViewIfNeeded();
  const start = await badge.boundingBox();
  await page.mouse.move(start.x + 10, start.y + 10);
  await page.mouse.down();
  await page.mouse.move(start.x + 70, start.y + 20, {steps:10});
  await page.mouse.up();
  await expect.poll(async () => (await badge.boundingBox()).x).toBeGreaterThan(start.x + 10);
  expect(errors).toEqual([]);
});
