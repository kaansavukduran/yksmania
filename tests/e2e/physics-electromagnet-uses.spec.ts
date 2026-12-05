import { expect, test } from "@playwright/test";
import { bellCycleTitle, bellPhases, electromagneticConversionTitle, electromagnetUses, electromagnetUsesTitle } from "../../src/learning/electromagnetUses";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("altı elektromıknatıs uygulaması ve zil çevrimi çevrimdışı karşılaştırılır", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 870 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [surface, route] of [
    [".guide-section", "lesson?id=miknatislar-ve-manyetik-alan"],
    [".cheat-section", "cheatsheets?topic=detail-124"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = (title: string) => `${surface} > figure[data-section-figure="${title}"], ${surface} > div > figure[data-section-figure="${title}"]`;
    const lessons = page.locator(scope(electromagnetUsesTitle));
    const table = page.getByRole("table").filter({ has: page.getByRole("row", { name: /Dinamik mikrofon Ses dalgası Elektrik sinyali/ }) });
    await expect(table.getByRole("row")).toHaveCount(7);
    for (const [index, item] of electromagnetUses.entries()) {
      if (index > 0) await lessons.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(lessons.getByText(`${item.step}. Çıkış: ${item.output}.`, { exact: true })).toBeVisible();
      await expect(table.getByRole("row").filter({ hasText: item.name })).toContainText(item.output);
    }
    const audio = page.locator(scope(electromagneticConversionTitle));
    await expect(audio.getByRole("img").getByText("Elektrik sinyalinden sese", { exact: true })).toBeVisible();
    await audio.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(audio.getByRole("img").getByText("Sesten elektrik sinyaline", { exact: true })).toBeVisible();
    const bell = page.locator(scope(bellCycleTitle));
    for (const [index, phase] of bellPhases.entries()) {
      if (index > 0) await bell.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(bell.getByRole("img").getByText(phase.contactClosed ? "Kontak kapalı" : "Kontak açık", { exact: true })).toBeVisible();
      await expect(bell.getByText(phase.detail, { exact: true })).toBeVisible();
      if (index === 1 && surface === ".guide-section") await captureStudyDiagram(page, bell.getByRole("img"), info.outputPath("zil-kontak-acik.png"));
    }
    const example = page.locator(".worked-example").filter({ hasText: "Zil düğmesi basılıyken neden vuruş tekrarlanır?" });
    const solution = example.locator(`figure[data-section-figure="${bellCycleTitle}"]`);
    await example.locator(":scope > summary").press("Enter");
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img").getByText("Bobinde akım var", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope: scope(bellCycleTitle), figuresOnly: true, explore: true })).issues).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
