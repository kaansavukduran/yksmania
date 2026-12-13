import { expect, test } from "@playwright/test";
import { workshopTitles } from "../../src/learning/player/workshops";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("finds workshops by title across both exams and opens a lesson offline", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 840 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/courses");
  const filter = page.getByRole("checkbox", { name: "Atölyeli konular" });
  const search = page.getByRole("textbox", { name: "Ders veya konu ara" });
  await filter.press("Space");
  await expect(filter).toBeChecked();
  const visited: string[] = [];
  for (const exam of ["TYT", "AYT"]) {
    await page.getByRole("button", { name: exam, exact: true }).press("Enter");
    await expect(filter).toBeChecked();
    const subjects = await page.locator(".subject-panel > button").all();
    expect(subjects.length).toBeGreaterThan(0);
    for (const subject of subjects) {
      await subject.press("Enter");
      const ids = await page.locator(".ready-topic").evaluateAll(nodes => nodes.map(n => n.getAttribute("data-lesson-id")!));
      expect(ids.length).toBeGreaterThan(0);
      visited.push(...ids);
      await expect(page.locator(".curriculum-details")).toHaveCount(0);
      await expect(page.locator("html")).toHaveJSProperty("scrollWidth", 320);
    }
  }
  expect(visited.sort()).toEqual(Object.keys(workshopTitles).sort());
  await page.getByRole("button", { name: "TYT", exact: true }).press("Enter");
  await search.fill("DavuLcuya");
  await expect(page.locator(".ready-topic")).toHaveCount(1);
  await expect(page.locator(".ready-topic")).toHaveAttribute("data-lesson-id", "sozcukte-yapi");
  const direct = page.getByRole("link", { name: "Davuldan davulcuya hangi ek götürür?" });
  await direct.press("Enter");
  await expect(page.locator(".morpheme-strip")).toBeVisible();
  await page.reload();
  await expect(page.locator(".morpheme-strip")).toBeVisible();
  await page.goBack();
  await expect(filter).toBeChecked();
  await expect(search).toHaveValue("DavuLcuya");
  await expect(page.locator(".ready-topic")).toBeFocused();
  await page.locator(".ready-topic").press("Enter");
  const menu = page.locator(".workshop-nav");
  await expect(menu).toBeVisible();
  await expect(page.locator(".morpheme-strip")).toHaveCount(0);
  await menu.locator("summary").press("Enter");
  await menu.getByRole("button", { name: /Davuldan/ }).press("Enter");
  await expect(page.locator(".morpheme-strip")).toBeVisible();
  await page.goto("./#/questions");
  await expect(page.locator(".subject-panel").first()).toBeVisible();
  await expect(filter).toHaveCount(0);
  expect(learning(await storage(page))).toEqual(learning(before));
});

test("TYT ekranında AYT atölyesi bulunur, geri dönünce arama ve odak korunur", async ({ page, context }) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 320, height: 840 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/courses");
  const search = page.getByRole("textbox", { name: "Ders veya konu ara" });
  const exam = page.getByRole("button", { name:"TYT", exact:true });
  const filter = page.getByRole("checkbox", { name:"Atölyeli konular" });
  await search.fill("İki kök hangi");
  const result = page.getByRole("link", { name: /İki kök hangi anda birleşir/ });
  await expect(result).toBeVisible();
  await expect(filter).not.toBeChecked();
  await expect(page.getByRole("heading", { name: /eşleşen AYT atölyeleri/ })).toBeVisible();
  await filter.check();
  await expect(exam).toHaveAttribute("aria-pressed","true");
  await expect(page.locator("html")).toHaveJSProperty("scrollWidth",320);
  await result.press("Enter");
  await expect(page.locator(".root-lift")).toBeVisible();
  await page.goBack();
  await expect(result).toBeFocused();
  await expect(search).toHaveValue("İki kök hangi");
  await expect(filter).toBeChecked();
  await expect(exam).toHaveAttribute("aria-pressed","true");
  await filter.uncheck();
  await page.getByRole("button", { name:"AYT", exact:true }).press("Enter");
  await expect(page.locator(".alternate-workshops")).toHaveCount(0);
  await expect(result).toBeVisible();
  await search.fill("xyz987654");
  await expect(page.getByText("Bu aramada konu bulunamadı.")).toBeVisible();
  await expect(result).toHaveCount(0);
  expect(learning(await storage(page))).toEqual(learning(before));
});

test("Bugünden atölyelere çevrimdışı geç, filtreyi kapat ve geri gel", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 840 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/today");
  const link = page.getByRole("link", { name: "Atölye bul", exact: true });
  await expect(link).toHaveAttribute("href", "#/courses?workshops=1");
  await expect(page.locator("html")).toHaveJSProperty("scrollWidth", 320);
  await link.press("Enter");
  const filter = page.getByRole("checkbox", { name: "Atölyeli konular" });
  await expect(filter).toBeChecked();
  await page.getByRole("textbox").fill("Lavoisier");
  await page.getByRole("link", { name: "Lavoisier’nin üç kaydını karşılaştır" }).press("Enter");
  await expect(page.locator(".gas-records")).toBeVisible();
  await page.goBack();
  await expect(filter).toBeChecked();
  await expect(page.getByRole("textbox")).toHaveValue("Lavoisier");
  await filter.press("Space");
  await expect(filter).not.toBeChecked();
  await page.goto("./#/courses");
  await expect(filter).not.toBeChecked();
  await expect(page.getByRole("textbox")).toHaveValue("");
  expect(learning(await storage(page))).toEqual(learning(before));
});

test("Geri dönüşte öğrenci filtreye geçtiyse eski bağlantı odağı geri almaz", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 840 });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/courses?workshops=1");
  await page.getByRole("textbox").fill("Lavoisier");
  await page.getByRole("link", { name: "Lavoisier’nin üç kaydını karşılaştır" }).press("Enter");
  await expect(page.locator(".gas-records")).toBeVisible();
  // Move focus as soon as the catalogue is mounted, before its next animation frame.
  await page.evaluate(() => {
    const observer = new MutationObserver(() => {
      const box = document.querySelector<HTMLInputElement>(".workshop-filter input");
      if (!box) return;
      observer.disconnect();
      box.focus();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });
  await page.goBack();
  const filter = page.getByRole("checkbox", { name: "Atölyeli konular" });
  await expect(filter).toBeChecked();
  await page.evaluate(() => new Promise<void>(resolve =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  ));
  await expect(filter).toBeFocused();
  await page.keyboard.press("Space");
  await expect(filter).not.toBeChecked();
  await expect(page.getByRole("textbox")).toHaveValue("Lavoisier");
});
