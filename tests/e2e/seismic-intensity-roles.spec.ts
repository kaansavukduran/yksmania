import { expect, test } from "@playwright/test";
import { seismicIntensityExampleTitle, seismicIntensityTitle } from "../../src/learning/mebiSeismicIntensity";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("aynı depremde yerel şiddet sınıfları iki çevrimdışı okuyucuda karşılaştırılır", async ({ context, page }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=ses-deprem-dalgalari"],
    [".cheat-section", "cheatsheets?topic=detail-130"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} > figure[data-section-figure="${seismicIntensityTitle}"]`;
    const graph = page.locator(scope);
    const diagram = graph.getByRole("img");
    await expect(diagram.getByText("Pazarcık · Mw 7,8", { exact: true })).toBeVisible();
    await expect(graph.getByText("Adana · VI · Güçlü.", { exact: true })).toBeVisible();
    const next = graph.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(graph.getByText("Gaziantep · VII · Çok güçlü.", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(graph.getByText("Antakya · IX · Çok şiddetli.", { exact: true })).toBeVisible();
    await expect(diagram.getByText("Pazarcık · Mw 7,8", { exact: true })).toBeVisible();
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: seismicIntensityTitle, exact: true }) });
    await expect(section.getByRole("row").filter({ hasText: "Antakya" })).toContainText("IX");
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("yerel-siddet.png"));

    const example = page.locator(".worked-example").filter({ hasText: seismicIntensityExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const answer = example.locator(`figure[data-section-figure="${seismicIntensityTitle}"]`).getByRole("img");
    await expect(answer).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(answer).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
