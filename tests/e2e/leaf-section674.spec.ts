import { expect, test } from "@playwright/test";
import { leafHabitatTableTitle, leafSectionDepthTitle, lilacSectionTitle, lilacVascularTitle } from "../../src/learning/leafSectionEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("follows a leaf cross section and reads the habitat comparison offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [route, surface] of [
    ["lesson?id=ayt-yaprak-yapisi", ".guide-section"],
    ["cheatsheets?topic=detail-348", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    for (const [title, key] of [[lilacSectionTitle, "butun"], [lilacVascularTitle, "damar"]]) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => open.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(920);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await dialog.screenshot({ path: info.outputPath(`leylak-${key}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
    const diagram = page.locator(`${surface} figure[data-section-figure="${leafSectionDepthTitle}"]`);
    const next = diagram.getByRole("button", { name: "İleri", exact: true });
    for (const [index, text] of [
      [1, /kütikulanın altında üst epidermis/],
      [2, /Sünger hücreleri arasındaki boşluklar/],
      [3, /ksilem üst yüze, floem alt yüze/],
      [4, /stoma sünger dokunun hava boşluklarına/],
    ] as const) {
      if (index > 1) await next.press("Enter");
      await expect(diagram.getByText(text)).toBeVisible();
      if (surface === ".guide-section") {
        await captureStudyDiagram(page, diagram.locator("svg"), info.outputPath(`yaprak-kesiti-${index}-320.png`));
      }
    }
    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: leafHabitatTableTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(12);
    const heading = page.getByRole("rowheader", { name: "Stoma açıklığı", exact: true });
    const stomata = table.getByRole("row").filter({ has: heading });
    const description = stomata.getByRole("cell", { name: /CAM bitkilerinde gece/ });
    await expect(description).toBeVisible();
    const references = (await description.getAttribute("headers"))?.split(" ");
    expect(references).toContain(await heading.getAttribute("id"));
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
