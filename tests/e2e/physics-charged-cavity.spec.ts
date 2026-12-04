import { expect, test } from "@playwright/test";
import { conductingCavityExampleTitle, conductingCavityTitle } from "../../src/learning/chargedCavity";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("yalıtılmış boşluğun iki yüzeyindeki yükler iki okuyucuda çevrimdışı izlenir", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=durgun-elektrik"],
    [".cheat-section", "cheatsheets?topic=detail-122"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${conductingCavityTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(graphic.getByText("İç yüzey 0 nC", { exact: true })).toBeVisible();
    await expect(graphic.getByText("Dış yüzey 0 nC", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(graphic.getByText("İç yüzey −3 nC", { exact: true })).toBeVisible();
    await expect(graphic.getByText("Dış yüzey +3 nC", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "Kabuğun net yükü 0 nC." })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, graphic, info.outputPath("iletken-bosluk.png"));
    }
    await figure.getByRole("button", { name: "−3 nC cisim", exact: true }).press("Enter");
    await expect(graphic.getByText("İç yüzey +3 nC", { exact: true })).toBeVisible();
    await expect(graphic.getByText("Dış yüzey −3 nC", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(graphic.getByText("İç yüzey 0 nC", { exact: true })).toBeVisible();
    await expect(graphic.getByText("Dış yüzey −3 nC", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "Kabuğun net yükü −3 nC." })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: conductingCavityExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${conductingCavityExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img").getByText("İç yüzey 0 nC", { exact: true })).toBeVisible();
    await expect(solution.getByRole("img").getByText("Dış yüzey +3 nC", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
