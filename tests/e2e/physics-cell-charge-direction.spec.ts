import { expect, test } from "@playwright/test";
import { dryCellTitle, rechargeableCellTitle, rechargeableExampleTitle } from "../../src/learning/cellChargeDirection";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("kuru pilin kesitini ve akünün şarj yönünü iki okuyucuda çevrimdışı karşılaştırır", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [surface, route] of [
    [".guide-section", "lesson?id=elektrik-akimi"],
    [".cheat-section", "cheatsheets?topic=detail-123"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const cutawayScope = `${surface} figure[data-section-figure="${dryCellTitle}"]`;
    const cutaway = page.locator(cutawayScope);
    const dryPicture = cutaway.getByRole("img");
    await expect(dryPicture.locator("text")).toHaveText(["e⁻", "Grafit · +", "Elektrolit", "Çinko · −"]);
    await expect(cutaway.getByText(/çinko gövde \(−\) anottur/)).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope: cutawayScope, figuresOnly: true })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, dryPicture, info.outputPath("kuru-pil.png"));

    const chargeScope = `${surface} figure[data-section-figure="${rechargeableCellTitle}"]`;
    const figure = page.locator(chargeScope);
    const battery = figure.getByRole("img");
    await expect(battery.getByText("Lamba", { exact: true })).toBeVisible();
    await expect(figure.getByText("Dış akım akünün + ucundan çıkar.", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(battery.getByText("Şarj cihazı", { exact: true })).toBeVisible();
    await expect(figure.getByText("Dış akım akünün + ucuna girer.", { exact: true })).toBeVisible();
    await expect(battery.getByText("+", { exact: true })).toBeVisible();
    await expect(battery.getByText("−", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, battery, info.outputPath("aku-sarj.png"));
    expect((await page.evaluate(svgLayoutAudit, { scope: chargeScope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: rechargeableExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${rechargeableExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByText("Enerji şarj cihazından aküye aktarılır.", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
