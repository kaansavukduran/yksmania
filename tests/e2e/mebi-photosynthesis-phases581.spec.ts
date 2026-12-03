import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares both photosynthesis phases and follows three carbon paths offline", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [
    ["./#/lesson?id=ayt-fotosentez-tepkimeler", ".guide-section"],
    ["./#/cheatsheets?topic=detail-335", ".cheat-section"],
  ] as const) {
    await page.goto(route);
    const table = page.getByRole("region", { name: "Tilakoit ve stromada girenleri, çıkanları karşılaştır tablosu", exact: true });
    await expect(table.getByRole("columnheader")).toHaveText(["Özellik", "Işığa bağlı tepkimeler", "Işığa doğrudan bağlı olmayan tepkimeler"]);
    await expect(table.getByRole("row")).toHaveCount(7);
    const locations = table.getByRole("row", { name: /Kloroplastta yer/ });
    await expect(locations.getByRole("cell").nth(1)).toContainText("Tilakoit zarı");
    await expect(locations.getByRole("cell").nth(2)).toContainText("Stroma");
    const reactions = table.getByRole("row", { name: /Suyun fotolizi/ });
    await expect(reactions.getByRole("cell").nth(1)).toContainText("kaynağı sudur");
    await expect(reactions.getByRole("cell").nth(2)).toContainText("Fotoliz gerçekleşmez.");
    await table.focus();
    await expect(table).toBeFocused();

    const scope = `${section} figure[data-section-figure="Fotosentezde bağlanan karbon nereye gider?"]`;
    const model = page.locator(scope);
    await expect(model).toContainText("depolanan maddelerde kullanabilir");
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(model).toContainText("yağ asitleri ve gliserolün karbon iskeletlerine");
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(model).toContainText("kullanılabilir azot kaynakları da katılır");
    await model.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(model).toContainText("yağ asitleri ve gliserolün karbon iskeletlerine");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("keeps the photosynthesis and respiration matter arrows distinct from energy transfer", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=ayt-fotosentez-solunum", ".guide-section"],
    ["./#/cheatsheets?topic=detail-341", ".cheat-section"],
  ] as const) {
    await page.goto(route);
    const table = page.getByRole("region", { name: "Fotosentez ve oksijenli solunumda madde ve enerji tablosu", exact: true });
    await expect(table.getByRole("row")).toHaveCount(7);
    const conditions = table.getByRole("row", { name: /Gerekli koşul/ });
    await expect(conditions.getByRole("cell").nth(1)).toContainText("uygun ışık");
    await expect(conditions.getByRole("cell").nth(2)).toContainText("Karanlıkta da gerçekleşebilir.");
    const scope = `${section} figure[data-section-figure="Kloroplast ve mitokondri arasındaki madde yolları"]`;
    const model = page.locator(scope);
    const next = model.getByRole("button", { name: "İleri", exact: true });
    await expect(model).toContainText("Işık oku enerji girişini gösterir");
    await next.press("Enter");
    await expect(model).toContainText("başka bir dokudan veya çevreden");
    await next.press("Enter");
    await expect(model).toContainText("Bitki bu maddeleri çevreden de alabilir");
    await next.press("Enter");
    await expect(model).toContainText("Hücre ATP’yi kendi işlerinde kullanabilir");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
