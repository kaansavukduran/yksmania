import { expect, test } from "@playwright/test";
import { radialTransportSteps, radialTransportTitle, rootResourcesTitle } from "../../src/learning/radialRootTransport";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("traces root transport and compares water with minerals offline in both readers", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [route, surface] of [
    ["lesson?id=bitki-madde-tasinmasi", ".guide-section"],
    ["cheatsheets?topic=detail-349", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const figure = page.locator(`${surface} figure[data-section-figure="${radialTransportTitle}"]`);
    const svg = figure.getByRole("img");
    await expect(svg).toHaveAccessibleName(/Toprak ve emici tüy üstte/);
    for (const [index, step] of radialTransportSteps.entries()) {
      await expect(figure.getByText(step.explanation, { exact: true })).toBeVisible();
      await expect(figure.getByText(step.detail, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath(`kok-${index}-320.png`));
      if (index < radialTransportSteps.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    await figure.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(figure.getByText(radialTransportSteps[2].detail, { exact: true })).toBeVisible();

    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: rootResourcesTitle, exact: true }) }).getByRole("table");
    const micro = table.getByRole("rowheader", { name: "Mikroelement", exact: true });
    const zinc = table.getByRole("cell", { name: "Çinko bazı enzimlerin çalışması için gereklidir.", exact: true });
    await expect(zinc).toBeVisible();
    expect((await zinc.getAttribute("headers"))?.split(" ")).toContain(await micro.getAttribute("id"));
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
