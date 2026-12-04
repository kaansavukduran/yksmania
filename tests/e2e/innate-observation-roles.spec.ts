import { expect, test } from "@playwright/test";
import {
  nkCellImageTitle,
  phagocytosisTitle,
} from "../../src/learning/innateDefenseEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows phagocytosis stages and observes a real NK-cell micrograph offline", async ({
  page,
  context,
}, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=bagisiklik-sistemi"],
    [".cheat-section", "cheatsheets?topic=detail-315"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${phagocytosisTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [index, label] of [
      "Parçacık",
      "Fagozom",
      "Lizozom",
      "Sindirim bölmesi",
      "Kalıntı",
    ].entries()) {
      if (index > 0) await next.press("Enter");
      await expect(diagram.getByText(label, { exact: true })).toBeVisible();
      expect(
        await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true }),
      ).toMatchObject({ issues: [] });
      if (index === 2 && surface === ".guide-section")
        await captureStudyDiagram(
          page,
          diagram,
          info.outputPath("fagozom-lizozom-320.png"),
        );
    }
    await expect(next).toBeDisabled();
    const photo = page
      .locator(surface)
      .getByRole("figure", { name: nkCellImageTitle, exact: true })
      .getByRole("img");
    await expect(photo).toBeVisible();
    await expect
      .poll(() =>
        photo.evaluate((img: HTMLImageElement) => [
          img.naturalWidth,
          img.naturalHeight,
        ]),
      )
      .toEqual([2560, 1920]);
    await expect(
      page
        .locator(surface)
        .getByRole("link", {
          name: "NIAID · İnsan doğal öldürücü hücresi",
          exact: true,
        }),
    ).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
