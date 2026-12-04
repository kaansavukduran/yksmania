import { expect, test } from "@playwright/test";
import { carbonEnergyTitle } from "../../src/learning/carbonEnergyComparison";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the two carbon pathways and their accessible table offline", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [["./#/lesson?id=kemosentez-enerji-karbon", ".guide-section"], ["./#/cheatsheets?topic=detail-337", ".cheat-section"]]) {
    await page.goto(route);
    const energyTransfer = page.locator(`${section} figure[data-section-figure="Elektron akışı ATP ve indirgeme gücü sağlar"]`);
    const transferImage = energyTransfer.getByRole("img");
    await expect(transferImage).toHaveAccessibleName(/inorganik verici oksitlenir.*ATP.*CO₂ özümlemesi/);

    const nitrogen = page.locator(`${section} figure[data-section-figure="Modelde atom miktarı korunur"]`);
    const advanceNitrogen = nitrogen.getByRole("button", { name: "İleri", exact: true });
    await expect(nitrogen).toContainText("1 mol N amonyum (NH₄⁺) olarak.");
    await advanceNitrogen.press("Enter");
    await expect(nitrogen).toContainText("1 mol N nitrite, 1,5 mol O₂ tüketilir.");
    await advanceNitrogen.press("Enter");
    await expect(nitrogen).toContainText("toplam O₂ 1,5 + 0,5 = 2 mol.");
    await expect(nitrogen).toContainText("Azot toplamı: 0 + 0 + 1 = 1 mol.");

    const scope = `${section} figure[data-section-figure="${carbonEnergyTitle}"]`;
    const model = page.locator(scope);
    const table = page.getByRole("region", { name: `${carbonEnergyTitle} tablosu`, exact: true });
    await expect(table.getByRole("columnheader")).toHaveText(["Özellik", "Oksijenli fotosentez örneği", "Kemosentez örneği"]);
    await expect(table.getByRole("row", { name: /Karbon kaynağı.*CO₂.*CO₂/ })).toBeVisible();
    await expect(table.getByRole("row", { name: /O₂’nin rolü.*sudan O₂ açığa çıkar.*O₂ tüketilir/ })).toBeVisible();
    await expect(model.getByRole("img")).toHaveAccessibleName(/İki paralel yol/);
    const next = model.getByRole("button", { name: "İleri", exact: true });
    await expect(model).toContainText("Fotosentez yolu açık. Kemosentez yolu açık.");
    await next.press("Enter");
    await expect(model).toContainText("Fotosentez yolu kapalı. Kemosentez yolu açık.");
    await next.press("Enter");
    await expect(model).toContainText("Fotosentez yolu açık. Kemosentez yolu kapalı.");
    await next.press("Enter");
    await expect(model).toContainText("Fotosentez yolu kapalı. Kemosentez yolu kapalı.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("shows the comparison in Aion’s existing chemosynthesis episode without scoring it", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/academy?id=kemosentezin-iki-ayri-girdisi");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  const activity = page.locator(".academy-example").filter({ has: page.getByText(carbonEnergyTitle, { exact: true }) });
  await activity.locator("summary").press("Enter");
  await expect(activity.getByRole("img")).toBeVisible();
  const before = learning(await storage(page));
  await activity.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(activity).toContainText("Fotosentez yolu kapalı. Kemosentez yolu açık.");
  expect(learning(await storage(page))).toEqual(before);
});
