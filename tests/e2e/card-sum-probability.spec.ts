import { expect, test } from "@playwright/test";
import { probabilityPractice036 } from "../../src/learning/probabilityStatisticsPractice041";
import { openCourse, prepare, storage } from "./helpers/revisedCourse";

test("kart şekli, ipucu ve iki çözüm tablosu çevrimdışı ayrı adımlarda açılır", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, { lesson: "tyt-mat-olasilik-kaynak-036", search: "Olasılık" });
  const archive = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const more = archive.getByRole("button", { name: /Tümünü göster/ });
  if (await more.isVisible()) await more.click();
  const record = archive.getByRole("listitem").filter({ hasText: /2019 TYT · Temel Matematik · 30[.] soru/ });
  await expect(record.locator('a[href="https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=31"]')).toBeVisible();
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  for (const _ of probabilityPractice036) {
    await page.locator(".answer-options .answer").first().click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }
  const cards = page.getByRole("figure", { name: "Seçilecek dört kart", exact: true });
  const hint = page.getByRole("figure", { name: "2’nin eşleşebileceği kartlar", exact: true });
  const firstStep = page.getByRole("figure", { name: "Altı kart çifti", exact: true });
  const lastStep = page.getByRole("figure", { name: "Çiftlerin toplamları", exact: true });
  await expect(cards.getByRole("img")).toHaveAccessibleName("Seçilecek dört kart");
  await expect(cards.getByRole("img")).toHaveAccessibleDescription(/2, 5, 8 ve 11/);
  await expect(cards.locator("svg text")).toHaveText(["2", "5", "8", "11"]);
  expect(await cards.locator("svg").evaluate((svg) => {
    const borders = [...svg.querySelectorAll("line")];
    return [...svg.querySelectorAll("text")].every((label, index) => {
      const { x, y, width, height } = label.getBBox();
      const top = borders[index * 4];
      const bottom = borders[index * 4 + 2];
      return x > Number(top.getAttribute("x1")) + 2 && x + width < Number(top.getAttribute("x2")) - 2
        && y > Number(top.getAttribute("y1")) + 2 && y + height < Number(bottom.getAttribute("y1")) - 2;
    });
  })).toBe(true);
  await expect(cards.locator("figcaption")).toHaveCount(0);
  for (const hidden of [hint, firstStep, lastStep]) await expect(hidden).toHaveCount(0);
  await cards.screenshot({ path: info.outputPath("dört-kart.png") });
  const before = await storage(page);
  await page.getByRole("button", { name: "İpucu al", exact: true }).click();
  await expect(hint.getByRole("row")).toHaveCount(4);
  await expect(lastStep).toHaveCount(0);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).click();
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  await next.click();
  await expect(firstStep.getByRole("row")).toHaveCount(7);
  await expect(lastStep).toHaveCount(0);
  await next.click();
  await expect(lastStep.getByRole("cell", { name: "13", exact: true })).toHaveCount(2);
  const after = await storage(page);
  expect(after.draft?.helpLevel).toBe(4);
  expect(after.sessions).toEqual(before.sessions);
  expect(after.reviews).toEqual(before.reviews);
  expect(after.topicProgress).toEqual(before.topicProgress);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await page.locator(".answer-options .answer").nth(2).press("3");
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)?.assisted).toBe(true);
});
