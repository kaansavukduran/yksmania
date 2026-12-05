import { expect, test } from "@playwright/test";
import { trafficMirrorExample, trafficMirrorPhotoTitle, trafficMirrorSolutionTitle, trafficMirrorTitle } from "../../src/learning/mebiTrafficMirror";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares what a road mirror can show offline in both readers and the solution", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=kuresel-aynalar"],
    [".cheat-section", "cheatsheets?topic=detail-134"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const name = `${trafficMirrorPhotoTitle}: görseli büyüt`;
    const photoSection = page.locator(surface).filter({ has: page.getByRole("button", { name, exact: true }) });
    const photo = photoSection.getByRole("button", { name, exact: true });
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => [img.naturalWidth, img.naturalHeight])).toEqual([960, 640]);
    await expect(photoSection.getByRole("link", { name: "CC BY-SA 4.0", exact: true })).toBeVisible();
    await photo.press("Enter");
    await expect(page.getByRole("dialog", { name: trafficMirrorPhotoTitle, exact: true }).getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(photo).toBeFocused();

    const scope = `${surface} figure[data-section-figure="${trafficMirrorTitle}"]`;
    const figure = page.locator(scope);
    const readout = figure.getByRole("listitem");
    await expect(readout.filter({ hasText: "2,5 m, toplam 5 m" })).toBeVisible();
    await expect(readout.filter({ hasText: "araç görüş alanı dışında" })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(readout.filter({ hasText: "4,25 m, toplam 8,5 m" })).toBeVisible();
    await expect(readout.filter({ hasText: "araç görüş alanında" })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("kavsak-tumsek-ayna.png"));
    await figure.getByRole("slider").press("End");
    await expect(readout.filter({ hasText: "3,45 m, toplam 6,9 m" })).toBeVisible();
    await expect(readout.filter({ hasText: "araç görüş alanı dışında" })).toBeVisible();

    const example = page.locator(".worked-example").filter({ hasText: trafficMirrorExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${trafficMirrorSolutionTitle}"]`);
    await expect(solution).not.toBeVisible();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "araç görüş alanında" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
