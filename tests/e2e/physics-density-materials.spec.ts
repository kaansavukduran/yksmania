import { expect, test } from "@playwright/test";
import { aircraftCompositeTitle, coinAlloyTitle, equalVolumeMetalsTitle, preciousMetalsSolutionTitle, wheelAlloyTitle } from "../../src/learning/mebiDensityMaterials";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("uses documented material photographs and the measured mass comparison offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=madde-ozkutle"],
    [".cheat-section", "cheatsheets?topic=detail-115"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    for (const [title, width, height, alt, claim] of [
      [coinAlloyTitle, 738, 734, /Roosevelt/, /2,268 g/],
      [wheelAlloyTitle, 960, 713, /alüminyum alaşım jant/, /özkütle/],
      [aircraftCompositeTitle, 960, 720, /Boeing 787-8/, /%50/],
    ] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect(section).toContainText(claim);
      await expect.poll(() => open.getByRole("img").evaluate(el => [(el as HTMLImageElement).naturalWidth, (el as HTMLImageElement).naturalHeight])).toEqual([width, height]);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("img")).toHaveAccessibleName(alt);
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
    const scope = `${surface} figure[data-section-figure="${equalVolumeMetalsTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure.getByRole("img").getByText("38,6 g", { exact: true })).toBeVisible();
    await expect(figure.getByRole("img").getByText("21 g", { exact: true })).toBeVisible();
    const slider = figure.getByRole("slider", { name: /Ortak hacim/ });
    await slider.press("ArrowRight");
    await expect(figure.getByRole("img").getByText("3 cm³", { exact: true })).toHaveCount(2);
    await expect(figure.getByRole("img").getByText("57,9 g", { exact: true })).toBeVisible();
    await expect(figure.getByRole("img").getByText("31,5 g", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Eşit hacimde hangi metal daha ağır gelir?" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${preciousMetalsSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img")).toBeVisible();
    await expect(example.getByText(/38,6 − 21 = 17,6 g/)).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("altin-gumus-kutle.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
