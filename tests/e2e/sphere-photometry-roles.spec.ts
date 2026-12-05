import { expect, test } from "@playwright/test";
import { spherePatchExampleTitle, spherePhotometryTitle } from "../../src/learning/mebiSpherePhotometry";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("küre üzerindeki birim alan ve toplam ışık akısı çevrimdışı ayrı okunur", async ({ context, page }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=isik-bilgisi"],
    [".cheat-section", "cheatsheets?topic=detail-131"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} > figure[data-section-figure="${spherePhotometryTitle}"]`;
    const graph = page.locator(scope);
    const radius = graph.getByRole("slider", { name: "Küre yarıçapı r", exact: true });
    await expect(graph.getByText("1 m² parça · 1 sr · 15 lm.", { exact: true })).toBeVisible();
    await radius.press("ArrowRight");
    await expect(graph.getByText("1 m² parça · 0,25 sr · 3,75 lm.", { exact: true })).toBeVisible();
    await expect(graph.getByText("Yüzeyde 3,75 lx. Bütün kürede 188,5 lm.", { exact: true })).toBeVisible();
    await radius.press("End");
    await expect(graph.getByText("1 m² parça · 0,111 sr · 1,67 lm.", { exact: true })).toBeVisible();
    await expect(graph.getByText("Yüzeyde 1,67 lx. Bütün kürede 188,5 lm.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, graph.getByRole("img"), info.outputPath("kure-akisi.png"));

    const example = page.locator(".worked-example").filter({ hasText: spherePatchExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const answer = example.locator(`figure[data-section-figure="${spherePhotometryTitle}"]`).getByRole("img");
    await expect(answer).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(answer).toBeVisible();
    await expect(example).toContainText("3,75");
  }
  expect(learning(await storage(page))).toEqual(before);
});
