import { expect, test } from "@playwright/test";
import { prismPeriscopeExample, prismPeriscopeSolutionTitle, prismPeriscopeTitle } from "../../src/learning/mebiPrismPeriscope";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows a periscope ray from above a wall to the eyepiece offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=prizmalar-renkler"],
    [".cheat-section", "cheatsheets?topic=detail-137"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${prismPeriscopeTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const readout = figure.getByRole("listitem");
    await expect(readout.filter({ hasText: "İlk yansımadan sonra ışık tüpte aşağı gider." })).toBeVisible();
    const firstPaths = await drawing.innerHTML();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(readout.filter({ hasText: "İki tam yansıma. Işık göze doğru sağa çıkar." })).toBeVisible();
    const fullPaths = await drawing.innerHTML();
    expect(fullPaths).not.toBe(firstPaths);
    const slider = figure.getByRole("slider", { name: "Üst açıklıkta giriş yüksekliği" });
    await slider.press("End");
    await expect(slider).toHaveValue("3");
    await expect(readout.filter({ hasText: "45° ve 45°" })).toBeVisible();
    expect(await drawing.innerHTML()).not.toBe(fullPaths);
    if (surface === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("periskopun-iki-yansimasi.png"));

    const example = page.locator(".worked-example").filter({ hasText: prismPeriscopeExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${prismPeriscopeSolutionTitle}"]`);
    await expect(solution).not.toBeVisible();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "İki tam yansıma" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
