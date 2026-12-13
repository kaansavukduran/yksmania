import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { tracingTriangleTitle } from "../../src/learning/tracingTriangle";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
test("Aydıngeri kaydır, döndür, büyüt ve çözümlü kağıdı çevrimdışı aç", async ({
  page,
  context,
}) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=tyt-geo-eslik-benzerlik-031");
  await page
    .getByText("Araçlar ve içindekiler", { exact: true })
    .press("Enter");
  const toc = page.locator(".guide-contents details");
  if ((await toc.getAttribute("open")) === null)
    await toc.locator("summary").press("Enter");
  await toc
    .getByRole("button", { name: tracingTriangleTitle, exact: true })
    .press("Enter");
  const figure = page.locator('.tracing-triangle[data-mode="try"]');
  const reading = figure.locator(".trace-reading");
  const board = figure.getByRole("img");
  const copy = board.locator('[data-outline="copy"]'),
    original = board.locator('[data-outline="original"]');
  const base = (await original.getAttribute("points"))!;
  const act = (name: string) =>
    figure.getByRole("button", { name, exact: true }).press("Enter");
  const area = figure
    .getByRole("row", { name: /Alan/ })
    .getByRole("cell")
    .last();
  await expect(reading).toContainText("Eş ve benzer.");
  await expect(copy).not.toHaveAttribute("points", base);
  await act("Konumu ve yönü eşleştir");
  await expect(copy).toHaveAttribute("points", base);
  await expect(reading).toContainText("Üç çift köşe de çakıştı.");
  await figure.getByRole("slider", { name: "Sağa ötele" }).press("End");
  await figure.getByRole("slider", { name: "Döndür" }).press("ArrowRight");
  await expect(reading).toContainText("Kopya 8 cm sağda, dönüş 30°.");
  await expect(area).toHaveText("6 cm²");
  await act("Bir buçuk kat");
  await expect(area).toHaveText("13,5 cm²");
  await act("Konumu ve yönü eşleştir");
  await expect(reading).toContainText(
    "Merkezler ve yönler aynı. Boylar farklı",
  );
  await expect(copy).not.toHaveAttribute("points", base);
  await act("Yarı boy");
  await expect(area).toHaveText("1,5 cm²");
  await act("Yalnız benzer");
  await expect(figure.getByText(/Kenarların hepsi korunmuşsa/)).toBeVisible();
  await act("Eş ve benzer");
  await expect(figure.getByText(/Doğru. Üç kenar/)).toBeVisible();
  const audit = async () => {
    expect(
      await page
        .locator(".tracing-triangle:visible")
        .first()
        .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
    ).toBe(true);
    expect(
      (await page.evaluate(svgLayoutAudit, { scope: ".tracing-triangle" }))
        .issues,
    ).toEqual([]);
    const axe = await new AxeBuilder({ page })
      .include(".tracing-triangle")
      .analyze();
    expect(
      axe.violations.filter((i) =>
        ["critical", "serious"].includes(i.impact ?? ""),
      ),
    ).toEqual([]);
  };
  await audit();
  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-eslik-benzerlik-031");
  const sheet = page.locator('.tracing-triangle[data-mode="solved"]');
  await expect(sheet).toContainText("Kopyanın dik kenarları 6 ve 4,5 cm");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("row", { name: /Alan/ })).toContainText(
    "13,5 cm²",
  );
  await expect(sheet.locator("input,button")).toHaveCount(0);
  await audit();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
