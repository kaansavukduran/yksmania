import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the three Engelmann light bands offline in the lesson and separate sheet", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=fotosentez-hiz-faktorleri", ".guide-section"],
    ["./#/cheatsheets?topic=detail-336", ".cheat-section"],
  ] as const) {
    await page.goto(route);
    const table = page.getByRole("region", { name: "Engelmann gözleminde ışık bandını ve oksijen işaretini ayır tablosu", exact: true });
    await expect(table.getByRole("columnheader")).toHaveText(["Gözlenen", "Kullanılabilecek çıkarım"]);
    await expect(table.getByRole("row")).toHaveCount(4);
    await expect(table).toContainText("dolaylı işarettir");

    const scope = `${section} figure[data-section-figure="Engelmann gözleminde ışık bandını ve oksijen işaretini ayır"]`;
    const model = page.locator(scope);
    await expect(model.getByRole("img")).toHaveAccessibleName(/yeşil bölgede seyrek/);
    await expect(model).toContainText("Noktalar, bakterilerin seyrek ve yoğun olduğu bölgeleri temsilen gösterir.");
    const next = model.getByRole("button", { name: "İleri", exact: true });
    await expect(model).toContainText("Mavi-mor bölgede toplanma belirgin");
    await next.press("Enter");
    await expect(model).toContainText("Yeşil bölgede toplanma seyrek");
    await next.press("Enter");
    await expect(model).toContainText("Kırmızı bölgede toplanma belirgin");
    await expect(next).toBeDisabled();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    await expect(page.getByText("Bakteri kümeleri hangi sonucu destekler?", { exact: true }).first()).toBeVisible();
  }

  expect(learning(await storage(page))).toEqual(before);
});
