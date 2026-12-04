import { expect, test } from "@playwright/test";
import { rheostatPathExampleTitle, rheostatPathTitle } from "../../src/learning/rheostatPath";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reostanın bağlı ucu aynı sürgü hareketinde akım değişimini tersine çevirir", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${rheostatPathTitle}"]`;
    const figure = page.locator(scope);
    const slider = figure.getByRole("slider", { name: "Sürgünün soldan uzaklığı", exact: true });
    await expect(slider).toHaveValue("4");
    await expect(figure).toContainText("Sağ uç bağlı. Etkin tel 16 cm.");
    await expect(figure).toContainText("Reosta 8 Ω, toplam 12 Ω, akım 1 A.");
    await slider.press("End");
    for (let move = 0; move < 4; move++) await slider.press("ArrowLeft");
    await expect(slider).toHaveValue("16");
    await expect(figure).toContainText("Sağ uç bağlı. Etkin tel 4 cm.");
    await expect(figure).toContainText("Reosta 2 Ω, toplam 6 Ω, akım 2 A.");
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure).toContainText("Sol uç bağlı. Etkin tel 16 cm.");
    await expect(figure).toContainText("Reosta 8 Ω, toplam 12 Ω, akım 1 A.");
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("reosta-sol-uc.png"));
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: rheostatPathExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${rheostatPathExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution).toContainText("Sağ uç bağlı. Etkin tel 4 cm.");
  }
  expect(learning(await storage(page))).toEqual(before);
});
