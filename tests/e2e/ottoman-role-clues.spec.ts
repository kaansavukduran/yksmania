import { expect, test } from "@playwright/test";
import { ottomanRoleCluesSource, ottomanRoleCluesTitle } from "../../src/learning/ottomanRoleClues";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("matches six Ottoman institutions and roles in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  await openCourse(page, { lesson: "osmanli-medeniyeti", search: "Osmanlı medeniyeti" });
  const before = learning(await storage(page));
  await context.setOffline(true);
  const entries = [
    ["Medrese", "Düzenli öğretim"],
    ["Tekke ve zaviye", "Sohbet ve terbiye"],
    ["Kadı", "Hüküm ve kayıt"],
    ["Müderris", "Ders verme"],
    ["Müftü", "Fetva verme"],
    ["Vakıf", "Hizmete gelir"],
  ];

  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-medeniyeti"],
    [".cheat-section", "cheatsheets?topic=detail-235"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${ottomanRoleCluesTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    await expect(table.getByRole("rowheader")).toHaveCount(6);
    await expect(figure.getByRole("link", { name: "OGM Tarih 10 · İlmiye, medrese ve tekke" }))
      .toHaveAttribute("href", ottomanRoleCluesSource);
    for (const [index, [role, clue]] of entries.entries()) {
      if (index) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(drawing.getByText(role, { exact: true })).toBeVisible();
      await expect(drawing.getByText(clue, { exact: true })).toBeVisible();
      await expect(table.getByRole("rowheader", { name: role, exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    await expect(figure).toContainText("giderin hangi vakıftan karşılandığını");
    if (reader === ".guide-section") {
      await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
      await drawing.screenshot({ path: info.outputPath("kurum-ve-islev.png"), animations: "disabled" });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("reuses the role comparison inside Aion's existing story and preserves the task", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 375, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  await page.goto("./#/lesson?id=osmanli-medeniyeti");
  await page.getByRole("link", { name: "Hikâyeyle çalış · İlmiyenin Üç İmza Köşesi", exact: true }).press("Enter");
  await expect(page.getByRole("heading", { name: "İlmiyenin Üç İmza Köşesi", exact: true })).toBeVisible();
  const nextLine = page.getByRole("button", { name: "Sonraki söz", exact: true });
  await nextLine.press("Enter");
  await nextLine.press("Enter");
  await expect(page.getByText(/arşiv kedisi bir minderi/i)).toBeVisible();
  await nextLine.press("Enter");
  await expect(page.getByText(/yalnız barınmayı biliyoruz/i)).toBeVisible();
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  const investigation = page.getByRole("heading", { name: "İnceleme", exact: true });
  await expect(investigation).toBeVisible();
  await expect.poll(async () => (await storage(page)).explorations["academy:ilmiyenin-uc-imza-kosesi"])
    .toMatchObject({ stage: "learn", completed: false });
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(investigation).toBeVisible();

  const panel = page.locator(".academy-example").filter({ has: page.getByText(ottomanRoleCluesTitle, { exact: true }) });
  const figure = panel.locator(`figure[data-section-figure="${ottomanRoleCluesTitle}"]`);
  await expect(figure).not.toBeVisible();
  await panel.locator(":scope > summary").press("Enter");
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure.getByRole("img").getByText("Tekke ve zaviye", { exact: true })).toBeVisible();
  await expect(figure).toContainText("aynı ders programını");
  await page.getByRole("button", { name: "Göreve geç", exact: true }).press("Enter");
  await page.getByRole("radio", { name: "Müftü", exact: true }).check();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).press("Enter");
  await expect(page.getByText(/Bir daha dene/)).toBeVisible();
  await page.getByRole("button", { name: "Tekrar dene", exact: true }).press("Enter");
  await page.getByRole("radio", { name: "Kadı", exact: true }).check();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).press("Enter");
  await page.getByRole("button", { name: "Bölümü bitir", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).explorations["academy:ilmiyenin-uc-imza-kosesi"])
    .toMatchObject({ stage: "done", completed: true });
  expect(learning(await storage(page))).toEqual(before);
});
