import { expect, test } from "@playwright/test";
import { plateDropSourceUrl, plateDropTitle } from "../../src/learning/plateDropEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reuses the oil drop model offline in the lesson and quick sheet", async ({ page, context }, info) => {
  test.setTimeout(65000);
  await page.setViewportSize({ width: 320, height: 870 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const initial = learning(await storage(page));
  const selector = `figure[data-section-figure="${plateDropTitle}"]`;
  for (const [route, parent] of [
    ["lesson?id=duzgun-alan-paralel-levhalar", ".guide-section"],
    ["cheatsheets?topic=detail-378", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const model = page.locator(`${parent} ${selector}`);
    await expect(model.getByRole("img")).toBeVisible();
    const voltage = model.getByRole("slider");
    await voltage.press("End");
    await expect(model).toContainText("ivme yukarı");
    await expect(model).toContainText("hız ilk anda hâlâ aşağıdır");
    expect((await page.evaluate(svgLayoutAudit, { scope: `${parent} ${selector}` })).issues).toEqual([]);
    if (parent === ".guide-section") {
      await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("gerilim-artinca-320.png"));
    }
    await voltage.press("Home");
    await expect(model).toContainText("ivme aşağı");
    await voltage.press("ArrowRight");
    await voltage.press("ArrowRight");
    await expect(model).toContainText("ivme sıfır");
    await expect(model).toContainText("sabit hızla ilerler");
  }
  await page.goto("./#/topic?id=detail-378&mode=questions");
  const region = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true });
  const expand = region.getByRole("button", { name: /^Tümünü göster/ });
  if (await expand.isVisible()) await expand.press("Enter");
  const official = region.locator(".osym-pattern").filter({ hasText: "2026 AYT · Fen Bilimleri · 5. soru" });
  await expect(official.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", plateDropSourceUrl);
  const original = page.locator(".past-exam-reference").filter({ has: page.getByRole("heading", { name: "Sabit hızla inen damlanın kuvvet dengesi", exact: true }) });
  const setup = original.getByRole("img", { name: "Levhalar arasındaki boncuk" });
  await expect(setup).toBeVisible();
  await expect(setup).toHaveAccessibleDescription(/Pozitif üst levha/);
  await expect(original.getByText("Net kuvvet", { exact: true })).toHaveCount(0);
  await original.getByRole("button", { name: "Çözümü adım adım aç" }).press("Enter");
  await expect(original.getByRole("rowheader", { name: "Elektrik kuvveti", exact: true })).toBeVisible();
  const next = original.getByRole("button", { name: "Sonraki çözüm adımı" });
  await next.press("Enter");
  await expect(original.getByRole("cell", { name: "−mg/4", exact: true })).toBeVisible();
  await next.press("Enter");
  await expect(original).toContainText("İvme aşağı yönde g/4, hız ilk anda yukarı yönde.");
  expect(learning(await storage(page))).toEqual(initial);
});
