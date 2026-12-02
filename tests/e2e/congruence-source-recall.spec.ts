import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens either short congruence practice from the lesson and summary without scoring", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const lesson = "tyt-geo-eslik-benzerlik-031";
  for (const [path, section, recall, sheet] of [
    [`./#/lesson?id=${lesson}`, ".guide-section", ".guide-recall", false],
    [`./#/cheatsheets?topic=topic-${lesson}`, ".cheat-section", ".cheat-recall", true],
  ] as const) {
    await page.goto(path);
    const selector = `${section} figure[data-section-figure="Ters açıdan eş kenara geç"]`;
    const figure = page.locator(selector);
    const forward = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure).toContainText("AO = CO ve BO = DO");
    await forward.press("Enter");
    await expect(figure).toContainText("AB = CD");
    await forward.press("Enter");
    await expect(figure).toContainText("AD = CB");
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, figuresOnly: true, explore: true })).issues).toEqual([]);
    for (const [title, prompt, answer] of [
      ["Kenar–açı–kenar alıştırmaları", "KAK’ta verilen açı nerede bulunmalı?", "Verilen iki kenarın ortak köşesinde"],
      ["Açı–kenar–açı ve üç kenar alıştırmaları", "İki iç açı 30° ve 74°. Üçüncü kaç derece?", "76°"],
    ]) {
      const group = page.locator(`${recall} .recall-group`).filter({ has: page.locator("summary").filter({ hasText: title }) });
      const disclosure = group.locator(":scope > summary");
      await expect(disclosure).toContainText("(16)");
      const item = group.locator(sheet ? ".cheat-recall-card" : "details").filter({ hasText: prompt });
      await expect(item).toBeHidden();
      await disclosure.press("Enter");
      await expect(group.locator(sheet ? ".cheat-recall-card" : "details")).toHaveCount(16);
      await expect(item.getByText(answer, { exact: false })).toBeHidden();
      if (sheet) await item.getByRole("button", { name: "Yanıtı göster" }).press("Enter");
      else await item.locator("summary").press("Enter");
      await expect(item.getByText(answer, { exact: false })).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
