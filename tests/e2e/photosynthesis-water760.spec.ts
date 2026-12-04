import { expect, test } from "@playwright/test";
import { lightCalvinLinkTitle, waterOxidationTitle } from "../../src/learning/photosynthesisWaterEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("tracks the two phases and balances atoms and charge in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=ayt-fotosentez-tepkimeler"],
    [".cheat-section", "cheatsheets?topic=detail-335"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = (title: string) => page.locator(`${surface} figure[data-section-figure="${title}"]`);
    const phases = figure(lightCalvinLinkTitle);
    await expect(phases.getByText(/Tilakoit zarındaki tepkimeler ışık enerjisiyle ATP ve NADPH üretir/)).toBeVisible();
    const next = phases.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(phases.getByText(/Stromada CO₂, trioz fosfat gibi organik ürünlere katılır/)).toBeVisible();
    await next.press("Enter");
    await expect(phases.getByText(/NADP⁺, ışığa bağlı tepkimelerde yeniden kullanılabilir/)).toBeVisible();

    const water = figure(waterOxidationTitle);
    await expect(water.getByText("2 H₂O → 1 O₂ + 4 H⁺ + 4 e⁻", { exact: true })).toBeVisible();
    await water.getByRole("slider", { name: "Oksijen molekülü", exact: true }).press("End");
    await expect(water.getByText("6 H₂O → 3 O₂ + 12 H⁺ + 12 e⁻", { exact: true })).toBeVisible();
    await expect(water.getByText(/6 O ve 12 H atomu bulunur.*net 0 yük/)).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, water.getByRole("img"), info.outputPath("water-oxidation-balance.png"));

    const example = page.locator(".worked-example").filter({ hasText: "Bir oksijen molekülü için suyu say" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${waterOxidationTitle}"]`);
    await expect(solution).toBeHidden();
    if (surface === ".guide-section") await example.getByRole("button", { name: "Çözümün tamamını göster" }).press("Enter");
    else await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(solution.getByText("2 H₂O → 1 O₂ + 4 H⁺ + 4 e⁻", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
