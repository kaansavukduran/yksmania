import { expect, test } from "@playwright/test";
import { prepare, learning, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

for (const [lesson, index, name, expectation] of [
  ["alan-donusumleri", 0, "Tepeyi kaydır, alanı izle", "20 birim²"],
  ["kumeler", 4, "Kesişimi değiştir, birleşimi izle", "= 26"],
] as const)
  test(
    lesson + " · yardım açıldıktan sonra şekli değiştir, soruyu ve kaydı koru",
    async ({ page, context }, info) => {
      test.setTimeout(100000);
      await page.setViewportSize({ width: 320, height: 880 });
      await prepare(page, true);
      await context.setOffline(true);
      await page.goto("./#/lesson?id=" + lesson);
      const button = (name: string) =>
        page.getByRole("button", { name, exact: true });
      await button("Sorulara geç").click();
      for (let i = 0; i < index; i++) {
        await page.locator(".answer-options .answer").first().click();
        await button("Cevabı kontrol et").click();
        await button("Sonraki soru").click();
      }
      const figure = page
        .locator(".question-panel .source-question-figure")
        .first();
      await expect(figure).toBeVisible();
      const stem = await figure.evaluate((el) => el.outerHTML);
      await expect(page.locator(".visual-transfer")).toHaveCount(0);
      await button("İpucu al").press("Enter");
      await expect(
        page.locator(".help-hint-box svg.source-figure-drawing"),
      ).toBeVisible();
      await expect
        .poll(async () => (await storage(page)).draft?.helpLevel)
        .toBe(1);
      await button("Adım adım çözüm").click();
      await button("Tüm adımları aç").press("Enter");
      await expect(
        page.locator(
          ".help-step:not(.help-full-solution) svg.source-figure-drawing",
        ),
      ).toHaveCount(4);
      await page.getByText(name, { exact: true }).press("Enter");
      const lab = page.locator(".visual-transfer");
      const before = learning(await storage(page));
      await lab.getByRole("slider").press("ArrowRight");
      await expect(lab.locator("output")).toContainText(expectation);
      expect(await figure.evaluate((el) => el.outerHTML)).toBe(stem);
      await expect(lab.locator("svg")).toBeVisible();
      expect(
        (await page.evaluate(svgLayoutAudit, { scope: ".visual-transfer" }))
          .issues,
      ).toEqual([]);
      await lab.screenshot({ path: info.outputPath(lesson + ".png") });
      expect(learning(await storage(page))).toEqual(before);
      await page.reload();
      await expect(page.locator(".visual-transfer summary")).toBeVisible();
      await page.locator(".answer-options .answer").first().click();
      await button("Cevabı kontrol et").click();
      await expect
        .poll(
          async () => (await storage(page)).draft?.responses.at(-1)?.assisted,
        )
        .toBe(true);
    },
  );

test("Parantez İsyanı · kayıt başarısızsa yardım gizli, tekrar açılınca yardımlı", async ({
  page,
  context,
}) => {
  await prepare(page);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  await page.goto("./#/academy?id=parantez-isyani");
  await button("İncelemeye geç").click();
  await button("Göreve geç").click();
  await page.evaluate(() => {
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (...args: Parameters<typeof put>) {
      if (this.name === "state") {
        IDBObjectStore.prototype.put = put;
        throw new DOMException("Test", "QuotaExceededError");
      }
      return put.apply(this, args);
    };
  });
  await button("İpucu al").click();
  await expect(page.locator(".story-help [role=alert]")).toBeVisible();
  await expect(page.locator(".story-step")).toHaveCount(0);
  await button("İpucu al").press("Enter");
  await expect(page.locator(".story-equation span")).toHaveText("(6 − 4)");
  const record = async () =>
    (await storage(page)).explorations["academy:parantez-isyani"];
  expect(await record()).toMatchObject({ assisted: true, stage: "challenge" });
  expect((await record()).revealed).toBeUndefined();
  await button("Adım adım çözüm").press("Enter");
  await expect(page.locator(".story-equation span")).toHaveText("2");
  expect((await record()).revealed).toBe(true);
  await button("Sonraki adım").click();
  await expect(page.locator(".story-equation span")).toHaveText("4");
  await button("Önceki adım").click();
  await button("Tüm adımları aç").click();
  await expect(page.locator(".story-equation span")).toHaveText([
    "2",
    "4",
    "8",
    "7",
  ]);
  await button("Yeni soruyla dene").click();
  await button("3").click();
  await expect(page.locator(".story-help [role=status]")).toContainText(
    "Doğru.",
  );
  await page.reload();
  await page.getByRole("radio", { name: "7", exact: true }).check();
  await button("Cevabı kontrol et").click();
  await button("Bölümü bitir").click();
  await expect(
    page.getByText("Hikâye bölümü tamamlandı.", { exact: true }),
  ).toBeVisible();
  await expect(page.locator(".academy-badge")).toHaveCount(0);
  expect(learning(await storage(page))).toEqual(before);
});

for (const [id, clue, answer, final] of [
  ["calisan-kulupler", "İki kulüp", "16", "17"],
  ["bastan-kaymayan-alan", "8 cm", "16", "12 cm²"],
  ["golginin-kayip-kargo-sirasi", "Üretim", "Golgi", "Salgı keseciği"],
] as const) {
  test(
    id + " · çevrimdışı ipucu, üç görsel adım ve yeni soru",
    async ({ page, context }, info) => {
      test.setTimeout(90000);
      await page.setViewportSize({ width: 375, height: 860 });
      await prepare(page);
      await context.setOffline(true);
      const before = learning(await storage(page));
      await page.goto("./#/academy?id=" + id);
      const button = (name: string) =>
        page.getByRole("button", { name, exact: true });
      await button("İncelemeye geç").click();
      await button("Göreve geç").click();
      const help = page.locator(".story-help");
      await button("İpucu al").press("Enter");
      await expect(help.locator("svg")).toBeVisible();
      await expect(help).toContainText(clue);
      await expect(help).not.toContainText(final);
      await button("Adım adım çözüm").click();
      await expect(help.locator(".story-step")).toHaveCount(1);
      await button("Tüm adımları aç").click();
      await expect(help.locator(".story-step svg")).toHaveCount(3);
      await expect(help).toContainText(final);
      await help.screenshot({ path: info.outputPath(id + ".png") });
      await button("Yeni soruyla dene").click();
      await help.getByRole("button", { name: answer, exact: true }).click();
      await expect(help.getByRole("status")).toContainText("Doğru.");
      const after = await storage(page);
      expect(after.explorations["academy:" + id]).toMatchObject({
        assisted: true,
        revealed: true,
      });
      expect(learning(after)).toEqual(before);
    },
  );
}
