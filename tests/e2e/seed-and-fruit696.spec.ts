import { expect, test } from "@playwright/test";
import { appleFruitTitle, blackberryFruitTitle, cherryFruitTitle, pineappleFruitTitle, seedStorageTitle } from "../../src/learning/seedAndFruitStructure";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares two seed sections and four real fruit observations offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=bitkilerde-dollenme-cimlenme", ".guide-section"],
    ["cheatsheets?topic=detail-356", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const model = page.locator(`${surface} figure[data-section-figure="${seedStorageTitle}"]`);
    const svg = model.getByRole("img");
    await expect(svg.getByText("Çenek sayısı 1", { exact: true })).toBeVisible();
    await expect(svg.getByText("Endosperm", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath("misir-320.png"));
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(svg.getByText("Çenek sayısı 2", { exact: true })).toBeVisible();
    await expect(svg.getByText("Hipokotil", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath("fasulye-320.png"));
    const types = page.locator(surface).filter({ has: page.getByRole("heading", { name: "Basit, küme ve bileşik meyve", exact: true }) });
    const table = types.getByRole("table");
    await expect(table.getByRole("rowheader")).toHaveCount(4);
    await expect(table.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "Elma", exact: true }) }).getByRole("cell", { name: "Basit ve ek dokulu (yalancı) meyve", exact: true })).toBeVisible();
    for (const [title, width, alt] of [
      [cherryFruitTitle, 900, /ince saplarla/], [blackberryFruitTitle, 1000, /küçük meyvecikler/],
      [pineappleFruitTitle, 562, /sivri yapraklardan/], [appleFruitTitle, 1000, /küçük merkez/],
    ] as const) {
      const open = page.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      const thumb = open.getByRole("img");
      await expect.poll(() => thumb.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(width);
      await expect(thumb).toHaveAccessibleName(alt);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
