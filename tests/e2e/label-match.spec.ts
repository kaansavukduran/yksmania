import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { labelMatch, labels, labelMatchTitle, signOrder } from "../../src/learning/labelMatch";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("etiket işaretlerini iki aşamada ve çevrimdışı ayırt eder", async ({ page, context }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=kimya-guvenlik");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: labelMatchTitle, exact: true }).press("Enter");
  const lab = page.locator('.label-match[data-mode="explore"]');
  const image = lab.getByRole("img");
  const answer = lab.getByRole("status");
  const key = (name: string) => lab.getByRole("button", { name, exact: true });
  const symbols = new Set<string>();
  for (const [index, id] of signOrder.entries()) {
    const { sign, label, precautions } = labelMatch({ index });
    if (index) await key("Sonraki").press("Enter");
    await expect(image).toHaveAccessibleName("Kap etiketinde " + sign.shape.toLocaleLowerCase("tr-TR") + ".");
    await expect(lab.getByRole("group", { name: "Önlem" })).toHaveCount(0);
    const asset = await image.locator("image").evaluate(async el => {
      const img = new Image();
      img.src = el.getAttribute("href")!;
      await img.decode();
      return { url: img.src, width: img.naturalWidth, height: img.naturalHeight };
    });
    expect([asset.width, asset.height]).toEqual([240, 240]);
    symbols.add(asset.url);
    if (index === 0) {
      await key(labels.GHS03.risk).press("Enter");
      await expect(answer).toContainText("Tekrar bak");
      await expect(lab.getByRole("group", { name: "Önlem" })).toHaveCount(0);
    }
    await key(label.risk).press("Enter");
    await expect(answer).toContainText(sign.meaning);
    if (index === 0) {
      await key(labels[precautions.find(code => code !== id)!].caution).press("Space");
      await expect(answer).toContainText("tekrar oku");
      await expect(answer).not.toContainText("Eşleşti");
    }
    await key(label.caution).press("Enter");
    await expect(answer).toContainText("Eşleşti");
    await expect(answer).toContainText(label.clue);
    expect(await lab.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  }
  expect(symbols.size).toBe(9);
  await key("Başa dön").press("Enter");
  await expect(key("Önceki")).toBeDisabled();
  await expect(lab.getByRole("group", { name: "Önlem" })).toHaveCount(0);
  await page.goto("./#/cheatsheets?topic=detail-142");
  const sheet = page.locator('.cheat-section .label-match[data-mode="paper"]');
  await expect(sheet.getByRole("img")).toHaveCount(2);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveCount(2);
  await expect(sheet).toContainText(labels.GHS02.caution);
  await expect(sheet).toContainText(labels.GHS03.caution);
  await expect(sheet.locator("input, button")).toHaveCount(0);
  expect(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
