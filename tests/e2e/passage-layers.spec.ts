import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { passageLayersTitle, passages } from "../../src/learning/passageLayers";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("replaces one supporting sentence without changing the purpose of the paragraph offline", async ({ page, context }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=paragrafta-anlatim-bicimleri");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: passageLayersTitle, exact: true }).press("Enter");

  const figure = page.locator(".passage-layers");
  const button = (name: string) => figure.getByRole("button", { name, exact: true });
  const press = (name: string) => button(name).press("Enter");
  const result = figure.getByRole("status");
  const check = button("Seçimlerimi kontrol et");
  const picture = figure.getByRole("img");
  const [ledger, desk] = passages;
  await expect(check).toBeDisabled();
  await expect(result).toBeEmpty();
  await press("Açıklama");
  await press("Örnekleme");
  await expect(check).toBeDisabled();
  await press(ledger.other);
  await expect(picture.locator('[data-highlight="1"]')).toHaveCount(1);
  await check.press("Enter");
  await expect(result).toContainText(ledger.evidenceHint);
  await press(ledger.versions[0].sentence);
  await expect(result).toBeEmpty();
  await expect(picture.locator('[data-highlight="2"]')).toHaveCount(1);
  await expect(figure).not.toContainText(ledger.versions[0].reason);
  await check.press("Enter");
  await expect(result).toContainText(ledger.purpose);
  await expect(result).toContainText(ledger.versions[0].reason);
  await press("Destek cümlesini değiştir");
  await expect(button("Açıklama")).toHaveAttribute("aria-pressed", "true");
  await expect(button("Örnekleme")).toHaveAttribute("aria-pressed", "false");
  await expect(picture.locator("[data-highlight]")).toHaveCount(0);
  await expect(result).toBeEmpty();
  await expect(check).toBeDisabled();
  await press(ledger.versions[1].sentence);
  await press("Tanık gösterme");
  await check.press("Enter");
  await expect(result).toContainText("Görüşüne başvurulan");
  await press("Karşılaştırma");
  await expect(result).toBeEmpty();
  await check.press("Enter");
  await expect(result).toContainText(ledger.versions[1].reason);
  await press("Önceki desteği geri getir");
  await expect(button(ledger.versions[0].sentence)).toBeVisible();
  await expect(check).toBeDisabled();
  await press(desk.title);
  await expect(button("Açıklama")).toHaveAttribute("aria-pressed", "false");
  await expect(result).toBeEmpty();
  await press(desk.versions[0].sentence);
  await press("Tartışma");
  await press("Karşılaştırma");
  await check.press("Enter");
  await expect(result).toContainText(desk.purpose);
  await expect(result).toContainText(desk.versions[0].reason);
  await press("Seçimleri temizle");
  await expect(check).toBeDisabled();
  await expect(result).toBeEmpty();

  const audit = async () => {
    expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    const result = await new AxeBuilder({ page }).include(".passage-layers").analyze();
    expect(result.violations.filter(issue => ["serious", "critical"].includes(issue.impact ?? ""))).toEqual([]);
  };
  await audit();
  await page.goto("./#/cheatsheets?topic=detail-277");
  const sheet = page.locator(".cheat-section .passage-layers");
  await expect(sheet.getByRole("img")).toHaveCount(2);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveCount(2);
  await expect(sheet.getByRole("button")).toHaveCount(0);
  for (const passage of passages) {
    await expect(sheet).toContainText(passage.purpose);
    for (const support of passage.versions) {
      await expect(sheet).toContainText(support.sentence);
      await expect(sheet).toContainText(support.reason);
    }
  }
  await audit();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
