import { expect, test, type Locator } from "@playwright/test";
import { projectionLengthsTitle, twoAreaBasesTitle } from "../../src/learning/rightTriangleAreaProjection";
import { captureStudyDiagram, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("uses the same projected right triangle for two area calculations offline", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const lesson = "tyt-geo-dik-ucgen-031";
  await openCourse(page, { lesson, search: "Dik üçgen", title: "Dik üçgen: Pisagor, özel açılar ve Öklid bağıntıları" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  const forward = (figure: Locator) => figure.getByRole("button", { name: "İleri", exact: true });
  const choose = (title: string) => `figure[data-section-figure="${title}"]`;
  for (const [reader, route] of [
    [".guide-section", `lesson?id=${lesson}`],
    [".cheat-section", `cheatsheets?topic=topic-${lesson}`],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = (title: string) => `${reader} ${choose(title)}`;
    const projected = page.locator(scope(projectionLengthsTitle));
    await expect(projected.locator(".sf-readout")).toContainText("BH = 9 ve HC = 16");
    await expect(projected.getByRole("img").locator("text").filter({ hasText: /^12$/ })).toHaveCount(0);
    await forward(projected).press("Enter");
    await expect(projected.locator(".sf-readout")).toContainText("AH uzunluğu 12 birimdir");
    await forward(projected).press("Enter");
    await expect(projected.locator(".sf-readout")).toContainText("AB 15, AC 20");
    await expect(projected.locator(".sf-readout")).toContainText("Alan 150 birim²");
    if (reader === ".guide-section") {
      await captureStudyDiagram(page, projected.getByRole("img"), info.outputPath("izdusum-9-16.png"));
    }
    const projection = projected.getByRole("slider", { name: /BH uzunluğu/ });
    await projection.press("End");
    await expect(projection).toHaveValue("16");
    await expect(projected.locator(".sf-readout")).toContainText("Alan 256 birim²");
    expect(await page.evaluate(svgLayoutAudit, { scope: scope(projectionLengthsTitle), figuresOnly: true, explore: true }))
      .toMatchObject({ issues: [] });

    const area = page.locator(scope(twoAreaBasesTitle));
    await expect(area.locator(".sf-readout")).toContainText("9 · 12 / 2 = 54 birim²");
    await forward(area).press("Enter");
    await expect(area.locator(".sf-readout")).toContainText("15 · AH / 2 = 54");
    await expect(area.locator(".sf-readout")).toContainText("AH uzunluğu 7,2 birimdir");
    const leg = area.getByRole("slider", { name: /AB uzunluğu/ });
    await leg.press("Home");
    await expect(leg).toHaveValue("5");
    await expect(area.locator(".sf-readout")).toContainText("13 · AH / 2 = 30");
    expect(await page.evaluate(svgLayoutAudit, { scope: scope(twoAreaBasesTitle), figuresOnly: true, explore: true }))
      .toMatchObject({ issues: [] });

    for (const [exampleTitle, figureTitle] of [
      ["İzdüşümlerden bütün kenarlara", projectionLengthsTitle],
      ["Dik kenarlardan hipotenüse ait yüksekliği bul", twoAreaBasesTitle],
    ]) {
      const example = page.locator(".worked-example").filter({ hasText: exampleTitle });
      await example.locator(":scope > summary").press("Enter");
      if (reader === ".cheat-section") {
        await example.locator(".cheat-solution summary").press("Enter");
      } else {
        await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
      }
      await expect(example.locator(choose(figureTitle)).getByRole("img")).toBeVisible();
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
