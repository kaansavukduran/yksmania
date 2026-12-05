import { expect, test } from "@playwright/test";
import { pointShadowSolutionTitle } from "../../src/learning/mebiPointShadow";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("tek noktasal kaynakta dairenin çapı ve 30 cm örneği çevrimdışı görünür", async ({ context, page }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=golge-yari-golge"],
    [".cheat-section", "cheatsheets?topic=detail-132"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} > figure[data-section-figure="Tek noktasal kaynakta sınırlar"]`;
    const figure = page.locator(scope);
    const chart = figure.getByRole("img");
    const distance = figure.getByRole("slider", { name: "a = kaynak–cisim", exact: true });
    await expect(chart.getByText("Tam gölge çapı 8 m", { exact: true })).toBeVisible();
    await distance.press("End");
    await expect(chart.getByText("Tam gölge çapı 2,67 m", { exact: true })).toBeVisible();
    await distance.press("Home");
    await expect(chart.getByText("Tam gölge çapı 16 m", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, chart, info.outputPath("tek-kaynak-tam-golge.png"));

    const example = page.locator(".worked-example").filter({ hasText: "Perde uzaklığını doğru topla" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${pointShadowSolutionTitle}"]`).getByRole("img");
    await expect(solution).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByText("Tam gölge çapı 30 cm", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
