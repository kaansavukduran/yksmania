import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("locates a single thylakoid and separates energy from electron transfer in offline study", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=ayt-fotosentez-genel", ".guide-section"],
    ["./#/cheatsheets?topic=detail-334", ".cheat-section"],
  ] as const) {
    await page.goto(route);
    const table = page.getByRole("region", { name: "Tilakoit, granum ve stromayı aynı kesitte bul tablosu", exact: true });
    await expect(table.getByRole("columnheader")).toHaveText(["Yapı", "Kesitte görünümü", "Öğrenirken izle"]);
    await expect(table.getByRole("row")).toHaveCount(6);
    await expect(table.getByRole("row", { name: /^Granum\b/ })).toContainText("birden fazla yığın grana");
    await expect(table.getByRole("row", { name: /^Stroma\b.*Karbon bağlayan/ })).toBeVisible();

    const scope = `${section} figure[data-section-figure="Pigmentten tepkime merkezine enerjiyi izle"]`;
    const model = page.locator(scope);
    const next = model.getByRole("button", { name: "İleri", exact: true });
    await expect(model).toContainText("bir foton soğurur");
    await next.press("Enter");
    await expect(model).toContainText("enerjisi komşu pigmentler üzerinden tepkime merkezine aktarılır");
    await next.press("Enter");
    await expect(model).toContainText("bir elektronu ilk alıcıya verir");
    await model.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(model).toContainText("enerjisi komşu pigmentler üzerinden tepkime merkezine aktarılır");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }

  expect(learning(await storage(page))).toEqual(before);
});
