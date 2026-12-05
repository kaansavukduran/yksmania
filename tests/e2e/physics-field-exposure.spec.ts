import { expect, test } from "@playwright/test";
import { fieldExposureEvidenceTitle, fieldExposureExampleTitle, fieldExposurePhotoLicence, substationPhotoTitle, substationPhotoURL, transmissionPhotoTitle, transmissionPhotoURL } from "../../src/learning/fieldExposureEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("iki gerçek elektrik tesisi fotoğrafı ve kanıt tablosu çevrimdışı açılır", async ({ page, context }) => {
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
    for (const [title, author, location] of [
      [transmissionPhotoTitle, /Foto3821/, transmissionPhotoURL],
      [substationPhotoTitle, /Wikideas1/, substationPhotoURL],
    ] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const photo = section.getByRole("figure", { name: title, exact: true });
      await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(960);
      await expect(section.getByRole("link", { name: author })).toHaveAttribute("href", location);
      await expect(section.getByRole("link", { name: "CC0 1.0", exact: true })).toHaveAttribute("href", fieldExposurePhotoLicence);
      const zoom = photo.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await zoom.press("Enter");
      await expect(page.getByRole("dialog", { name: title, exact: true }).getByRole("img")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(zoom).toBeFocused();
    }
    const evidence = page.locator(surface).filter({ has: page.getByRole("heading", { name: fieldExposureEvidenceTitle, exact: true }) });
    await expect(evidence.getByRole("table").getByRole("row")).toHaveCount(5);
    await expect(evidence).toContainText("Bu gözlemler nedenselliği kanıtlamadı.");
    const example = page.locator(".worked-example").filter({ hasText: fieldExposureExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    await expect(example.getByRole("img")).toHaveCount(0);
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    for (const title of [transmissionPhotoTitle, substationPhotoTitle]) {
      const photo = example.getByRole("figure", { name: title, exact: true });
      await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(960);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
