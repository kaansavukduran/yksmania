import { expect, test } from "@playwright/test";
import { cloverNodulesTitle, macronutrientFormsTitle, micronutrientFormsTitle, spruceMycorrhizaTitle } from "../../src/learning/rootMineralEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("reads mineral forms and enlarges the mycorrhiza and clover photographs offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [base, mineralRoute, allyRoute, surface] of [
    ["lesson", "id=bitki-madde-tasinmasi", "id=stoma-nodul-mikoriza", ".guide-section"],
    ["cheatsheets", "topic=detail-349", "topic=detail-350", ".cheat-section"],
  ]) {
    const section = (title: string) => page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
    await page.goto(`./#/${base}?${mineralRoute}`);
    for (const [title, count, selected, form] of [
      [macronutrientFormsTitle, 9, "Fosfor (P)", /H₂PO₄⁻ ve HPO₄²⁻/],
      [micronutrientFormsTitle, 8, "Bor (B)", /B\(OH\)₃/],
    ] as const) {
      const table = section(title).getByRole("table");
      await expect(table.getByRole("rowheader")).toHaveCount(count);
      const header = table.getByRole("rowheader", { name: selected, exact: true });
      const cell = table.getByRole("cell", { name: form });
      await expect(cell).toBeVisible();
      expect((await cell.getAttribute("headers"))?.split(" ")).toContain(await header.getAttribute("id"));
    }
    await page.goto(`./#/${base}?${allyRoute}`);
    for (const [title, width, name] of [
      [spruceMycorrhizaTitle, 675, "ladin"],
      [cloverNodulesTitle, 811, "yonca"],
    ] as const) {
      const open = section(title).getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => open.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(width);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (base === "lesson") await dialog.screenshot({ path: info.outputPath(`${name}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
