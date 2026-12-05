import { expect, test } from "@playwright/test";
import {
  verticalShadowExampleTitle, verticalShadowTangentTitle, verticalShadowTitle,
} from "../../src/learning/mebiVerticalSourceShadow";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("iki gölge dairesi ve teğetlik çevrimdışı iki okuyucuda görünür", async ({ context, page }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=golge-yari-golge"],
    [".cheat-section", "cheatsheets?topic=detail-132"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} > figure[data-section-figure="${verticalShadowTitle}"]`;
    const graph = page.locator(scope);
    const chart = graph.getByRole("img");
    const halfDistance = graph.getByRole("slider", { name: "Kaynaklar arası yarı uzaklık", exact: true });
    await expect(chart.getByText("Ortak bölgenin yüksekliği 2,2 m.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, chart, info.outputPath("ortusen-golgeler.png"));
    await halfDistance.press("End");
    await expect(chart.getByText("Dairelerin karşılıklı kenarları ayrıldı.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: verticalShadowExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const answer = example.locator(`figure[data-section-figure="${verticalShadowTangentTitle}"]`).getByRole("img");
    await expect(answer).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(answer.getByText("Daireler bir noktada dıştan teğet.", { exact: true })).toBeVisible();
    await expect(example).toContainText("1,92");
  }
  expect(learning(await storage(page))).toEqual(before);
});
