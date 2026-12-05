import { expect, test, type Locator } from "@playwright/test";
import { roofTrigTitle, rulerTrigTitle, towerTrigTitle } from "../../src/learning/rightTriangleOgmApplications";
import { captureStudyDiagram, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("changes the source ruler, transmitter and roof models in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const lesson = "tyt-geo-dik-ucgen-031";
  await openCourse(page, { lesson, search: "Dik üçgen", title: "Dik üçgen: Pisagor, özel açılar ve Öklid bağıntıları" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  const forward = (figure: Locator) => figure.getByRole("button", { name: "İleri", exact: true });
  const readout = (figure: Locator) => figure.locator(".sf-readout");
  const selector = (title: string) => `figure[data-section-figure="${title}"]`;
  for (const [reader, route] of [
    [".guide-section", `lesson?id=${lesson}`],
    [".cheat-section", `cheatsheets?topic=topic-${lesson}`],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = (title: string) => `${reader} ${selector(title)}`;
    const ruler = page.locator(scope(rulerTrigTitle));
    await expect(ruler.getByRole("img")).toHaveAccessibleName(/içinde daha küçük DEF/);
    await expect(readout(ruler)).toContainText("x ve y’nin toplamı 90°");
    await expect(readout(ruler)).not.toContainText("12/13");
    await forward(ruler).press("Enter");
    await expect(readout(ruler)).toContainText("tan x = 5/12");
    await forward(ruler).press("Enter");
    await expect(readout(ruler)).toContainText("sin y = BC / AB = 12/13");
    const rulerScale = ruler.getByRole("slider", { name: /Büyük üçgenin ölçeği/ });
    await rulerScale.press("End");
    await expect(rulerScale).toHaveValue("4");
    await expect(readout(ruler)).toContainText("12/13");
    if (reader === ".guide-section") {
      await captureStudyDiagram(page, ruler.getByRole("img"), info.outputPath("cetvel-benzer-ucgenler.png"));
    }

    const tower = page.locator(scope(towerTrigTitle));
    await expect(tower.getByRole("img")).toHaveAccessibleName(/20 metre/);
    await expect(readout(tower)).not.toContainText("16,2");
    await forward(tower).press("Enter");
    await expect(readout(tower)).toContainText("20 · tan 39° ≈ 16,2 m");
    await expect(readout(tower)).toContainText("yaklaşık 16 m");
    const angle = tower.getByRole("slider", { name: /Yerden tele açı/ });
    await angle.press("Home");
    await expect(readout(tower)).toContainText("20 · tan 25° ≈ 9,3 m");

    const roof = page.locator(scope(roofTrigTitle));
    await expect(roof.getByRole("img")).toHaveAccessibleName(/iki dik destek/);
    await expect(readout(roof)).not.toContainText("3/4");
    await forward(roof).press("Enter");
    await expect(readout(roof)).toContainText("6/8 = 3/4");
    const roofBase = roof.getByRole("slider", { name: /Çatının tabanı/ });
    await roofBase.press("Home");
    await expect(readout(roof)).toContainText("BH = HC = 6 m");
    await expect(readout(roof)).toContainText("tan x = AH / BH ≈ 1,333");

    for (const [title, exampleTitle, solution] of [
      [rulerTrigTitle, "Cetvelde öbür açının sinüsünü bul", "sin y = 12/13"],
      [towerTrigTitle, "Telin açısıyla vericiyi ölç", "Yaklaşık 16 m"],
      [roofTrigTitle, "Çatı eğiminin tanjantını bul", "tan x = 3/4"],
    ]) {
      expect(await page.evaluate(svgLayoutAudit, { scope: scope(title), figuresOnly: true, explore: true }))
        .toMatchObject({ issues: [] });
      const example = page.locator(".worked-example").filter({ hasText: exampleTitle });
      await example.locator(":scope > summary").press("Enter");
      if (reader === ".cheat-section") {
        await example.locator(".cheat-solution summary").press("Enter");
      } else {
        await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
      }
      await expect(example.locator(selector(title)).getByRole("img")).toBeVisible();
      await expect(example.locator(".worked-conclusion, .cheat-solution")).toContainText(solution);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
