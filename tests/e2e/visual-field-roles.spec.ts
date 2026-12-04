import { expect, test } from "@playwright/test";
import { astigmatismTitle, eyeRefractionTitle, visualFieldsTitle } from "../../src/learning/visualFieldEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows both visual fields and compares refraction in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(80_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=duyu-organlari-goz"],
    [".cheat-section", "cheatsheets?topic=detail-300"],
  ]) {
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const field = page.locator(selector(visualFieldsTitle));
    await expect(field).toContainText("Sol görme alanı iki gözün sağ yarı retinasına düşer");
    await expect(field).toContainText("İki yol sağ görme korteksine ulaşır");
    await field.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(field).toContainText("Sağ gözün burun tarafındaki lifler çaprazlanır");
    await expect(field).toContainText("İki yol sol görme korteksine ulaşır");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(visualFieldsTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, field.getByRole("img"), info.outputPath("sag-gorme-alani-320.png"));

    const astigmatism = page.locator(selector(astigmatismTitle));
    await expect(astigmatism.getByRole("img")).toContainText("Yatay doğrultu");
    await expect(astigmatism).toContainText("yatay doğrultunun odağı retina önünde");
    await astigmatism.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(astigmatism).toContainText("iki doğrultunun odağını retina düzleminde birleştirir");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(astigmatismTitle), figuresOnly: true })).toMatchObject({ issues: [] });

    const refraction = page.locator(selector(eyeRefractionTitle));
    await refraction.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(refraction).toContainText("ÖNÜNDE");
    const cones = page.locator(surface).filter({ has: page.getByRole("heading", { name: "Koni türleri ve renk görme farklılıkları", exact: true }) });
    await expect(cones).toContainText(/renk görme farklılıkları|Renk görmenin başka/);
  }
  expect(learning(await storage(page))).toEqual(before);
});
