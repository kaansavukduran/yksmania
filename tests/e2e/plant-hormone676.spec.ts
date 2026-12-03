import { expect, test } from "@playwright/test";
import { cytokininBudTitle, gibberellinResultsTitle, maizeGibberellinTitle, waterStressHormoneTitle } from "../../src/learning/plantHormoneEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("reads the controlled maize experiment, lateral bud and ABA diagram offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [route, surface] of [
    ["lesson?id=bitki-hormonlari", ".guide-section"],
    ["cheatsheets?topic=detail-351", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    for (const [title, width, file] of [[maizeGibberellinTitle, 622, "misir-deneyi"], [cytokininBudTitle, 900, "yan-surgun"]] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => open.getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(width);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await dialog.screenshot({ path: info.outputPath(`${file}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }

    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: gibberellinResultsTitle, exact: true }) });
    const table = section.getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(5);
    const rowHeading = page.getByRole("rowheader", { name: "50 mg/L GA₃", exact: true });
    const rate = table.getByRole("row").filter({ has: rowHeading }).getByRole("cell", { name: /anlamlı fark gösterilmemiş/ });
    await expect(rate).toBeVisible();
    expect((await rate.getAttribute("headers"))?.split(" ")).toContain(await rowHeading.getAttribute("id"));
    const aba = page.locator(`${surface} figure[data-section-figure="${waterStressHormoneTitle}"]`).locator("svg");
    await expect(aba.getByText("Açıklık daralır", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, aba, info.outputPath("aba-320.png"));
  }

  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
