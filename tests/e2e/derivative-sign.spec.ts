import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const title = "Türev işaretinden artma ve ekstremumu oku";

test("Yerel tepe, uçtaki mutlak maksimum ve yatay teğet çevrimdışı ayrılır", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=turev-teget");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: title, exact: true }).click();
  const selector = `figure[data-section-figure="${title}"]`;
  const figure = page.locator(selector).first();
  const drawing = figure.getByRole("img");
  await expect(drawing).toHaveAccessibleName(/İç kritik noktalar/);
  await expect(figure).toContainText("f(x) = 2 ve f′(x) = 0.");
  const input = figure.getByRole("slider", { name: "Teğetin değdiği x" });
  await input.press("ArrowLeft");
  await expect(figure).toContainText("Teğetin eğimi pozitif.");
  await input.press("ArrowRight");
  await input.press("ArrowRight");
  await expect(figure).toContainText("Teğetin eğimi negatif.");
  await input.press("End");
  await expect(figure).toContainText("f(x) = 8,125 ve f′(x) = 15,75.");
  await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await drawing.screenshot({ path: info.outputPath("turev-isareti-320.png") });
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await input.press("Home");
  for (let i = 0; i < 6; i++) await input.press("ArrowRight");
  await expect(figure).toContainText("f′(0) = 0. Türev 0’ın iki yanında pozitif");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);

  await page.goto("./#/cheatsheets?topic=detail-476");
  const quick = page.locator(".cheat-section").filter({ has: page.locator(selector) });
  await expect(quick.getByRole("slider")).toBeVisible();
  await expect(quick.getByRole("cell", { name: "8,125", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
