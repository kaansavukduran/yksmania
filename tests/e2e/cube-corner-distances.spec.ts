import { expect, test } from "@playwright/test";
import { cubeCornerExampleTitle, cubeCornerTitle } from "../../src/learning/cubeCornerDistances";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("küp düzeni ve ayrıtı gerçek dersle Kopya Kağıdında değiştirilebilir", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${cubeCornerTitle}"]`;
  const lesson = "tyt-geo-dik-prizmalar-032";
  await page.goto(`./#/lesson?id=${lesson}`);
  const source = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?" });
  const more = source.getByRole("button", { name: /Tümünü göster/ });
  if (await more.isVisible()) await more.click();
  for (const question of [39, 40]) {
    const record = source.locator(".osym-pattern").filter({
      hasText: `2018 AYT · Matematik · ${question}. soru`,
    });
    await expect(record).toHaveCount(1);
    const booklet = record.getByRole("link", { name: "ÖSYM’de soru sayfasını aç (internet)" });
    await expect(booklet).toBeVisible();
    await expect(booklet).toHaveAttribute(
      "href", "https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=36",
    );
  }
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: cubeCornerTitle, exact: true }).click();
  const model = page.locator(selector).first();
  await expect(model).toContainText("Yatay 6, düşey 2, derinlik 2 birim.");
  await expect(model).toContainText("P ile Q arası √44 birim.");
  await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(model).toContainText("Yatay 4, düşey 2, derinlik 4 birim.");
  await expect(model).toContainText("P ile Q arası 6 birim.");
  const length = model.getByRole("slider", { name: "Küp ayrıtı", exact: true });
  await length.press("Home");
  await expect(model).toContainText("P ile Q arası 3 birim.");
  await length.press("End");
  await expect(model).toContainText("P ile Q arası 9 birim.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  const diagram = model.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("uc-kup-320.png") });

  await page.goto(`./#/cheatsheets?topic=topic-${lesson}`);
  const example = page.locator(".worked-example").filter({ hasText: cubeCornerExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();
  await expect(page.getByRole("row").filter({ hasText: "L biçimi" })).toContainText("4 · 2 · 4 birim");
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
