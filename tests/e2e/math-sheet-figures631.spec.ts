import { expect, test } from "@playwright/test";
import { mathStudySheetFigures } from "../../src/learning/mathStudySheetFigures";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("uses nine matching mathematics sheet figures on a small screen and offline", async ({ page, context }, info) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const initial = learning(await storage(page));
  for (const [topic, _lesson, title] of mathStudySheetFigures) {
    await test.step(title, async () => {
      await page.goto(`./#/cheatsheets?topic=${topic}`);
      const selector = `[data-section-figure="${title}"]`;
      const figure = page.locator(`.cheat-section ${selector}`);
      const graphic = figure.getByRole("img");
      await expect(graphic).toBeVisible();
      const before = await figure.innerText();
      const next = figure.getByRole("button", { name: "İleri", exact: true });
      const slider = figure.getByRole("slider");
      if (await next.isVisible()) await next.press("Enter");
      else if (await slider.isVisible()) await slider.press("ArrowRight");
      else await figure.locator("button.sf-pick").first().press("Enter");
      await expect.poll(() => figure.innerText()).not.toBe(before);
      await captureStudyDiagram(page, graphic, info.outputPath(`${topic}.png`));
      expect((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
    });
  }
  expect(learning(await storage(page))).toEqual(initial);
});

test("controls the single existing prime sieve and reloads its exploration state without a learning award", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const initial = learning(await storage(page));
  await page.goto("./#/cheatsheets?topic=topic-tyt-mat-asal-kaynak-032");
  const lab = page.getByRole("region", { name: "Asalları elekle keşfet", exact: true });
  await expect(lab).toHaveCount(1);
  await expect(lab).toBeVisible();
  const controls = lab.getByRole("group", { name: "Elek adımları", exact: true });
  for (const button of ["2’nin katlarını ele", "3’ün katlarını ele", "5’in katlarını ele", "7’nin katlarını ele"]) {
    await controls.getByRole("button", { name: button, exact: true }).press("Enter");
  }
  await expect(controls.getByRole("status")).toHaveText("Elek tamamlandı: 15 asal sayı bulundu.");
  await expect(lab.locator("[data-prime-proven=true]")).toHaveCount(15);
  await expect(lab.locator('[data-number="49"]')).toHaveAttribute("data-eliminated-by", "7");
  await expect(lab.locator('[data-number="1"]')).toHaveAccessibleName("1: ne asal ne bileşik");
  await expect.poll(async () => (await storage(page)).explorations["p032:sieve"]?.stage).toBe(4);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(controls.getByRole("status")).toHaveText("Elek tamamlandı: 15 asal sayı bulundu.");
  expect(learning(await storage(page))).toEqual(initial);
});
