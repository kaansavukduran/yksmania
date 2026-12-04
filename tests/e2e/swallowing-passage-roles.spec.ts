import { expect, test } from "@playwright/test";
import { esophagusTransitTitle, swallowingPassageTitle } from "../../src/learning/swallowingPassageEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes airway protection, esophageal transit and stomach entry offline", async ({ page, context }, info) => {
  test.setTimeout(95_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=sindirim-agiz-yutak-yemek-borusu"],
    [".cheat-section", "cheatsheets?topic=detail-305"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    const passage = page.locator(selector(swallowingPassageTitle));
    await expect(passage.getByRole("img")).toContainText("Üst sfinkter");
    await expect(passage).toContainText("hava yolu açıktır");
    await expect(passage).toContainText("Üst sfinkter kapalı");
    await passage.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(passage).toContainText("Yumuşak damak yükselir");
    await expect(passage).toContainText("Üst sfinkter açık");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(swallowingPassageTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, passage.getByRole("img"), info.outputPath("yutak-320.png"));
    await passage.getByRole("button", { name: "İleri", exact: true }).click();
    await expect(passage).toContainText("solunuma uygun duruma döner");
    await expect(passage).toContainText("Üst sfinkter kapalı");

    const transit = page.locator(selector(esophagusTransitTitle));
    const slider = transit.getByRole("slider", { name: /Modelde geçen süre/ });
    await slider.press("Home");
    await expect(transit).toContainText("modelde 0 cm ilerleme");
    await expect(transit.getByRole("img")).toContainText("Arka duvar daralır");
    await slider.press("ArrowRight");
    await expect(transit).toContainText("modelde 2 cm ilerleme");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(esophagusTransitTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    await slider.press("End");
    await expect(transit).toContainText("modelde 20 cm ilerleme");
    await expect(transit).toContainText("Alt sfinkter gevşeyince lokma mideye geçti");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(esophagusTransitTitle), figuresOnly: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
