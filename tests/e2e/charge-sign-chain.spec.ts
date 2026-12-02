import { expect, test } from "@playwright/test";
import { chargeChainExampleTitle, chargeChainTitle } from "../../src/learning/chargeSignChain";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("yük işaretleri tersine çevrilirken iki kuvvetin yönü aynı kalır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=durgun-elektrik");
  const archive = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const more = archive.getByRole("button", { name: /Tümünü göster/ });
  if (await more.isVisible()) await more.click();
  const record = archive.getByRole("listitem").filter({ hasText: /2018 TYT · Fen Bilimleri · 5[.] soru/ });
  await expect(record.locator('a[href="https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=35"]')).toBeVisible();
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: chargeChainTitle, exact: true }).press("Enter");
  const selector = `[data-section-figure="${chargeChainTitle}"]`;
  const model = page.locator(selector).first();
  await expect(model).toContainText("K (+) ve L (+) aynı işaretli.");
  const next = model.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(model).toContainText("L (+) ve M (−) zıt işaretli.");
  await next.press("Enter");
  await expect(model).toContainText("K (+), L (+), M (−).");
  const arrowPaths = await model.locator("svg line").evaluateAll((nodes) => nodes.map((node) =>
    ["x1", "y1", "x2", "y2"].map((key) => node.getAttribute(key)),
  ));
  expect(arrowPaths).toHaveLength(4);
  await model.getByRole("button", { name: "K negatif", exact: true }).press("Enter");
  await expect(model).toContainText("K (−), L (−), M (+).");
  expect(await model.locator("svg line").evaluateAll((nodes) => nodes.map((node) =>
    ["x1", "y1", "x2", "y2"].map((key) => node.getAttribute(key)),
  ))).toEqual(arrowPaths);
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("yük-işaretleri.png"));
  await page.goto("./#/cheatsheets?topic=detail-122");
  const example = page.locator(".worked-example").filter({ hasText: chargeChainExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img").first()).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
