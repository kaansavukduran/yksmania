import { expect, test } from "@playwright/test";
import { hydraulicMachinesTitle } from "../../src/learning/mebiHydraulicMachines";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("makas, forklift ve damper aynı konum kontrolüne gerçek geometriyle yanıt verir", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [surface, route] of [
    [".guide-section", "lesson?id=basinc"],
    [".cheat-section", "cheatsheets?topic=detail-125"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} > figure[data-section-figure="${hydraulicMachinesTitle}"]`;
    const figure = page.locator(scope);
    const control = figure.getByRole("slider", { name: "Düzenek konumu", exact: true });
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure.getByText("Makas kolu 2 m. Yatayla açısı 30°. Tek kat 1 m.", { exact: true })).toBeVisible();
    await control.press("End");
    await expect(figure.getByText("Makas kolu 2 m. Yatayla açısı 60°. Tek kat 1,73 m.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("motosiklet-lifti.png"));
    await next.press("Enter");
    await expect(figure.getByText("3 katın toplam yüksekliği 5,2 m. Kolun yatay açıklığı 1 m.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("makasli-platform.png"));
    await next.press("Enter");
    await expect(figure.getByRole("img").getByText("Kılavuz ray", { exact: true })).toBeVisible();
    await expect(figure.getByText("Taşıyıcı ray boyunca 1,2 m yükseldi. Model, silindiri taşıyıcıya doğrudan bağlı gösteriyor.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("forklift.png"));
    await next.press("Enter");
    await expect(figure.getByRole("img").getByText("Arka mafsal", { exact: true })).toBeVisible();
    await expect(figure.getByText("Kasa yatayla 45° açı yapıyor. Pistonun iki bağlantı noktası arasında 2,67 m var.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("damper.png"));
    await control.press("Home");
    await expect(figure.getByRole("img").getByText("Kasa 0°", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
  }
  expect(learning(await storage(page))).toEqual(before);
});
