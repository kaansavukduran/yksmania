import { expect, test } from "@playwright/test";
import { proteinSynthesisVisualSupplements, translationInitiationTitle } from "../../src/learning/translationInitiationEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("follows the first tRNA from initiation to elongation in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=ayt-protein-sentezi"],
    [".cheat-section", "cheatsheets?topic=detail-332"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = (title: string) => page.locator(`${surface} figure[data-section-figure="${title}"]`);
    const start = figure(translationInitiationTitle);
    const next = start.getByRole("button", { name: "İleri", exact: true });
    await expect(start.getByText(/Küçük alt birim mRNA üzerinde/)).toBeVisible();
    await expect(start.getByText("Metiyonin", { exact: true })).toHaveCount(0);
    await next.press("Enter");
    await expect(start.getByText("3′ UAC 5′", { exact: true })).toBeVisible();
    await expect(start.getByText(/Bu tRNA P konumundadır/)).toBeVisible();
    await next.press("Enter");
    await expect(start.getByText("A boş", { exact: true })).toBeVisible();
    await expect(start.getByText(/Başlatıcı tRNA P’de kalır/)).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, start.getByRole("img"), info.outputPath("first-trna-in-p.png"));

    for (const { title } of proteinSynthesisVisualSupplements) {
      await expect(figure(title).getByRole("img")).toBeVisible();
    }
    const elongation = figure("A, P ve E bölgeleri");
    await expect(elongation.getByText(/Yeni amino asidi taşıyan tRNA A bölgesindeki kodonla eşleşir/)).toBeVisible();
    const termination = figure("Sonlanma ve ürünün serbest kalması");
    await termination.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(termination.getByText("serbest ürün", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
