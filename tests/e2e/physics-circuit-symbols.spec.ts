import { expect, test } from "@playwright/test";
import { circuitSwitchExampleTitle, circuitSymbolsTitle } from "../../src/learning/circuitSymbolGuide";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("on kaynak simgesi iki okuyucuda açılır ve anahtar çözümü çizimle gösterilir", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  const names = ["İletken tel", "Kapalı anahtar", "Açık anahtar", "Ampul", "Pil", "Direnç", "Reosta", "Ampermetre", "Voltmetre", "Batarya"];
  for (const [surface, route] of [
    [".guide-section", "lesson?id=elektrik-akimi"],
    [".cheat-section", "cheatsheets?topic=detail-123"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${circuitSymbolsTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [index, name] of names.entries()) {
      if (index > 0) await next.press("Enter");
      await expect(graphic.getByText(name, { exact: true })).toBeVisible();
      if (name === "Ampermetre") await expect(graphic.getByText("A", { exact: true })).toBeVisible();
      if (name === "Voltmetre") await expect(graphic.getByText("V", { exact: true })).toBeVisible();
    }
    await expect(next).toBeDisabled();
    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: circuitSymbolsTitle, exact: true }) });
    await expect(table.getByRole("row")).toHaveCount(11);
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: circuitSwitchExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${circuitSwitchExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "İki temas ucu ayrı, kol yukarıda" })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("acik-anahtar.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
