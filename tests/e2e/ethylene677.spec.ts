import { expect, test } from "@playwright/test";
import { autumnLeafFallTitle, ethyleneVentilationTitle, roseAbscissionResultsTitle, roseAbscissionTitle } from "../../src/learning/ethyleneEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares observed rose abscission and uses the ventilation diagram without learning credit", async ({ page, context }, info) => {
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
    for (const [title, width, filename] of [[roseAbscissionTitle, 1122, "gul"], [autumnLeafFallTitle, 638, "sonbahar"]] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => open.getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(width);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await dialog.screenshot({ path: info.outputPath(`${filename}-320.png`) });
      if (title === roseAbscissionTitle) {
        const zoomIn = dialog.getByRole("button", { name: "Görseli büyüt", exact: true });
        for (let step = 0; step < 4; step++) await zoomIn.press("Enter");
        await expect(dialog.getByLabel("Görsel yakınlaştırması")).toHaveText("%300");
        const canvas = dialog.getByLabel("Büyütülmüş görsel. Yön tuşlarıyla kaydırabilirsin.");
        await canvas.press("ArrowRight");
        await expect.poll(() => canvas.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
        if (surface === ".guide-section") await dialog.screenshot({ path: info.outputPath("gul-300-yakin-320.png") });
      }
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }

    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: roseAbscissionResultsTitle, exact: true }) });
    const table = section.getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(5);
    const heading = page.getByRole("rowheader", { name: "ETH · Etilen açığa çıkaran işlem", exact: true });
    const day = table.getByRole("row").filter({ has: heading }).getByRole("cell", { name: "Yaklaşık 4. gün", exact: true });
    await expect(day).toBeVisible();
    expect((await day.getAttribute("headers"))?.split(" ")).toContain(await heading.getAttribute("id"));

    const figure = page.locator(`${surface} figure[data-section-figure="${ethyleneVentilationTitle}"]`);
    await expect(figure.getByText(/aynı kalsa bile zamanla kapta birikebilir/)).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByText(/hâlâ etilen üretebilir/)).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.locator("svg"), info.outputPath("hava-degisimi-320.png"));
  }

  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
