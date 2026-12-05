import { expect, test } from "@playwright/test";
import { ottomanAuthorityExample, ottomanAuthorityOfficial, ottomanAuthorityTitle } from "../../src/learning/ottomanAuthorityEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("connects state authority to the revenue, service and settlement evidence offline", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-askeri-teskilat"],
    [".cheat-section", "cheatsheets?topic=detail-234"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${reader} figure[data-section-figure="${ottomanAuthorityTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    await expect(figure.getByRole("link", { name: "2024 AYT TDE–SB1 · 29. soru" })).toHaveAttribute("href", ottomanAuthorityOfficial);
    for (const [step, label] of ["Dirlik geliri", "Ulufe", "Yerleşen haneler"].entries()) {
      if (step) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(drawing.getByText(label, { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    const table = page.locator(reader).filter({ has: page.locator(`figure[data-section-figure="${ottomanAuthorityTitle}"]`) }).getByRole("table");
    await expect(table.getByRole("rowheader", { name: "Kapıkulu", exact: true })).toBeVisible();
    const example = page.locator(".worked-example").filter({ hasText: ottomanAuthorityExample.title });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(example.getByText(/ikinci kayıtta kayda bağlı dirlik geliri/i)).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
