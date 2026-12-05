import { expect, test } from "@playwright/test";
import { horseshoeFieldTitle, suspensionExampleTitle, suspensionTitle } from "../../src/learning/horseshoeMagnet";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("U mıknatısında alan ve asılı mıknatısta sapma çevrimdışı aynı varsayımları kullanır", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [surface, route] of [
    [".guide-section", "lesson?id=miknatislar-ve-manyetik-alan"],
    [".cheat-section", "cheatsheets?topic=detail-124"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    const horseshoe = page.locator(scope(horseshoeFieldTitle));
    await expect(horseshoe.getByText("P’de alan aşağı yönlü.", { exact: true })).toBeVisible();
    await horseshoe.getByRole("slider", { name: "Aralığın ortasına uzaklık", exact: true }).press("End");
    await expect(horseshoe.getByText("P aralıktan uzaklaştı. Aynı modelde ok kısaldı.", { exact: true })).toBeVisible();
    await horseshoe.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(horseshoe.getByText("P’de alan yukarı yönlü.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, horseshoe.getByRole("img"), info.outputPath("u-miknatis.png"));
    expect((await page.evaluate(svgLayoutAudit, { scope: scope(horseshoeFieldTitle), figuresOnly: true, explore: true })).issues).toEqual([]);
    const suspended = page.locator(scope(suspensionTitle));
    const slider = suspended.getByRole("slider", { name: "Manyetik sapma", exact: true });
    await expect(suspended.getByText(/coğrafi kuzeyle aynı yönde/)).toBeVisible();
    await slider.press("End");
    await expect(suspended.getByText(/30° doğuya/)).toBeVisible();
    await slider.press("Home");
    await expect(suspended.getByText(/30° batıya/)).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope: scope(suspensionTitle), figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: suspensionExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${suspensionExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByText(/20° doğuya/)).toBeVisible();
    await expect(solution.getByRole("img").getByText("20°", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("manyetik-sapma.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
