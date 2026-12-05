import { expect, test } from "@playwright/test";
import { animalPhotoSource, magneticAnimalEvidenceTitle, magneticAnimalExampleTitle, magneticAnimals, magnetStudyStages } from "../../src/learning/magneticAnimals";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("altı fotoğraf, lisansları ve yön bulma kanıtları çevrimdışı açılır", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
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
    for (const animal of magneticAnimals) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: animal.title, exact: true }) });
      const photo = section.getByRole("figure", { name: animal.title, exact: true });
      await expect(photo.getByRole("img")).toHaveAccessibleName(animal.alt);
      await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(animal.width);
      await expect(section.getByRole("link", { name: `${animal.author} · Wikimedia Commons · 640 px, yeniden boyutlandırıldı`, exact: true })).toHaveAttribute("href", animalPhotoSource(animal.file, animal.revision));
      await expect(section.getByRole("link", { name: animal.licence[0], exact: true })).toHaveAttribute("href", animal.licence[1]);
      if (animal.key === "stork") {
        await expect(section).toContainText("hangi yön işaretinin kullanıldığını tek başına göstermez");
        const zoom = photo.getByRole("button", { name: `${animal.title}: görseli büyüt`, exact: true });
        await zoom.press("Enter");
        await expect(page.getByRole("dialog", { name: animal.title, exact: true }).getByRole("img")).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(zoom).toBeFocused();
      }
    }
    const scope = `${surface} > figure[data-section-figure="${magneticAnimalEvidenceTitle}"]`;
    const figure = page.locator(scope);
    for (const [index, stage] of magnetStudyStages.entries()) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.getByText(stage.detail, { exact: true })).toBeVisible();
    }
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("kontrollu-karsilastirma.png"));
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: magneticAnimalExampleTitle });
    const solution = example.locator(`figure[data-section-figure="${magneticAnimalEvidenceTitle}"]`);
    await example.locator(":scope > summary").press("Enter");
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
