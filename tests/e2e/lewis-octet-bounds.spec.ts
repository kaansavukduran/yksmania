import { expect, test } from "@playwright/test";
import { mebiLewisSymbolsTitle, octetBoundsTitle } from "../../src/learning/lewisOctetBounds";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares octet exceptions and the four MEBI symbols in both readers offline", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=kimyasal-turler-lewis", ".guide-section"], ["./#/cheatsheets?topic=detail-152", ".cheat-section"]]) {
    await page.goto(route);
    const select = (title: string) => `${section} figure[data-section-figure="${title}"]`;
    const boundary = page.locator(select(octetBoundsTitle));
    await expect(boundary).toContainText("6 ortak + 18 yalnız = 24 değerlik elektronu");
    await boundary.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(boundary).toContainText("Be çevresi 4, her H çevresi 2 elektron");
    const symbols = page.locator(select(mebiLewisSymbolsTitle));
    await expect(symbols.locator("svg")).toContainText("He");
    const radical = page.locator(select("Radikal: yükten farklı bir soru"));
    await radical.getByRole("button", { name: "OH⁻ (iyon)", exact: true }).press("Enter");
    await expect(radical).toContainText("eşleşmemiş elektron yok");
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      const layout = await page.evaluate(svgLayoutAudit, { scope: [select(octetBoundsTitle), select(mebiLewisSymbolsTitle)].join(","), figuresOnly: true, explore: true });
      expect(layout.issues).toEqual([]);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
