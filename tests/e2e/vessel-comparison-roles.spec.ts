import { expect, test } from "@playwright/test";
import {
  vesselProfilesTitle,
  vesselWallTitle,
} from "../../src/learning/vesselComparisonEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares vessel walls and keeps area, flow speed and pressure distinct offline", async ({
  page,
  context,
}, info) => {
  test.setTimeout(125_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=dolasim-damarlar-starling"],
    [".cheat-section", "cheatsheets?topic=detail-312"],
  ]) {
    const selector = (title: string) =>
      `${surface} figure[data-section-figure="${title}"]`;
    const diagram = (title: string) => page.locator(selector(title));
    const audit = (title: string) =>
      page.evaluate(svgLayoutAudit, {
        scope: selector(title),
        figuresOnly: true,
      });
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);

    const wall = diagram(vesselWallTitle);
    await expect(
      wall.getByRole("img").getByText("Düz kas", { exact: true }),
    ).toBeVisible();
    expect(await audit(vesselWallTitle)).toMatchObject({ issues: [] });
    await wall
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(wall.getByRole("img")).toContainText("Tek katlı endotel");
    expect(await audit(vesselWallTitle)).toMatchObject({ issues: [] });
    await wall
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(wall).toContainText("lümeni görece geniş");
    expect(await audit(vesselWallTitle)).toMatchObject({ issues: [] });

    const profiles = diagram(vesselProfilesTitle);
    await expect(profiles.getByRole("img")).toContainText(
      "Toplam kesit alanı (cm²)",
    );
    await expect(profiles).toContainText("Kılcal: 2.800 cm²");
    expect(await audit(vesselProfilesTitle)).toMatchObject({ issues: [] });
    await profiles
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(profiles.getByRole("img")).toContainText(
      "Ortalama hız (cm/s)",
    );
    await expect(profiles).toContainText("Kılcal: 0,04 cm/s");
    expect(await audit(vesselProfilesTitle)).toMatchObject({ issues: [] });
    await profiles
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(profiles.getByRole("img")).toContainText(
      "Ortalama basınç (mmHg)",
    );
    await expect(profiles).toContainText("Aort: 100 mmHg");
    expect(await audit(vesselProfilesTitle)).toMatchObject({ issues: [] });
    if (surface === ".guide-section")
      await captureStudyDiagram(
        page,
        profiles.getByRole("img"),
        info.outputPath("damar-basinci-320.png"),
      );
  }
  expect(learning(await storage(page))).toEqual(before);
});
