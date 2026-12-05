import { expect, test } from "@playwright/test";
import { seriesCellPolarityExampleTitle, seriesCellPolarityTitle } from "../../src/learning/seriesCellPolarity";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("seri piller aynı akımı, ters EMK ise üç ayrı yön durumunu gösterir", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [surface, route] of [
    [".guide-section", "lesson?id=elektrik-akimi"],
    [".cheat-section", "cheatsheets?topic=detail-123"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${seriesCellPolarityTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "Üçüncü pilin EMK’si", exact: true });
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure.getByText(/Net EMK 1,5 V\. İşaretli akım 0,25 A\./)).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByText(/Net EMK 3 V\. İşaretli akım 0,5 A\./)).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByText(/Net EMK 6 V\. İşaretli akım 1 A\./)).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByText("İki yönün EMK değerleri dengelendi.", { exact: true })).toBeVisible();
    await slider.press("ArrowLeft");
    await slider.press("ArrowLeft");
    await expect(figure.getByText("Akım ilk iki pilin desteklediği yönde.", { exact: true })).toBeVisible();
    for (let step = 0; step < 4; step++) await slider.press("ArrowRight");
    await expect(graphic.getByText("−4 V", { exact: true })).toBeVisible();
    await expect(figure.getByText("Akım ters bağlanan üçüncü pilin desteklediği yönde.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, graphic, info.outputPath("ters-uretec.png"));
    await next.press("Enter");
    await expect(figure.getByText("Yol açık. EMK var, devre akımı sıfır.", { exact: true })).toBeVisible();
    await expect(figure.getByText(/Net EMK 3 V\. İşaretli akım 0 A\./)).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: seriesCellPolarityExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${seriesCellPolarityExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByText("Akım ters bağlanan üçüncü pilin desteklediği yönde.", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
