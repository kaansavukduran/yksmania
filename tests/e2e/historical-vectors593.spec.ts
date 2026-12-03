import { expect, test } from "@playwright/test";
import { polygonDotTitle, projectionLengthTitle } from "../../src/learning/historicalVectors";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads both historical vector lessons and their cheat sheets offline", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 880 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const topics = [
    { lesson: "donusum-oteleme-donme", key: "detail-405", number: 37, title: polygonDotTitle },
    { lesson: "dogrunun-analitigi", key: "detail-404", number: 38, title: projectionLengthTitle },
  ] as const;
  for (const { lesson, key, number, title } of topics) {
    await page.goto(`./#/lesson?id=${lesson}`);
    const sources = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true });
    await expect(sources).toBeVisible();
    const showAll = sources.getByRole("button", { name: /^Tümünü göster/ });
    if (await showAll.isVisible()) await showAll.press("Enter");
    const match = sources.locator(".osym-pattern").filter({ hasText: `2018 AYT · Matematik · ${number}. soru` });
    await expect(match).toContainText("Tarihsel yöntem");
    await expect(match.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", "https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=35");

    for (const [route, section] of [[`./#/lesson?id=${lesson}`, ".guide-section"], [`./#/cheatsheets?topic=${key}`, ".cheat-section"]]) {
      await page.goto(route);
      const scope = `${section} figure[data-section-figure="${title}"]`;
      const model = page.locator(scope);
      await expect(model.getByRole("img")).toBeVisible();
      if (number === 37) {
        await expect(model).toContainText("15 sırasız çiftin 6 tanesinde");
        await model.getByRole("slider", { name: /Çokgenin kenar sayısı/ }).press("End");
        await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
        await expect(model).toContainText("küçük açı 90°. İç çarpım sıfır");
      } else {
        await expect(model).toContainText("İzdüşüm boyları 4 ve 2.");
        await model.getByRole("slider", { name: /İkinci bileşen/ }).press("Home");
        await expect(model).toContainText("w yönünde -4");
        await expect(model).toContainText("İzdüşüm boyları 4 ve 4.");
      }
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
