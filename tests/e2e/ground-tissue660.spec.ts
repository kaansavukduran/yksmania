import { expect, test } from "@playwright/test";
import { angularCollenchymaPhotoTitle, collenchymaTitle, potatoStarchPhotoTitle } from "../../src/learning/groundTissueEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("inspects licensed storage and support observations next to the collenchyma model", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [route, surface] of [
    ["lesson?id=ayt-temel-doku", ".guide-section"],
    ["cheatsheets?topic=detail-343", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: "Depo parankimasında farklı maddeler", exact: true }) });
    const table = section.getByRole("table");
    await expect(table.getByRole("row", { name: "Patates yumrusu Nişasta", exact: true })).toBeVisible();
    await expect(table.getByRole("row", { name: "Kaktüs gövdesi Su", exact: true })).toBeVisible();

    const selector = `${surface} figure[data-section-figure="${collenchymaTitle}"]`;
    const figure = page.locator(selector);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(figure).toContainText("birleştiği köşelerde çeper daha kalındır");
    await next.press("Enter");
    await expect(figure).toContainText("organ yüzeyine paralel iç ve dış hücre çeperleri");
    expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("levha-320.png"));

    for (const [title, width, licence] of [
      [potatoStarchPhotoTitle, 712, "CC0 1.0"],
      [angularCollenchymaPhotoTitle, 950, "CC BY 4.0"],
    ] as const) {
      const observation = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = observation.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => open.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(width);
      await expect(observation.getByRole("link", { name: licence, exact: true })).toBeVisible();
      await open.press("Enter");
      const viewer = page.getByRole("dialog", { name: title, exact: true });
      await expect(viewer.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
