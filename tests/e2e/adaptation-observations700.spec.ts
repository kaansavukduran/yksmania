import { expect, test } from "@playwright/test";
import { adaptationEvidenceTitle, aloeWaterStorageTitle, chameleonResponseTitle, waterLilyLeafTitle } from "../../src/learning/adaptationObservations";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("observes plant structures and reversible responses on both offline readers", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=canlilar-ve-cevre", ".guide-section"],
    ["cheatsheets?topic=detail-357", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    for (const [title, width, alt] of [
      [chameleonResponseTitle, 946, /sosyal uyarandan sonra/],
      [waterLilyLeafTitle, 1050, /üst yüzeyleri havayla/i],
      [aloeWaterStorageTitle, 1050, /kalın yeşil yapraklar/],
    ] as const) {
      const open = page.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      const thumb = open.getByRole("img");
      await expect.poll(() => thumb.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(width);
      await expect(thumb).toHaveAccessibleName(alt);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
    const evidence = page.locator(surface).filter({ has: page.getByRole("heading", { name: adaptationEvidenceTitle, exact: true }) }).getByRole("table");
    await expect(evidence.getByRole("rowheader")).toHaveText(["Panter bukalemunu", "Nilüfer", "Aloe"]);
    await expect(evidence.getByRole("cell", { name: /geri dönebilen renk değişimi/ })).toBeVisible();
    const selection = page.locator(`${surface} figure[data-section-figure="Sayı ile sıklığı ayrı tutmak"]`);
    await expect(selection).toContainText("100'ü dirençli");
    await selection.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(selection).toContainText("80/170");
  }
  expect(learning(await storage(page))).toEqual(before);
});
