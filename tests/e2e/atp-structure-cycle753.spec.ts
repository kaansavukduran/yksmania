import { expect, test } from "@playwright/test";
import { atpCycleTitle, phosphateNumberTitle, substratePhosphateTitle } from "../../src/learning/adenosineCycleEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("follows phosphate count, water and energy directions in both offline ATP readers", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=atp-metabolizma"],
    [".cheat-section", "cheatsheets?topic=detail-283"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = (title: string) => page.locator(`${surface} figure[data-section-figure="${title}"]`);
    const forms = figure(phosphateNumberTitle);
    const next = forms.getByRole("button", { name: "İleri", exact: true });
    await expect(forms.getByText("Adenozin · 0 fosfat", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(forms.getByText("AMP · 1 fosfat", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(forms.getByText("ADP · 2 fosfat", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(forms.getByText("ATP · 3 fosfat", { exact: true })).toBeVisible();
    await expect(forms.getByText(/Fosfatlar arasındaki fosfoanhidrit bağı sayısı 2/)).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, forms.getByRole("img"), info.outputPath("three-phosphates.png"));

    const cycle = figure(atpCycleTitle);
    await expect(cycle.getByText("ATP + H₂O → ADP + Pi", { exact: true })).toBeVisible();
    await expect(cycle.getByText("Hücre işine aktarım", { exact: true })).toBeVisible();
    await cycle.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(cycle.getByText("ADP + Pi → ATP + H₂O", { exact: true })).toBeVisible();
    await expect(cycle.getByText("Enerji girdisi", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, cycle.getByRole("img"), info.outputPath("atp-synthesis-energy.png"));

    const direct = figure(substratePhosphateTitle);
    await expect(direct.getByText("ADP · 2 fosfat", { exact: true })).toBeVisible();
    await direct.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(direct.getByText("ATP · 3 fosfat", { exact: true })).toBeVisible();

    const example = page.locator(".worked-example").filter({ hasText: "Fosfatı ve suyu say" });
    await example.locator(":scope > summary").press("Enter");
    const exampleDiagram = example.locator(`figure[data-section-figure="${atpCycleTitle}"]`);
    await expect(exampleDiagram).toBeHidden();
    if (surface === ".guide-section") {
      await example.getByRole("button", { name: "İlk adımı göster" }).press("Enter");
      await expect(exampleDiagram).toHaveCount(0);
      await example.getByRole("button", { name: "Sonraki adım" }).press("Enter");
    } else {
      await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    }
    await expect(exampleDiagram.getByRole("img")).toBeVisible();
    await exampleDiagram.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(exampleDiagram.getByText("ADP + Pi → ATP + H₂O", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
