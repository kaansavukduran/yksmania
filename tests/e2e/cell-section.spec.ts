import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { learning, storage, prepare } from "./helpers/revisedCourse";
import { cellSectionTitle } from "../../src/learning/cellSection";
import { xp } from "../../src/domain/scheduler";
test.use({ storageState: { cookies: [], origins: [] } });
test("Bakteri ve hayvan hücresinde DNA’nın yerini karşılaştır, kağıdı çevrimdışı aç", async ({
  page,
  context,
}, info) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 375, height: 850 });
  await prepare(page);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto(
    "./#/lesson?id=hucre-organelleri&workshop=" +
      encodeURIComponent(cellSectionTitle),
  );
  const fig = page.locator(".cell-section");
  await expect(fig.getByRole("img")).toHaveCount(2);
  await expect(fig.locator(".cell-pair span")).toHaveText([
    "Çekirdek zarı yok",
    "Çekirdek zarı var",
  ]);
  const button = (name: string) =>
    fig.getByRole("button", { name, exact: true });
  await button("DNA").press("Enter");
  await expect(fig.locator(".cell-pair span")).toHaveText([
    "Nükleoitte",
    "Çekirdekte",
  ]);
  const coil = fig.locator("polyline").first();
  const start = await coil.getAttribute("points");
  await fig.getByRole("slider").first().press("ArrowRight");
  expect(await coil.getAttribute("points")).not.toEqual(start);
  const height = () =>
    coil.evaluate((e) => (e as unknown as SVGGraphicsElement).getBBox().y);
  const y = await height();
  await fig.getByRole("slider").last().press("End");
  expect(y - (await height())).toBeCloseTo(121 * Math.sqrt(1 - 0.62 ** 2), 2);
  await fig
    .locator(".cell-pair")
    .screenshot({ path: info.outputPath("cells.png") });
  await button("Başlangıca dön").press("Enter");
  await expect(coil).toHaveAttribute("points", start!);
  await button("Evet").click();
  await expect(fig).toContainText("turuncu tanecikler");
  await button("Hayır").click();
  await expect(fig).toContainText("Doğru.");
  await expect(fig.locator(".cell-pair span")).toHaveText([
    "Ribozom var",
    "Ribozom var",
  ]);
  const audit = await new AxeBuilder({ page })
    .include(".cell-section")
    .analyze();
  expect(
    audit.violations.filter((x) =>
      ["critical", "serious"].includes(x.impact ?? ""),
    ),
  ).toEqual([]);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto("./#/cheatsheets?topic=detail-11");
  await expect(fig).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(fig.locator(".cell-pair span")).toHaveText([
    "Çekirdek zarı yok",
    "Çekirdek zarı var",
  ]);
  await expect(fig.locator("input,button")).toHaveCount(0);
  await fig
    .locator(".cell-pair")
    .screenshot({ path: info.outputPath("reference.png") });
  expect(await fig.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(
    true,
  );
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});

test("Hücre sorularında isimler çözümde açılır, eski şekil yeni soruya taşınmaz", async ({
  page,
  context,
}, info) => {
  test.setTimeout(100000);
  await page.setViewportSize({ width: 320, height: 870 });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=hucre-organelleri");
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  await button("Tümünü gör").click();
  await button("Sorulara geç").click();
  for (const [i, title, label] of [
    [0, "Zincir nasıl oluşur?", "Ribozom"],
    [1, "Salgı yolunun üç durağı", "Golgi"],
  ] as const) {
    const figure = page
      .locator(".question-panel .source-question-figure")
      .first();
    await expect(figure).toHaveAccessibleName(title);
    await expect(figure).not.toContainText(label);
    await button("İpucu al").click();
    const hint = page.locator(".help-hint-box svg.source-figure-drawing");
    await expect(hint).toBeVisible();
    await expect(hint).not.toContainText(label);
    await button("Adım adım çözüm").click();
    await button("Tüm adımları aç").click();
    const diagrams = page.locator(".help-step svg.source-figure-drawing");
    await expect(diagrams).toHaveCount(4);
    await expect(diagrams.last()).toContainText(label);
    await diagrams
      .last()
      .screenshot({ path: info.outputPath("cell-step" + i + ".png") });
    await page.locator(".answer-options .answer").first().click();
    await button("Cevabı kontrol et").click();
    await expect
      .poll(async () => (await storage(page)).draft?.responses.at(-1)?.assisted)
      .toBe(true);
    if (!i) await button("Sonraki soru").click();
  }
});
