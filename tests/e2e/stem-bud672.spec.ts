import { expect, test } from "@playwright/test";
import { axillaryBudTitle, maizeStemCrossTitle, sunflowerStemCrossTitle, twigGrowthTitle } from "../../src/learning/stemBudEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("distinguishes the two kinds of scars and compares stem sections offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [route, surface] of [
    ["lesson?id=ayt-govde-yapisi", ".guide-section"],
    ["cheatsheets?topic=detail-347", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    for (const title of [axillaryBudTitle, maizeStemCrossTitle, sunflowerStemCrossTitle]) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => open.getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(900);
      await open.press("Enter");
      const viewer = page.getByRole("dialog", { name: title, exact: true });
      await expect(viewer.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }

    const figure = page.locator(`${surface} figure[data-section-figure="${twigGrowthTitle}"]`);
    const diagram = figure.locator("svg");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [step, concept] of [
      [1, /Tepe tomurcuğunu koruyan pullar/],
      [2, /İki pul izi halkasının arasında/],
      [3, /Yaprak düşünce düğümde küçük bir iz/],
    ] as const) {
      if (step > 1) await next.press("Enter");
      await expect(figure.getByText(concept)).toBeVisible();
      const withinView = await diagram.evaluate((element) => {
        const frame = element.getBoundingClientRect();
        return [...element.querySelectorAll("text")].every((label) => {
          const box = label.getBoundingClientRect();
          return box.left >= frame.left - 1 && box.right <= frame.right + 1 &&
            box.top >= frame.top - 1 && box.bottom <= frame.bottom + 1;
        });
      });
      expect(withinView).toBe(true);
      if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath(`surgun-${step}-320.png`));
    }
    for (const title of ["Tipik tek çenekli kesitte demetleri izle", "Tipik çift çenekli kesitte halkayı kur"]) {
      await expect(page.locator(`${surface} figure[data-section-figure="${title}"]`)).toBeVisible();
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
