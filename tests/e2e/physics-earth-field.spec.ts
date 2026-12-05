import { expect, test } from "@playwright/test";
import { atmosphereProtectionTitle, auroraPhotoSource, auroraPhotoTitle, auroraPhotoUsage, earthDynamoTitle, magnetosphereTitle, particleShielding, particleStages } from "../../src/learning/earthFieldEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("manyetosferin üç adımı ve gerçek kutup ışığı fotoğrafı çevrimdışı öğrenilir", async ({ page, context }, info) => {
  test.setTimeout(110_000);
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
    const section = (title: string) => page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
    const scope = (title: string) => `${surface} > figure[data-section-figure="${title}"]`;
    const core = section(earthDynamoTitle).getByRole("img");
    await expect(core.getByText("Katı iç çekirdek", { exact: true })).toBeVisible();
    await expect(core.getByText("Sıvı dış çekirdek", { exact: true })).toBeVisible();
    const magnetosphere = page.locator(scope(magnetosphereTitle));
    for (const [index, stage] of particleStages.entries()) {
      if (index > 0) await magnetosphere.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(magnetosphere.getByText(stage.detail, { exact: true })).toBeVisible();
    }
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, magnetosphere.getByRole("img"), info.outputPath("manyetosfer.png"));
    }
    const photoSection = section(auroraPhotoTitle);
    const photo = photoSection.getByRole("figure", { name: auroraPhotoTitle, exact: true });
    await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(960);
    await expect(photoSection.getByRole("link", { name: /ISS072-E-451060/ })).toHaveAttribute("href", auroraPhotoSource);
    await expect(photoSection.getByRole("link", { name: "NASA görsel kullanım koşulları", exact: true })).toHaveAttribute("href", auroraPhotoUsage);
    const zoom = photo.getByRole("button", { name: `${auroraPhotoTitle}: görseli büyüt`, exact: true });
    await zoom.press("Enter");
    await expect(page.getByRole("dialog", { name: auroraPhotoTitle }).getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(zoom).toBeFocused();
    const shielding = page.locator(scope(atmosphereProtectionTitle));
    await expect(shielding.getByText(particleShielding[0].route, { exact: true })).toBeVisible();
    await shielding.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(shielding.getByText(particleShielding[1].route, { exact: true })).toBeVisible();
    await expect(section(atmosphereProtectionTitle).getByRole("table").getByRole("row")).toHaveCount(3);
    for (const title of [earthDynamoTitle, magnetosphereTitle, atmosphereProtectionTitle]) {
      expect((await page.evaluate(svgLayoutAudit, { scope: scope(title), figuresOnly: true, explore: true })).issues).toEqual([]);
    }
    const example = page.locator(".worked-example").filter({ hasText: "Kutup ışığı varsa manyetik alan koruyor mu?" });
    await example.locator(":scope > summary").press("Enter");
    await expect(example.getByRole("img")).toHaveCount(0);
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(example.locator(`figure[data-section-figure="${magnetosphereTitle}"]`).getByRole("img")).toBeVisible();
    await expect.poll(() => example.getByRole("figure", { name: auroraPhotoTitle, exact: true }).getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(960);
    await expect(example.locator(`figure[data-section-figure="${atmosphereProtectionTitle}"]`).getByRole("img")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
