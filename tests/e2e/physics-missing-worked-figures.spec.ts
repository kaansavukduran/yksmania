import { expect, test } from "@playwright/test";
import { expansionWorkedFigure, expansionWorkedTitle, magnetWorkedFigure, magnetWorkedTitle } from "../../src/learning/foundationPhysicsWorkedExamples";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

for (const [lesson, topic, title, figureTitle, labels] of [
  ["genlesme", "detail-120", expansionWorkedTitle, expansionWorkedFigure, ["İlk boy 2,5 m", "Son boy 2,502 m", "+2 mm"]],
  ["miknatislar-ve-manyetik-alan", "detail-124", magnetWorkedTitle, magnetWorkedFigure, ["N", "S", "S", "N", "Mıknatıs X", "Mıknatıs Y", "Eşit ve zıt kuvvetler"]],
] as const) {
  test(`${title} çizimi ilgili çözüm adımında açılır`, async ({ page, context }, info) => {
    test.setTimeout(100_000);
    await page.setViewportSize({ width: 320, height: 850 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await prepare(page, true);
    await context.setOffline(true);
    const before = learning(await storage(page));
    for (const [surface, route] of [
      [".guide-section", `lesson?id=${lesson}`],
      [".cheat-section", `cheatsheets?topic=${topic}`],
    ]) {
      await page.goto(`./#/${route}`);
      expect((await page.reload())?.fromServiceWorker()).toBe(true);
      const example = page.locator(".worked-example").filter({ hasText: title });
      await expect(example).toHaveCount(1);
      await example.locator(":scope > summary").press("Enter");
      const scope = `figure[data-section-figure="${figureTitle}"]`;
      const solution = example.locator(scope);
      await expect(solution.getByRole("img")).toBeHidden();
      if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
      else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
      const diagram = solution.getByRole("img");
      await expect(diagram.locator("text")).toHaveText([...labels]);
      expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
      if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath(`${lesson}.png`));
    }
    expect(learning(await storage(page))).toEqual(before);
  });
}
