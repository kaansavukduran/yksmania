import { expect, test } from "@playwright/test";
import { liquidPatchExampleTitle, liquidPatchTitle } from "../../src/learning/liquidPatchPressure";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("üç noktada basınç ve karşılıklı yüzey kuvvetleri çevrimdışı karşılaştırılır", async ({ page, context }, info) => {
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
    const scope = `${surface} > figure[data-section-figure="${liquidPatchTitle}"]`;
    const figure = page.locator(scope);
    for (const given of [
      "K: 0,2 m derinde, 2 kPa. Eş alana 20 N sola.",
      "L: 0,5 m derinde, 5 kPa. Eş alana 50 N sağa.",
      "M: 0,8 m derinde, 8 kPa. Eş alana 80 N aşağı.",
    ]) await expect(figure.getByText(given, { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("uc-derinlik.png"));
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByText("L’nin karşısı: 0,5 m derinde, 5 kPa. Eş alana 50 N sola.", { exact: true })).toBeVisible();
    await figure.getByRole("slider", { name: "Sıvının özkütlesi", exact: true }).press("End");
    await expect(figure.getByText("L’nin karşısı: 0,5 m derinde, 6 kPa. Eş alana 60 N sola.", { exact: true })).toBeVisible();
    await expect(figure.getByText("L: 0,5 m derinde, 6 kPa. Eş alana 60 N sağa.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: liquidPatchExampleTitle });
    const solution = example.locator(`figure[data-section-figure="${liquidPatchTitle}"]`);
    await example.locator(":scope > summary").press("Enter");
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img")).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
