import { expect, test } from "@playwright/test";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads both charged plates and zero field on the lesson and study sheet offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const initial = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=duzgun-alan-paralel-levhalar", ".guide-section"],
    ["cheatsheets?topic=detail-378", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const trajectorySelector = `${surface} figure[data-section-figure="İlk fiziksel olay hangisi?"]`;
    const trajectory = page.locator(trajectorySelector);
    const acceleration = trajectory.getByRole("slider");
    await acceleration.press("Home");
    await expect(trajectory).toContainText("İlk temas alt levhada");
    for (let value = -10; value <= 10; value++) {
      await expect(acceleration).toHaveValue(String(value));
      const boundary = value < 0 ? "alt" : "üst";
      const expected = Math.abs(value) > 5 ? `İlk temas ${boundary} levhada`
        : Math.abs(value) === 5 ? `Sağ uç ve ${boundary} levha aynı anda`
          : "Sağ uçtan çıkar";
      await expect(trajectory).toContainText(expected);
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: trajectorySelector })).issues, String(value)).toEqual([]);
      if (surface === ".guide-section" && [-10, 0, 5].includes(value)) {
        await captureStudyDiagram(page, trajectory.getByRole("img"), info.outputPath(`ivme-${value}-320.png`));
      }
      if (value < 10) await acceleration.press("ArrowRight");
    }
    const weightSelector = `${surface} figure[data-section-figure="Ağırlığı ekleyince net kuvveti çiz"]`;
    const weights = page.locator(weightSelector);
    const field = weights.getByRole("slider");
    await expect(weights).toContainText("Net kuvvet sıfır");
    await field.press("Home");
    await expect(weights.getByRole("img")).toContainText("E = 0");
    await expect(weights).toContainText("Net kuvvet aşağı yönlü");
    expect.soft((await page.evaluate(svgLayoutAudit, { scope: weightSelector })).issues).toEqual([]);
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, weights.getByRole("img"), info.outputPath("sifir-alan-320.png"));
    }
    await field.press("End");
    await expect(weights).toContainText("Net kuvvet yukarı yönlü");
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.locator(".cheat-section figure[data-section-figure='İlk fiziksel olay hangisi?']").getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(initial);
});
