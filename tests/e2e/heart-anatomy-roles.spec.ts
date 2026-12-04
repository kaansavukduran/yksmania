import { expect, test } from "@playwright/test";
import {
  heartChambersTitle,
  heartPositionTitle,
  heartValvesTitle,
} from "../../src/learning/heartAnatomyEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("locates the heart, its chambers and four valves in both offline readers", async ({
  page,
  context,
}, info) => {
  test.setTimeout(130_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=dolasim-kalp"],
    [".cheat-section", "cheatsheets?topic=detail-311"],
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

    const position = diagram(heartPositionTitle);
    await expect(position.getByRole("img")).toContainText("Göğüs kemiği");
    expect(await audit(heartPositionTitle)).toMatchObject({ issues: [] });
    await position
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    for (const name of ["Perikart", "Epikart", "Miyokart", "Endokart"]) {
      await expect(
        position.getByRole("img").getByText(name, { exact: true }),
      ).toBeVisible();
    }
    expect(await audit(heartPositionTitle)).toMatchObject({ issues: [] });

    const chambers = diagram(heartChambersTitle);
    await expect(chambers.getByRole("img")).toContainText("Akciğer atardamarı");
    await expect(chambers.getByRole("img")).toContainText("Septum");
    for (const name of [
      "Sağ kulakçık",
      "Sağ karıncık",
      "Sol kulakçık",
      "Sol karıncık",
    ]) {
      await expect(
        chambers.getByRole("img").getByText(name, { exact: true }),
      ).toBeVisible();
    }
    expect(await audit(heartChambersTitle)).toMatchObject({ issues: [] });
    await chambers
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(chambers.getByRole("img")).toContainText(
      "Akciğer toplardamarları",
    );
    await expect(
      chambers.getByRole("img").getByText("Aort", { exact: true }),
    ).toBeVisible();
    expect(await audit(heartChambersTitle)).toMatchObject({ issues: [] });
    if (surface === ".guide-section")
      await captureStudyDiagram(
        page,
        chambers.getByRole("img"),
        info.outputPath("kalp-odaciklari-320.png"),
      );

    const valves = diagram(heartValvesTitle);
    await expect(valves).toContainText("Korda ve papiller kas");
    for (const name of ["Triküspit", "Mitral", "Pulmoner", "Aort kapağı"]) {
      await expect(
        valves.getByRole("img").getByText(name, { exact: true }),
      ).toBeVisible();
    }
    expect(await audit(heartValvesTitle)).toMatchObject({ issues: [] });
    await valves
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(valves).toContainText("sağ karıncığın");
    expect(await audit(heartValvesTitle)).toMatchObject({ issues: [] });
    if (surface === ".guide-section")
      await captureStudyDiagram(
        page,
        valves.getByRole("img"),
        info.outputPath("kalp-kapaklari-320.png"),
      );
  }
  expect(learning(await storage(page))).toEqual(before);
});
