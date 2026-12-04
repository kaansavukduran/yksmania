import { expect, test } from "@playwright/test";
import { oxygenTransportTitle } from "../../src/learning/humanAirwayEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows oxygen from alveoli through the left heart to tissue offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=solunum-gaz-tasinmasi"],
    [".cheat-section", "cheatsheets?topic=detail-318"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const table = page.getByRole("region", { name: /Gazı taşımak.*tablosu/ }).getByRole("table");
    await expect(table.getByRole("row", { name: /Hemoglobine bağlı Yaklaşık 97/ })).toBeVisible();
    await expect(table.getByRole("row", { name: /Plazmada çözünmüş Yaklaşık 3/ })).toBeVisible();
    const scope = `${surface} figure[data-section-figure="${oxygenTransportTitle}"]`;
    const model = page.locator(scope);
    const diagram = model.getByRole("img");
    const next = model.getByRole("button", { name: "İleri", exact: true });
    for (const [step, label, sentence] of [
      [0, "Alveol", /alveol havasındaki O₂, kılcal kanın plazmasına geçer/i],
      [1, "Sol karıncık", /Sol karıncık kanı aorta gönderir/],
      [2, "Doku hücresi", /O₂ plazma ve doku sıvısından geçerek hücrelere ulaşır/],
    ] as const) {
      if (step > 0) await next.press("Enter");
      await expect(diagram.getByText(label, { exact: true })).toBeVisible();
      await expect(model.getByText(sentence)).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
      if (step === 1 && surface === ".guide-section") {
        await captureStudyDiagram(page, diagram, info.outputPath("oksijen-sol-kalp-320.png"));
      }
    }
    await expect(next).toBeDisabled();
    await model.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(diagram.getByText("Sol karıncık", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
