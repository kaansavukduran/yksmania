import { expect, test } from "@playwright/test";
import { ottomanTwoFrontsExample, ottomanTwoFrontsTitle } from "../../src/learning/ottomanTwoFronts";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares two regions on the same visible timeline offline", async ({ page, context }, info) => {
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
    const scope = `${reader} figure[data-section-figure="${ottomanTwoFrontsTitle}"]`;
    const figure = page.locator(scope);
    const image = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [step, detail] of ["batıdaki konumunu", "gerilimi artırdı", "merkezî otorite sarsıldı"].entries()) {
      if (step) await next.press("Enter");
      await expect(figure.getByText(new RegExp(detail))).toBeVisible();
      for (const year of ["1396", "1400", "1402"]) await expect(image.getByText(year, { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
      if (reader === ".guide-section" && step === 2) await captureStudyDiagram(page, image, info.outputPath("iki-bolge.png"));
    }
    const example = page.locator(".worked-example").filter({ hasText: ottomanTwoFrontsExample.title });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(example.getByText(/gerilimi açıklamak için tek başına/i)).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
