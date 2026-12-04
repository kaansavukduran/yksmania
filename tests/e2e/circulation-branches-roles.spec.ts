import { expect, test } from "@playwright/test";
import { circulationBranchesTitle } from "../../src/learning/circulationBranchesEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows conduction, regulation and blood through the lung and body branches offline", async ({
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
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);

    const conduction = diagram("Ritmin başlangıcı ve iletim sırası");
    for (const stage of [
      "Atriyumlar",
      "AV düğüm",
      "His demeti",
      "Purkinje ağı",
    ]) {
      await conduction
        .getByRole("button", { name: "İleri", exact: true })
        .press("Enter");
      await expect(conduction).toContainText(stage);
    }
    const regulation = page
      .locator(surface)
      .getByRole("table")
      .filter({
        has: page.getByRole("columnheader", { name: "Düzenleyici yol" }),
      });
    await expect(
      regulation.getByRole("row", { name: /Parasempatik sinir/ }),
    ).toContainText("asetilkolin");
    await expect(
      regulation.getByRole("row", { name: /Sempatik sinir/ }),
    ).toContainText("noradrenalin");

    const map = diagram(circulationBranchesTitle);
    await expect(
      map.getByRole("img").getByText("Akciğer", { exact: true }),
    ).toHaveCount(2);
    expect(
      await page.evaluate(svgLayoutAudit, {
        scope: selector(circulationBranchesTitle),
        figuresOnly: true,
      }),
    ).toMatchObject({ issues: [] });
    for (const label of [
      "Baş kılcalları",
      "Bağırsak kılcalları",
      "Böbrek kılcalları",
      "Bacak kılcalları",
    ]) {
      await map
        .getByRole("button", { name: "İleri", exact: true })
        .press("Enter");
      await expect(
        map.getByRole("img").getByText(label, { exact: true }),
      ).toBeVisible();
      expect(
        await page.evaluate(svgLayoutAudit, {
          scope: selector(circulationBranchesTitle),
          figuresOnly: true,
        }),
      ).toMatchObject({ issues: [] });
      if (label === "Bağırsak kılcalları") {
        await expect(map.getByRole("img")).toContainText("Kapı damarı");
        await expect(
          map.getByRole("img").getByText("Karaciğer", { exact: true }),
        ).toBeVisible();
        if (surface === ".guide-section")
          await captureStudyDiagram(
            page,
            map.getByRole("img"),
            info.outputPath("kapi-dolasimi-320.png"),
          );
      }
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
