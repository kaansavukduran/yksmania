import { expect, test } from "@playwright/test";
import { ottomanClaimCheckTitle } from "../../src/learning/ottomanClaimCheck";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("changes four evidence records with the keyboard in both offline readers", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-kurulus-siyaseti"],
    [".cheat-section", "cheatsheets?topic=detail-233"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const section = page.locator(`${reader} figure[data-section-figure="${ottomanClaimCheckTitle}"]`);
    for (const [name, result] of [
      ["Rumeli", "Vergi teşviki görülür"],
      ["Ankara sonrası", "beyliklerin ayrıldığı çıkarımını desteklemez"],
      ["Kuruluş görüşleri", "Köprülü’nün çok etkenli yaklaşımına"],
      ["Karesi", "Komutan ve denizcilik katkısı için ayrı bilgi"],
    ]) {
      const button = section.getByRole("button", { name, exact: true });
      await button.press("Enter");
      await expect(button).toBeFocused();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      const table = section.getByRole("table");
      await expect(table.getByRole("rowheader", { name: "Değiştirilen kayıt" })).toBeVisible();
      const row = table.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "Çıkarımın sınırı" }) });
      await expect(row.getByRole("cell")).toContainText(result);
      expect(await table.evaluate(node => node.getBoundingClientRect().right <= window.innerWidth)).toBe(true);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
