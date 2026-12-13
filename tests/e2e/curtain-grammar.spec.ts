import { expect, test, type Locator } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { copula, openingFrames, verbal } from "../../src/learning/curtainGrammar";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("moves the stage and spotlight, corrects both analyses and reads the worked sheets offline", async ({ page, context }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  for (const [id, topic, workshop] of [
    ["ek-fiil", "detail-259", copula],
    ["fiilimsiler", "detail-260", verbal],
  ] as const) {
    await page.goto("./#/lesson?id=" + id);
    await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
    const toc = page.locator(".guide-contents details");
    if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
    await toc.getByRole("button", { name: workshop.title, exact: true }).press("Enter");
    const figure = page.locator(".curtain-grammar");
    const select = (within: Locator, name: string) => within.getByRole("button", { name, exact: true }).press("Enter");
    const tabs = figure.getByRole("group", { name: "Bir cümle seç" });
    const words = figure.getByRole("group", { name: "Yüklem hangisi?" });
    const groups = figure.getByRole("group", { name: /Fiilimsiyi bağlı/ });
    const check = figure.getByRole("button", { name: "Bağı kontrol et" });
    const result = figure.getByRole("status");
    const image = figure.getByRole("img");
    for (const row of [...workshop.scenes, workshop.transfer]) {
      const transfer = row === workshop.transfer;
      await select(tabs, transfer ? "Bahçede dene" : row.tab);
      await expect(figure.locator(".curtain-line")).toHaveText(row.words.join(" ") + ".");
      await expect(check).toBeDisabled();
      await expect(result).toBeEmpty();
      await expect(figure).not.toContainText(row.why);
      if (!transfer && workshop === copula) {
        for (const i of [0, 3]) {
          const gap = openingFrames[row.kind][i];
          await select(figure, (i + 1) + ". kare, açıklık yüzde " + gap);
          await expect(image).toHaveAccessibleName("Perde açıklığı, çizimde yüzde " + gap + ".");
          await expect.poll(() => image.evaluate(svg => {
            const edge = (side: string) => svg.querySelector('[data-side="' + side + '"]')!.getBoundingClientRect();
            return Math.round((edge("right").left - edge("left").right) / svg.getBoundingClientRect().width * 138);
          })).toBe(gap);
        }
      }
      await select(words, row.words[0]);
      if (row.verbalGroup) await select(groups, row.predicate);
      await select(figure, workshop.choices[(row.kind + 1) % 3]);
      await check.press("Enter");
      await expect(result).toContainText("Önce yükleme dön");
      await select(words, row.predicate);
      if (row.verbalGroup) {
        await check.press("Enter");
        await expect(result).toContainText("fiilden türeyen sözü");
        await select(groups, row.verbalGroup);
      }
      await check.press("Enter");
      await expect(result).toContainText(row.prompt);
      await select(figure, workshop.choices[row.kind]);
      await expect(result).toBeEmpty();
      if (row.verbalGroup && !transfer) {
        await expect(image.locator(".curtain-focus")).toHaveAttribute("cx", ["83", "139", "214"][row.kind]);
      }
      await check.press("Enter");
      await expect(result).toContainText(row.analysis);
      await expect(result).toContainText(row.why);
      expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    }
    await page.goto("./#/cheatsheets?topic=" + topic);
    const sheet = page.locator(".cheat-section .curtain-grammar");
    await expect(sheet.getByRole("img")).toHaveCount(3);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(sheet.getByRole("img")).toHaveCount(3);
    await expect(sheet.getByRole("button")).toHaveCount(0);
    for (const row of [...workshop.scenes, workshop.transfer]) await expect(sheet).toContainText(row.why);
    expect(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  }
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
