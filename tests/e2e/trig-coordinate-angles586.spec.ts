import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("derives trig identities from chord lengths and ray slopes in both offline study views", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const rows = [
    ["ayt-trigonometri", "detail-469", 2021, "https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=34"],
    ["ayt-toplam-fark-yarim-aci", "detail-470", 2022, "https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=34"],
  ] as const;
  for (const [lesson, , year, url] of rows) {
    await page.goto(`./#/lesson?id=${lesson}`);
    const panel = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true });
    await expect(panel).toBeVisible();
    const more = panel.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.press("Enter");
    const record = panel.locator(".osym-pattern").filter({ hasText: `${year} AYT · Matematik · 31. soru` });
    await expect(record.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", url);
  }

  for (const type of ["lesson", "cheatsheets"] as const) {
    const section = type === "lesson" ? ".guide-section" : ".cheat-section";
    const path = (index: number) => `./#/${type}?${type === "lesson" ? `id=${rows[index][0]}` : `topic=${rows[index][1]}`}`;
    await page.goto(path(0));
    const chordScope = `${section} figure[data-section-figure="İki kiriş uzunluğundan yarım açıyı oku"]`;
    const chord = page.locator(chordScope);
    await expect(chord).toContainText("tan(30°) ≈ 0,577");
    await chord.getByRole("slider", { name: /R’nin merkez açısı/ }).press("Home");
    await expect(chord).toContainText("tan(7,5°) ≈ 0,132");
    expect(await page.evaluate(svgLayoutAudit, { scope: chordScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    await page.goto(path(1));
    const slopeScope = `${section} figure[data-section-figure="Eğri üzerindeki iki noktaya giden ışınların açısı"]`;
    const rays = page.locator(slopeScope);
    await expect(rays).toContainText("Aralarındaki açının tanjantı ≈ 0,318");
    await rays.getByRole("slider", { name: /L’nin apsisi/ }).press("End");
    await expect(rays).toContainText("Aralarındaki açının tanjantı ≈ 0,372");
    expect(await page.evaluate(svgLayoutAudit, { scope: slopeScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
