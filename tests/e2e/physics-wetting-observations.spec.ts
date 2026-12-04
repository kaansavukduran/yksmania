import { expect, test } from "@playwright/test";
import { insectDewTitle, tapDropsTitle, wettingAngleTitle, wettingSolutionTitle, woodDropsTitle } from "../../src/learning/mebiWetting";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares contact angles and opens three surface observations offline", async ({ page, context }, info) => {
  test.setTimeout(100_000);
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
    for (const [title, width, height, alt] of [
      [woodDropsTitle, 960, 720, /yuvarlak su damlaları/],
      [tapDropsTitle, 500, 1111, /musluğun altına tutunmuş/],
      [insectDewTitle, 960, 640, /çiy damlalarıyla/],
    ] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => open.getByRole("img").evaluate(el => [(el as HTMLImageElement).naturalWidth, (el as HTMLImageElement).naturalHeight])).toEqual([width, height]);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("img")).toHaveAccessibleName(alt);
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }

    const scope = `${surface} figure[data-section-figure="${wettingAngleTitle}"]`;
    const figure = page.locator(scope);
    for (const [angle, width] of [[50, "4,96"], [90, "3,58"], [130, "2,24"]]) {
      if (angle !== 50) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.getByRole("img").getByText(`${angle}°`, { exact: true })).toBeVisible();
      await expect(figure.getByRole("listitem").filter({ hasText: `12 mm³ damla. Temas açısı ${angle}°, taban genişliği yaklaşık ${width} mm` })).toBeVisible();
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Hangi yüzeyde aynı su damlası daha çok yayılır?" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${wettingSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img")).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("temas-acisi-karsilastirma.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
