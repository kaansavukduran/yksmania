import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { activityCluesTitle, vitaminCluesTitle } from "../../src/learning/activityClues";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

for (const [id, topic, title, selector] of [
  ["enzimler", "detail-8", activityCluesTitle, ".activity-clues"],
  ["vitaminler", "detail-9", vitaminCluesTitle, ".vitamin-clues"],
]) {
  test("Çevrimdışı derste ve kağıtta kanıtı yorumla · " + id, async ({ page, context }) => {
    test.setTimeout(100_000);
    await page.setViewportSize({ width:320, height:900 });
    await prepare(page, true);
    const before = await storage(page);
    await context.setOffline(true);
    await page.goto("./#/lesson?id=" + id);
    await page.getByText("Araçlar ve içindekiler", { exact:true }).press("Enter");
    const toc = page.locator(".guide-contents details");
    if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
    await toc.getByRole("button", { name:title, exact:true }).press("Enter");
    const figure = page.locator(selector + '[data-mode="try"]');
    const press = (name: string) => figure.getByRole("button", {name, exact:true}).press("Enter");
    if (id === "enzimler") {
      const control = figure.getByRole("slider", {name:"Sıcaklık aralığı"});
      await expect(control).toHaveAttribute("aria-valuetext", "C–D");
      await expect(figure).toContainText("Etkinlik değişmiyor");
      await control.press("ArrowRight");
      await expect(figure.locator("[data-point]").last()).toHaveAttribute("data-point","E");
      await expect(figure).toContainText("Etkinlik azalıyor");
      await control.press("Home");
      await expect(figure).toContainText("Etkinlik artıyor");
      await press("Evet");
      await expect(figure).toContainText("İki ekseni yeniden oku");
      await press("Hayır");
      await expect(figure).toContainText("Ürünün zamanla nasıl değiştiği verilmemiş");
    } else {
      await expect(figure.locator("[data-candidate]")).toHaveCount(4);
      await press("Suda");
      await expect(figure.locator("[data-candidate]")).toHaveCount(2);
      const clue = figure.getByRole("combobox", {name:"Görev"});
      await clue.selectOption({label:"Kanın pıhtılaşması"});
      await expect(figure.locator("[data-candidate]")).toHaveCount(0);
      await expect(figure).toContainText("İpuçları çelişiyor");
      await clue.selectOption({label:"Kolajen yapımı"});
      await expect(figure.locator("[data-candidate]")).toHaveAttribute("data-candidate","C");
      await expect(figure).toContainText("C iki ipucuna da uyuyor");
    }
    expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    const audit = await new AxeBuilder({page}).include(selector).analyze();
    expect(audit.violations.filter(issue => ["serious","critical"].includes(issue.impact ?? ""))).toEqual([]);
    await page.goto("./#/cheatsheets?topic=" + topic);
    const solved = page.locator(selector + '[data-mode="solved"]');
    await expect(solved).toBeVisible();
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(solved).toContainText(id === "enzimler" ? "D ve E karelerine bak" : "K iki ipucuna da uyuyor");
    await expect(solved.locator("select, input, button")).toHaveCount(0);
    const after = await storage(page);
    expect(learning(after)).toEqual(learning(before));
    expect(xp(after)).toBe(xp(before));
  });
}
