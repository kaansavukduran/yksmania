import { expect, test } from "@playwright/test";
import { electroscopeContactExampleTitle, electroscopeContactTitle } from "../../src/learning/mebiElectroscopeContact";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("eşit sığalı temas sonrası yük ve yaprak açıklığı iki okuyucuda çevrimdışı değişir", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${electroscopeContactTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    await expect(graphic.getByText("+6 nC", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(graphic.getByText("0 nC", { exact: true })).toHaveCount(2);
    const slider = figure.getByRole("slider", { name: /Gelen cismin yükü/ });
    await slider.press("Home");
    await expect(graphic.getByText("−8 nC", { exact: true })).toHaveCount(2);
    await expect(figure.getByRole("listitem").filter({ hasText: /daha çok açılır/ })).toBeVisible();
    await slider.press("ArrowRight");
    await slider.press("ArrowRight");
    await expect(graphic.getByText("−6 nC", { exact: true })).toHaveCount(2);
    await expect(figure.getByRole("listitem").filter({ hasText: /açıklık aynı kalır/ })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: electroscopeContactExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${electroscopeContactExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await solution.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(solution.getByRole("img").getByText("0 nC", { exact: true })).toHaveCount(2);
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("elektroskop.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
