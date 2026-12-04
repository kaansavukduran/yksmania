import { expect, test } from "@playwright/test";
import { alzheimerObservationTitle } from "../../src/learning/alzheimerObservationEvidence";
import { myelinComparisonTitle } from "../../src/learning/myelinComparisonEvidence";
import { outdoorMovementTitle } from "../../src/learning/outdoorMovementEvidence";
import { alzheimerProteinLocationsTitle, parkinsonMotorExamplesTitle } from "../../src/learning/nervousSystemSignsEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes damaged myelin and inspects a documented brain photo offline", async ({ page, context }, info) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=sinir-sistemi-css-hastaliklar"],
    [".cheat-section", "cheatsheets?topic=detail-290"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${myelinComparisonTitle}"]`;
    const figure = page.locator(scope);
    await figure.getByRole("button", { name: "Normal boğum", exact: true }).press("Enter");
    await expect(figure).toContainText("küçük aralık aynı yerdedir");
    await figure.getByRole("button", { name: "Miyelin hasarı", exact: true }).press("Enter");
    await expect(figure).toContainText("önceden örtülü alanın bir bölümü açığa çıkmış");
    await expect(figure.getByRole("img")).toContainText("Açıkta kalan bölüm");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("miyelin-karsilastirma-320.png"));

    const movementScope = `${surface} figure[data-section-figure="${parkinsonMotorExamplesTitle}"]`;
    const movement = page.locator(movementScope);
    await expect(movement.getByRole("img")).toContainText("El titremesi");
    await movement.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(movement.getByRole("img")).toContainText("Kısa adımlar");
    expect(await page.evaluate(svgLayoutAudit, { scope: movementScope, figuresOnly: true })).toMatchObject({ issues: [] });

    const proteinScope = `${surface} figure[data-section-figure="${alzheimerProteinLocationsTitle}"]`;
    const proteins = page.locator(proteinScope);
    await expect(proteins.getByRole("img")).toContainText("APP");
    const next = proteins.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(proteins).toContainText("hücreler arasında kümelenebilir");
    await next.press("Enter");
    await expect(proteins).toContainText("Tau yumakları hücre içindedir");
    expect(await page.evaluate(svgLayoutAudit, { scope: proteinScope, figuresOnly: true })).toMatchObject({ issues: [] });

    const photo = page.locator(surface).filter({ has: page.getByRole("heading", { name: alzheimerObservationTitle, exact: true }) });
    const zoom = photo.getByRole("button", { name: `${alzheimerObservationTitle}: görseli büyüt`, exact: true });
    const dimensions = await zoom.getByRole("img").evaluate(img => {
      const image = img as HTMLImageElement;
      return [image.naturalWidth, image.naturalHeight];
    });
    expect(dimensions).toEqual([592, 583]);
    await expect(photo.getByRole("link", { name: "National Institute on Aging · NIH", exact: true })).toHaveAttribute("href", "https://www.flickr.com/photos/nihgov/24239522109/");
    await expect(photo.getByRole("link", { name: "Kamu malı", exact: true })).toHaveAttribute("href", "https://creativecommons.org/publicdomain/mark/1.0/");
    await expect(photo).toContainText("plakları görülmez");
    await zoom.press("Enter");
    const dialog = page.getByRole("dialog", { name: alzheimerObservationTitle, exact: true });
    await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(zoom).toBeFocused();

    const walking = page.locator(surface).filter({ has: page.getByRole("heading", { name: outdoorMovementTitle, exact: true }) });
    const walkingZoom = walking.getByRole("button", { name: `${outdoorMovementTitle}: görseli büyüt`, exact: true });
    await expect.poll(() => walkingZoom.getByRole("img").evaluate(img => (img as HTMLImageElement).naturalWidth)).toBe(1000);
    await expect(walking.getByRole("link", { name: "National Park Service · Denali", exact: true })).toHaveAttribute("href", "https://npgallery.nps.gov/AssetDetail/73f66596-92a4-4fed-a6db-c0499458f8b1");
    await walkingZoom.press("Enter");
    await expect(page.getByRole("dialog", { name: outdoorMovementTitle, exact: true }).getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(walkingZoom).toBeFocused();
  }
  expect(learning(await storage(page))).toEqual(before);
});
