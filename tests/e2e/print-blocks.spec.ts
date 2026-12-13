import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { printSelectionTitle, printBinomialTitle } from "../../src/learning/printBlocks";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
for (const route of [
  { id: "tyt-mat-kombinasyon-kaynak-034", title: printSelectionTitle, view: "selection" },
  { id: "tyt-mat-binom-kaynak-035", title: printBinomialTitle, view: "binomial" },
]) {
  test(route.title + " · çevrimdışı ders ve çözümlü kağıt", async ({ page, context }) => {
    test.setTimeout(100_000);
    await page.setViewportSize({ width: 320, height: 900 });
    await prepare(page,true);
    const before = await storage(page);
    await context.setOffline(true);
    await page.goto("./#/lesson?id=" + route.id);
    await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
    const toc = page.locator(".guide-contents details");
    if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
    await toc.getByRole("button", { name:route.title, exact:true }).press("Enter");
    const figure = page.locator('.print-blocks[data-mode="try"][data-view="' + route.view +'"]');
    const reading = figure.locator(".print-reading");
    const click = (name: string) => figure.getByRole("button",{name,exact:true}).press("Enter");
    const graph = figure.getByRole("img");
    await expect(reading).toContainText("C(4, 2) = 6");
    if (route.view === "selection") {
      await click("Basış sırasını tersine çevir");
      await expect(reading).toContainText("Basış sırası: 3 → 1");
      await expect(graph).toHaveAccessibleName(/Yapraklı konumlar 1, 3/);
      await click("1. kalıp");
      await expect(graph.locator('[data-block="1"]')).toHaveAttribute("data-leaf","false");
      await expect(reading).toContainText("C(4, 1) = 4");
      await click("3. kalıp");
      await expect(reading).toContainText("C(4, 0) = 1");
      await expect(figure.getByRole("button",{name:"Basış sırasını tersine çevir"})).toBeDisabled();
      await click("120");
      await expect(figure.getByText(/120, dört kalıbı/)).toBeVisible();
      await click("5");
      await expect(figure.getByText(/Doğru. Tek boş hücreyi/)).toBeVisible();
    } else {
      await click("4. kalıp");
      await expect(reading).toContainText("x · 1 · x · x = x³. Açılımdaki terim: 4x³.");
      await expect(graph.locator('[data-block="4"]')).toHaveAttribute("data-leaf","true");
      await click("2. kalıp");
      await expect(reading).toContainText("C(4, 4) = 1");
      await expect(reading).toContainText("Açılımdaki terim: x⁴.");
      await click("20");
      await expect(figure.getByText(/Her çifti iki sırayla/)).toBeVisible();
      await click("10");
      await expect(figure.getByText(/Doğru. İki konumu/)).toBeVisible();
    }
    const audit = async () => {
      expect(await page.locator(".print-blocks:visible").first().evaluate(el => el.scrollWidth <= el.clientWidth+1)).toBe(true);
      expect((await page.evaluate(svgLayoutAudit, {scope:".print-blocks"})).issues).toEqual([]);
      const axe = await new AxeBuilder({page}).include(".print-blocks").analyze();
      expect(axe.violations.filter(i => ["serious","critical"].includes(i.impact ?? ""))).toEqual([]);
    };
    await audit();
    await page.goto("./#/cheatsheets?topic=topic-" + route.id);
    const sheet = page.locator('.print-blocks[data-mode="solved"]');
    await expect(sheet).toContainText(route.view === "selection" ? "1 → 3 ve 3 → 1" : "x³’ün katsayısı 4’tür");
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(sheet.getByRole("img")).toHaveAccessibleName(route.view === "selection" ? /1, 3\./ : /1, 3, 4\./);
    await expect(sheet.locator("input, button, select")).toHaveCount(0);
    await audit();
    const after = await storage(page);
    expect(learning(after)).toEqual(learning(before));
    expect(xp(after)).toBe(xp(before));
  });
}
