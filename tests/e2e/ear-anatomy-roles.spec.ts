import { expect, test } from "@playwright/test";
import { cochlearSectionTitle, earOverviewTitle } from "../../src/learning/earAnatomyEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows the ear cut and the two scales of the cochlea offline", async ({ page, context }, info) => {
  test.setTimeout(80_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=duyu-organlari-kulak"],
    [".cheat-section", "cheatsheets?topic=detail-301"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    const ear = page.locator(selector(earOverviewTitle));
    await ear.getByRole("img").getByText("Oval pencere", { exact: true }).click();
    await expect(ear).toContainText("titreşimin iç kulak sıvılarına aktarılmasında");
    await ear.getByRole("button", { name: "Yuvarlak pencere", exact: true }).press("Enter");
    await expect(ear).toContainText("Sıvı basıncındaki değişimlere uyum sağlar");
    await ear.getByRole("button", { name: "Östaki borusu", exact: true }).press("Enter");
    await expect(ear).toContainText("Orta kulakla yutağı birleştirir");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(earOverviewTitle), figuresOnly: true })).toMatchObject({ issues: [] });

    const cochlea = page.locator(selector(cochlearSectionTitle));
    const drawing = cochlea.getByRole("img");
    await expect(drawing.getByText("Perilenf", { exact: true })).toHaveCount(2);
    await expect(drawing.getByText("Endolenf", { exact: true })).toHaveCount(1);
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(cochlearSectionTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    const next = cochlea.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(drawing).toContainText("Çatı zarı");
    await expect(cochlea).toContainText("Temel zar Korti organını taşır");
    await next.press("Enter");
    await expect(cochlea).toContainText("Aksiyon potansiyelleri duyu nöronunun lifinde taşınır");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(cochlearSectionTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("korti-organi-320.png"));

    const exposure = page.locator(surface).filter({ has: page.getByRole("heading", { name: "Sese maruz kalma süresi önemlidir", exact: true }) });
    await expect(exposure).toContainText("85 dBA");
    await expect(exposure).toContainText(/8 saatlik/);
  }
  expect(learning(await storage(page))).toEqual(before);
});
