import { expect, test } from "@playwright/test";
import { buttercupRootCrossTitle, maizeRootCrossTitle } from "../../src/learning/rootCrossSectionEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("compares root specimens and labeled sections offline without writing progress", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=bitki-kok-anatomisi", ".guide-section"],
    ["cheatsheets?topic=detail-346", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    for (const [title, specimen] of [[maizeRootCrossTitle, "misir"], [buttercupRootCrossTitle, "dugun-cicegi"]]) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const opener = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      const photo = opener.getByRole("img");
      await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(970);
      await expect(section.getByRole("link", { name: "CC0 1.0", exact: true })).toBeVisible();
      await opener.press("Enter");
      const viewer = page.getByRole("dialog", { name: title, exact: true });
      await expect(viewer.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await viewer.screenshot({ path: info.outputPath(`kok-kesiti-${specimen}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(opener).toBeFocused();
    }
    for (const title of ["Dıştan içe katmanları sırala", "Tek ve çift çenekli tipik kök kesitlerini karşılaştır"]) {
      await expect(page.locator(`${surface} figure[data-section-figure="${title}"]`)).toBeVisible();
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
