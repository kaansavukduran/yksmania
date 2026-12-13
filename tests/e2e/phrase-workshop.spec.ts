import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { adjectivePhraseTitle, exercises, nounPhraseTitle } from "../../src/learning/phraseWorkshop";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

for (const [topic, id, sheetId, title] of [
  ["noun", "isimler-isim-tamlamasi", "detail-252", nounPhraseTitle],
  ["adjective", "sifatlar", "detail-253", adjectivePhraseTitle],
] as const) {
  test(`${id} changes the illustrated referent and keeps practice offline without XP`, async ({ page, context }) => {
    test.setTimeout(100_000);
    await page.setViewportSize({ width: 320, height: 900 });
    await prepare(page, true);
    const before = await storage(page);
    await context.setOffline(true);
    await page.goto("./#/lesson?id=" + id);
    await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
    const contents = page.locator(".guide-contents details");
    if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
    await contents.getByRole("button", { name: title, exact: true }).press("Enter");

    const scene = page.locator(".phrase-workshop");
    const button = (name: string) => scene.getByRole("button", { name, exact: true });
    const press = (name: string) => button(name).press("Enter");
    const words = scene.locator(".phrase-words");
    const paint = scene.locator("[data-blue]");
    const lidX = () => scene.locator(".phrase-cover").evaluate(el => {
      const matrix = (el as SVGGElement).getCTM()!;
      return Math.round(matrix.e / matrix.a);
    });
    const fits = async () => {
      expect(await scene.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    };
    await expect(words).toHaveText(topic === "noun" ? "kutunun mavi kapağı" : "mavi kutunun kapağı");
    await expect(paint).toHaveAttribute("data-blue", topic === "noun" ? "lid" : "box");
    await expect.poll(lidX).toBe(90);
    await press("Sepetin");
    await expect.poll(lidX).toBe(270);
    await expect(scene).toContainText("sepet-in → kapağ-ı");
    await press("Sepetin önüne");
    await expect(words).toHaveText("mavi sepetin kapağı");
    await expect(words.locator("u")).toHaveText("sepetin");
    await expect(paint).toHaveAttribute("data-blue", "basket");
    await expect(scene.getByRole("img")).toHaveAccessibleName(/Kapağın rengi bu söz grubundan anlaşılamaz/);
    await press("Kapağın önüne");
    await expect(words).toHaveText("sepetin mavi kapağı");
    await expect(words.locator("u")).toHaveText("kapağı");
    await expect(paint).toHaveAttribute("data-blue", "lid");
    await expect(scene.getByRole("img")).toHaveAccessibleName(/Sepetin rengi bu söz grubundan anlaşılamaz/);
    await expect.poll(lidX).toBe(270);
    await press("Kutunun");
    await expect.poll(lidX).toBe(90);
    await expect(words).toHaveText("kutunun mavi kapağı");

    const status = scene.getByRole("status");
    const check = button("Yanıtımı kontrol et");
    const { options, correct } = exercises[topic];
    await expect(check).toBeDisabled();
    await expect(status).toBeEmpty();
    await press(options[0].text);
    await expect(status).toBeEmpty();
    await check.press("Enter");
    await expect(status).toContainText(options[0].reason);
    await press(options[correct].text);
    await expect(status).toBeEmpty();
    await expect(scene).not.toContainText(options[correct].reason);
    await check.press("Enter");
    await expect(status).toContainText("Doğru. " + options[correct].reason);
    await fits();
    await press(options[0].text);
    await expect(status).toBeEmpty();

    await page.goto("./#/cheatsheets?topic=" + sheetId);
    const sheet = page.locator(".cheat-section .phrase-workshop");
    await expect(sheet.getByRole("img")).toHaveCount(2);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(sheet.getByRole("img")).toHaveCount(2);
    await expect(sheet.getByRole("button")).toHaveCount(0);
    await expect(sheet.locator(".phrase-words")).toHaveText([
      "kutunun mavi kapağı", topic === "noun" ? "sepetin mavi kapağı" : "mavi kutunun kapağı",
    ]);
    await expect(sheet).not.toContainText(options[correct].reason);
    await fits();
    const after = await storage(page);
    expect(learning(after)).toEqual(learning(before));
    expect(xp(after)).toBe(xp(before));
  });
}
