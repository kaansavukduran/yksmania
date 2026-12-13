import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { signedTitle, runTitle } from "../../src/learning/signedBlocks";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

for (const [lesson, topic, title, first, last, distractor, correct] of [
  ["tek-cift-isaret", "detail-195", signedTitle, "−6", "−5", "Negatif ve tek", "Negatif ve çift"],
  ["ardisik-sayilar", "detail-196", runTitle, "0", "5", "4 ve çift", "0 ve çift"],
] as const) {
  test(lesson + " updates signed units, sum and parity without XP while offline", async ({ page, context }) => {
    test.setTimeout(100_000);
    await page.setViewportSize({ width: 320, height: 900 });
    await prepare(page, true);
    const before = await storage(page);
    await context.setOffline(true);
    await page.goto("./#/lesson?id=" + lesson);
    await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
    const toc = page.locator(".guide-contents details");
    if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
    await toc.getByRole("button", { name: title, exact: true }).press("Enter");
    const figure = page.locator(".signed-blocks");
    const use = (name: string) => figure.getByRole("button", { name, exact: true }).press("Enter");
    const status = figure.locator(".signed-reading").getByRole("status");
    const diagram = figure.getByRole("img");
    const verify = async () => {
      expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
      const audit = await new AxeBuilder({ page }).include(".signed-blocks").analyze();
      expect(audit.violations.filter(issue => ["serious", "critical"].includes(issue.impact ?? ""))).toEqual([]);
    };
    await expect(status).toContainText(" = " + first);
    await expect(status).toContainText("· Çift");
    if (title === signedTitle) {
      await use("Bir terim ekle");
      await expect(status).toContainText("+ 0 = −6");
      await expect(diagram.locator("[data-unit]")).toHaveCount(6);
    }
    await use("Bir terim ekle");
    await expect(status).toContainText(" = " + last);
    await expect(status).toContainText("· Tek");
    await expect(diagram).toHaveAccessibleName(new RegExp("Toplam " + last + " "));
    const sum = await diagram.locator("[data-unit]").evaluateAll(units =>
      units.reduce((total, unit) => total + Number(unit.getAttribute("data-unit")), 0));
    expect(sum).toBe(title === signedTitle ? -5 : 5);
    await use("Son terimi çıkar");
    await expect(status).toContainText(" = " + first);
    await use("İlk diziye dön");
    await use("2 artır");
    await figure.getByRole("slider", { name: "Blokların ilk terimi" }).press("ArrowRight");
    await expect(status).toContainText("Tek terim sayısı 0");
    await expect(status).toContainText(title === signedTitle ? "−2 + 0 + 2 = 0" : "−2 + 0 + 2 + 4 = 4");
    const answer = figure.locator("fieldset").last().getByRole("status");
    await expect(answer).toBeEmpty();
    await use(distractor);
    await expect(answer).toContainText("Tekrar düşün.");
    await use(correct);
    await expect(answer).toContainText("Doğru.");
    await verify();
    await page.goto("./#/cheatsheets?topic=" + topic);
    await expect(diagram).toHaveCount(2);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(diagram).toHaveCount(2);
    await expect(figure.locator("button, input")).toHaveCount(0);
    await expect(status.first()).toContainText(" = " + first);
    await expect(status.last()).toContainText(" = " + last);
    await verify();
    const after = await storage(page);
    expect(learning(after)).toEqual(learning(before));
    expect(xp(after)).toBe(xp(before));
  });
}
