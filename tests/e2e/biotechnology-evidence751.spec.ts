import { expect, test } from "@playwright/test";
import { biotechnologyEthicsTitle, biotechnologyProductsTitle, biohazardSymbolTitle } from "../../src/learning/biotechnologyUsesEvidence";
import { dollyContributionTitle, dollyHistoricalSource } from "../../src/learning/dollyEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("reads Dolly's three contributions and a hazard label offline", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=ayt-biyoteknoloji"],
    [".cheat-section", "cheatsheets?topic=detail-333"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const section = (title: string) => page.locator(surface).filter({
      has: page.getByRole("heading", { name: title, exact: true }),
    });
    const dolly = section(dollyContributionTitle);
    const diagram = dolly.getByRole("img", { name: /Finn Dorset/ });
    await expect(diagram).toBeVisible();
    await expect(dolly.getByRole("rowheader", { name: /Scottish Blackface.*taşıyıcı/ })).toBeVisible();
    await expect(dolly.getByRole("link", { name: dollyHistoricalSource.label })).toHaveAttribute("href", dollyHistoricalSource.url);
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("dolly-contributions.png"));
    await expect(section(biotechnologyProductsTitle).getByRole("rowheader", { name: "İnterferon" })).toBeVisible();
    await expect(section(biotechnologyEthicsTitle).getByRole("rowheader", { name: "Genetik danışmanlık" })).toBeVisible();

    const warning = section(biohazardSymbolTitle);
    const image = warning.getByRole("img", { name: /Ortadaki halkayı çevreleyen/ });
    await expect(image).toBeVisible();
    expect(await image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
    const open = warning.getByRole("button", { name: /görseli büyüt/ });
    await open.press("Enter");
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();
  }
  expect(learning(await storage(page))).toEqual(before);
});
