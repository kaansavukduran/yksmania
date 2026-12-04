import { expect, test } from "@playwright/test";
import { ovarianAnatomyTitle, ovarianRegions, oviductCiliaTitle, oviductJourneyTitle, oviductSectionTitle } from "../../src/learning/oviductAnatomy";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("follows the oocyte to the uterus without confusing cleavage and implantation", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=ureme-kadin-organlar", ".guide-section"],
    ["cheatsheets?topic=detail-322", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const anatomy = page.locator(`${surface} figure[data-section-figure="${ovarianAnatomyTitle}"]`);
    for (const [stage, entry] of ovarianRegions.entries()) {
      await expect(anatomy.getByText(entry.detail, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, anatomy.getByRole("img"), info.outputPath(`anatomi-${stage}-320.png`));
      if (stage < ovarianRegions.length - 1) await anatomy.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    const journey = page.locator(`${surface} figure[data-section-figure="${oviductJourneyTitle}"]`);
    for (let step = 0; step < 3; step++) await journey.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(journey).toContainText("Dört hücreli evre");
    await journey.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    const svg = journey.getByRole("img");
    await expect(svg.getByText("Blastokist boşluğu", { exact: true })).toBeVisible();
    await expect(svg.getByText("İç hücre kitlesi", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath("blastokist-320.png"));
    for (const [title, width, alt] of [
      [oviductSectionTitle, 1020, /mor doku kıvrımı/], [oviductCiliaTitle, 1050, /ince siller/],
    ] as const) {
      const trigger = page.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => trigger.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(width);
      await expect(trigger.getByRole("img")).toHaveAccessibleName(alt);
      await trigger.press("Enter");
      await expect(page.getByRole("dialog", { name: title, exact: true }).getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
