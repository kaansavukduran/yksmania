import { expect, test } from "@playwright/test";
import { hormonePathTitle, spermMicrographTitle } from "../../src/learning/spermControlObservation";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("reads the micrograph scale and follows the two feedback paths offline", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=erkek-ureme-organlari", ".guide-section"],
    ["cheatsheets?topic=detail-321", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const sperm = page.locator(`${surface} figure[data-section-figure="Spermin baş, orta bölüm ve kuyruğu"]`);
    await expect(sperm.getByRole("img").getByText("akrozom", { exact: true })).toBeVisible();
    const trigger = page.getByRole("button", { name: `${spermMicrographTitle}: görseli büyüt`, exact: true });
    await expect(trigger.getByRole("img")).toHaveAccessibleName(/22 mikrometre/);
    await expect.poll(() => trigger.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(451);
    await trigger.press("Enter");
    await expect(page.getByRole("dialog", { name: spermMicrographTitle, exact: true }).getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    const feedback = page.locator(`${surface} figure[data-section-figure="İki negatif geri bildirimi ayır"]`);
    await feedback.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(feedback.getByRole("img").getByText("İnhibin", { exact: true })).toBeVisible();
    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: hormonePathTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("rowheader")).toHaveText(["GnRH", "LH", "FSH", "Testosteron", "İnhibin B"]);
    await expect(table.getByRole("cell", { name: /özellikle FSH/i })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
