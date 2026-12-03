import { expect, test } from "@playwright/test";
import { respirationTransferTitle } from "../../src/learning/respirationTransferEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the two transport paths offline in the lesson, study sheet and Aion story", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const initial = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=solunum-oksijenli-bilanco", ".guide-section"],
    ["cheatsheets?topic=detail-338", ".cheat-section"],
    ["academy?id=mitokondrinin-kayip-giris-kati", ".academy-stage"],
  ]) {
    await page.goto(`./#/${route}`);
    if (surface === ".academy-stage") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-stage summary").filter({ hasText: respirationTransferTitle }).press("Enter");
    }
    const selector = `${surface} figure[data-section-figure="${respirationTransferTitle}"]`;
    const diagram = page.locator(selector);
    const advance = diagram.getByRole("button", { name: "İleri", exact: true });
    await expect(diagram).toContainText("Piruvatın kendi molekülü matrikse ulaşır");
    expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
    await advance.press("Enter");
    await expect(diagram).toContainText("Sitozolik NADH iç zarı geçmez");
    expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
    await advance.press("Enter");
    await expect(diagram).toContainText("İki NADH ayrı havuzlardadır");
    expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram.getByRole("img"), info.outputPath("piruvat-mekik-320.png"));
  }
  expect(learning(await storage(page))).toEqual(initial);
  await page.goto("./#/cheatsheets?topic=detail-338");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.locator(`.cheat-section figure[data-section-figure="${respirationTransferTitle}"]`).getByRole("img")).toBeVisible();
});
