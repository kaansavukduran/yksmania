import { expect, test } from "@playwright/test";
import { reproductiveGlandTableTitle, testisTissueTitle } from "../../src/learning/testisObservation";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("compares the tubule drawing with a human micrograph offline", async ({ page, context }) => {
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
    const tubule = page.locator(`${surface} figure[data-section-figure="Seminifer tüpçükte hücrelerin düzeni"]`);
    await expect(tubule.getByRole("img").getByText("Leydig: tüpçük dışı", { exact: true })).toBeVisible();
    await expect(page.locator(`${surface} figure[data-section-figure="Mayoz I ve II sonunda dört hücre"]`)).toContainText("toplam DNA korunur");
    await expect(page.locator(`${surface} figure[data-section-figure="Taşıma yolunu birleşme noktasından izle"]`).getByRole("img").getByText("Epididimis", { exact: true })).toBeVisible();
    const open = page.getByRole("button", { name: `${testisTissueTitle}: görseli büyüt`, exact: true });
    const thumb = open.getByRole("img");
    await expect.poll(() => thumb.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(800);
    await expect(thumb).toHaveAccessibleName(/açık renkli lümen/i);
    await open.press("Enter");
    await expect(page.getByRole("dialog", { name: testisTissueTitle, exact: true }).getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: reproductiveGlandTableTitle, exact: true }) });
    await expect(section.getByRole("table").getByRole("rowheader")).toHaveText(["Seminal kese", "Prostat", "Bulboüretral bez"]);
  }
  expect(learning(await storage(page))).toEqual(before);
});
