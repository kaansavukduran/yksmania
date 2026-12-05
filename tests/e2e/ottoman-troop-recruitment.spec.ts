import { expect, test } from "@playwright/test";
import { troopRecruitmentFigureTitle } from "../../src/learning/ottomanAuthorityEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes historical recruitment sources and preparation stages offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-askeri-teskilat"],
    [".cheat-section", "cheatsheets?topic=detail-234"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${reader} figure[data-section-figure="${troopRecruitmentFigureTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    for (const label of ["Seçim", "Dil ve hazırlık", "Acemi Ocağı", "Saray eğitimi", "Saray hizmeti", "Yeniçeri Ocağı", "Öteki ocaklar"]) {
      await expect(drawing.getByText(label, { exact: true })).toBeVisible();
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (reader === ".guide-section") {
      await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
      await drawing.screenshot({ path: info.outputPath("devsirme.png"), animations: "disabled" });
    }
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    for (const label of ["Savaş esirleri", "Beşte bir esası", "Acemi Ocağı"]) {
      await expect(drawing.getByText(label, { exact: true })).toBeVisible();
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (reader === ".guide-section") {
      await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
      await drawing.screenshot({ path: info.outputPath("pencik.png"), animations: "disabled" });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
