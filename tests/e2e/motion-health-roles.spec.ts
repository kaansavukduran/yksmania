import { expect, test } from "@playwright/test";
import { claviclePhotoTitle, elbowTendonTitle, jointInjuryTitle, movementExamplesTitle, runningObservationTitle, swimmingObservationTitle, tendonAttachmentTitle } from "../../src/learning/motionHealthEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("moves the elbow and examines real musculoskeletal observations offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, muscleRoute, jointRoute] of [
    [".guide-section", "lesson?id=kas-doku", "lesson?id=destek-hareket-kikirdak-eklem"],
    [".cheat-section", "cheatsheets?topic=detail-304", "cheatsheets?topic=detail-303"],
  ]) {
    await page.goto(`./#/${muscleRoute}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    const elbow = page.locator(selector(elbowTendonTitle));
    const slider = elbow.getByRole("slider", { name: /Dirsek bükülme açısı/ });
    const forearm = elbow.getByRole("img").locator("polygon").first();
    const startingPoints = await forearm.getAttribute("points");
    await slider.press("Home");
    await expect(slider).toHaveValue("15");
    await expect(forearm).not.toHaveAttribute("points", startingPoints!);
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(elbowTendonTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    await slider.press("End");
    await expect(slider).toHaveValue("120");
    await expect(elbow.getByRole("img")).toContainText("120°");
    await elbow.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(elbow).toContainText("Triseps dirseği açmaya yardım eder");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(elbowTendonTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, elbow.getByRole("img"), info.outputPath("dirsek-120-320.png"));

    const tendon = page.locator(selector(tendonAttachmentTitle));
    await expect(tendon.getByRole("img")).toContainText("Pazu başı");
    await tendon.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(tendon.getByRole("img")).toContainText("Topuk kemiği");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(tendonAttachmentTitle), figuresOnly: true })).toMatchObject({ issues: [] });

    await page.goto(`./#/${jointRoute}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const section = (title: string) => page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
    const comparison = section(jointInjuryTitle).getByRole("table");
    await expect(comparison.getByRole("rowheader")).toHaveCount(6);
    await expect(comparison.getByRole("row").filter({ hasText: "Burkulma" })).toContainText("bağ gerilir veya yırtılır");

    for (const [title, width, height, licence] of [
      [claviclePhotoTitle, 578, 307, "CC BY-SA 3.0"],
      [movementExamplesTitle, 1000, 750, "Kamu malı"],
      [runningObservationTitle, 1837, 1091, "CC BY-SA 2.0"],
      [swimmingObservationTitle, 2136, 1603, "Kamu malı"],
    ] as const) {
      const figure = section(title);
      const zoom = figure.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => zoom.getByRole("img").evaluate((image: HTMLImageElement) => [image.naturalWidth, image.naturalHeight])).toEqual([width, height]);
      await expect(figure.getByRole("link", { name: licence, exact: true })).toBeVisible();
      await zoom.press("Enter");
      await expect(page.getByRole("dialog", { name: title, exact: true }).getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(zoom).toBeFocused();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
