import { expect, test } from "@playwright/test";
import { vectorRelations, vectorRelationsTitle, vectorResultantExample, vectorResultantSolutionTitle, vectorResultantTitle } from "../../src/learning/mebiVectorRelations";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads vector equality and the direction of three sums in both readers offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=fizik-bilimine-giris"],
    [".cheat-section", "cheatsheets?topic=detail-114"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    const comparison = page.locator(selector(vectorRelationsTitle));
    for (const [index, { equation }] of vectorRelations.entries()) {
      if (index) await comparison.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(comparison.getByRole("listitem").filter({ hasText: equation })).toBeVisible();
      await expect(comparison.getByRole("img").locator(".sf-head")).toHaveCount(5);
    }
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(vectorRelationsTitle), figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const sum = page.locator(selector(vectorResultantTitle));
    const sums = ["Bileşke 8 birim sağa.", "Bileşke 2 birim sola.", "Bileşke sıfır, yön oku yok."];
    for (const [index, result] of sums.entries()) {
      if (index) await sum.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(sum.getByRole("listitem").filter({ hasText: result })).toBeVisible();
      await expect(sum.getByRole("img").locator(".sf-head")).toHaveCount(index === 2 ? 2 : 3);
    }
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(vectorResultantTitle), figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    const example = page.locator(".worked-example").filter({ hasText: vectorResultantExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${vectorResultantSolutionTitle}"]`);
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await expect(solution).toHaveCount(0);
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Bileşke 2 N sola." })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("zit-kuvvetler-bileske.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
