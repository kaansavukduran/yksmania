import { expect, test } from "@playwright/test";
import {
  analCushionLocationTitle,
  ulcerRepairTitle,
} from "../../src/learning/digestiveHealthEvidence";
import { absorptionVesselTitle } from "../../src/learning/nutrientAbsorptionEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares digestive tissues and water balance in both offline readers", async ({
  page,
  context,
}, info) => {
  test.setTimeout(130_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, stomach, intestine] of [
    [
      ".guide-section",
      "lesson?id=sindirim-mide",
      "lesson?id=sindirim-bagirsaklar",
    ],
    [
      ".cheat-section",
      "cheatsheets?topic=detail-306",
      "cheatsheets?topic=detail-307",
    ],
  ]) {
    const selector = (title: string) =>
      `${surface} figure[data-section-figure="${title}"]`;
    const diagram = (title: string) => page.locator(selector(title));
    const audit = (title: string) =>
      page.evaluate(svgLayoutAudit, {
        scope: selector(title),
        figuresOnly: true,
      });
    await page.goto(`./#/${stomach}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const repair = diagram(ulcerRepairTitle);
    await expect(
      repair.getByRole("img").getByText("Açık yüzey", { exact: true }),
    ).toBeVisible();
    expect(await audit(ulcerRepairTitle)).toMatchObject({ issues: [] });
    for (const text of ["alanı azalabilir", "Kesin süre", "önceki dokudan"]) {
      await repair
        .getByRole("button", { name: "İleri", exact: true })
        .press("Enter");
      await expect(repair).toContainText(text);
      expect(await audit(ulcerRepairTitle)).toMatchObject({ issues: [] });
    }
    await expect(
      repair.getByRole("img").getByText("İyileşme izi", { exact: true }),
    ).toBeVisible();

    await page.goto(`./#/${intestine}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const cushions = diagram(analCushionLocationTitle);
    await expect(
      cushions.getByRole("img").getByText("İç bölge", { exact: true }),
    ).toBeVisible();
    await expect(cushions).toContainText("çizginin üstündeki");
    expect(await audit(analCushionLocationTitle)).toMatchObject({ issues: [] });
    await cushions
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(
      cushions.getByRole("img").getByText("Dış bölge", { exact: true }),
    ).toBeVisible();
    await expect(cushions).toContainText("çizginin altında");
    expect(await audit(analCushionLocationTitle)).toMatchObject({ issues: [] });
    if (surface === ".guide-section")
      await captureStudyDiagram(
        page,
        cushions.getByRole("img"),
        info.outputPath("anal-kanal-320.png"),
      );

    const transit = page
      .locator(surface)
      .getByRole("table")
      .filter({
        has: page.getByRole("columnheader", { name: "Bağırsakta değişen" }),
      });
    await expect(transit.getByRole("row", { name: /Kabızlık/ })).toContainText(
      "kuru ve sert",
    );
    await expect(transit.getByRole("row", { name: /İshal/ })).toContainText(
      "elektrolit kaybı",
    );

    const routes = diagram(absorptionVesselTitle);
    await routes
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(routes).toContainText("Peke sarnıcı");
  }
  expect(learning(await storage(page))).toEqual(before);
});
