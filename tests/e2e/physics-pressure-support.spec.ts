import { expect, test } from "@playwright/test";
import { hollowPressureTitle, prismHeightPressureTitle, upperBrickTitle } from "../../src/learning/pressureSupportAndCut";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("üst yük, silindir kesiti ve yükseklik ayrı basınç ilişkileri olarak çevrimdışı açılır", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [surface, route] of [
    [".guide-section", "lesson?id=basinc"],
    [".cheat-section", "cheatsheets?topic=detail-125"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = (title: string) => `${surface} > figure[data-section-figure="${title}"]`;
    const stack = page.locator(scope(upperBrickTitle));
    for (const [index, contact] of ["dar", "geniş", "dayanaklı"].entries()) {
      if (index > 0) await stack.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(stack.getByText(`L’nin K’ye teması: ${contact}. Zemine 60 N, 0,02 m² ve 3.000 Pa.`, { exact: true })).toBeVisible();
    }
    const cut = page.locator(scope(hollowPressureTitle));
    await expect(cut.getByText("Tam taban: 0,04 m² ve 240 N. Ortalama 6.000 Pa.", { exact: true })).toBeVisible();
    await cut.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(cut.getByText("Halka: 0,03 m² ve 180 N. Çekirdek: 0,01 m² ve 60 N. İkisinde de 6.000 Pa.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, cut.getByRole("img"), info.outputPath("halka-cekirdek.png"));
    await cut.getByRole("slider", { name: "Çekirdeğin tam tabana oranı", exact: true }).press("End");
    await expect(cut.getByText("Halka: 0,016 m² ve 96 N. Çekirdek: 0,024 m² ve 144 N. İkisinde de 6.000 Pa.", { exact: true })).toBeVisible();
    const height = page.locator(scope(prismHeightPressureTitle));
    await expect(height.getByText("Yoğunluk 2.400 kg/m³. Yükseklikler 0,25 ve 0,25 m. Basınçlar 6.000 ve 6.000 Pa.", { exact: true })).toBeVisible();
    await height.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(height.getByText("Yoğunluk 2.400 kg/m³. Yükseklikler 0,25 ve 0,5 m. Basınçlar 6.000 ve 12.000 Pa.", { exact: true })).toBeVisible();
    for (const title of [upperBrickTitle, hollowPressureTitle, prismHeightPressureTitle]) {
      expect((await page.evaluate(svgLayoutAudit, { scope: scope(title), figuresOnly: true, explore: true })).issues).toEqual([]);
    }
    const example = page.locator(".worked-example").filter({ hasText: "İçi çıkarılan silindir daha hafifken basıncı nasıl aynı kalır?" });
    const solution = example.locator(`figure[data-section-figure="${hollowPressureTitle}"]`);
    await example.locator(":scope > summary").press("Enter");
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img")).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
