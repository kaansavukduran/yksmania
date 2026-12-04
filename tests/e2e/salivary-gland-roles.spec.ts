import { expect, test } from "@playwright/test";
import {
  hepatopancreaticJunctionTitle,
  salivaryGlandsTitle,
} from "../../src/learning/salivaryGlandEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads salivary gland views and separate digestive ducts in both offline readers", async ({
  page,
  context,
}, info) => {
  test.setTimeout(130_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, mouthRoute, hepaticRoute, pancreaticRoute] of [
    [
      ".guide-section",
      "lesson?id=sindirim-agiz-yutak-yemek-borusu",
      "lesson?id=sindirim-karaciger-safra",
      "lesson?id=sindirim-pankreas",
    ],
    [
      ".cheat-section",
      "cheatsheets?topic=detail-305",
      "cheatsheets?topic=detail-309",
      "cheatsheets?topic=detail-310",
    ],
  ]) {
    const selector = (title: string) =>
      `${surface} figure[data-section-figure="${title}"]`;
    const diagram = (title: string) => page.locator(selector(title));
    const navigate = async (route: string) => {
      await page.goto(`./#/${route}`);
      expect((await page.reload())?.fromServiceWorker()).toBe(true);
    };
    const audit = (title: string) =>
      page.evaluate(svgLayoutAudit, {
        scope: selector(title),
        figuresOnly: true,
      });
    await navigate(mouthRoute);
    const glands = diagram(salivaryGlandsTitle);
    for (const label of ["Kulak altı", "Dil altı", "Çene altı"]) {
      await expect(
        glands.getByRole("img").getByText(label, { exact: true }),
      ).toBeVisible();
    }
    await expect(glands).toContainText("Her renkte iki bez var");
    expect(await audit(salivaryGlandsTitle)).toMatchObject({ issues: [] });
    await glands
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(glands).toContainText("yanağın iç yüzüne");
    expect(await audit(salivaryGlandsTitle)).toMatchObject({ issues: [] });
    if (surface === ".guide-section")
      await captureStudyDiagram(
        page,
        glands.getByRole("img"),
        info.outputPath("tukuruk-bezleri-320.png"),
      );

    await navigate(hepaticRoute);
    await expect(
      diagram("Hepatositten duodenuma safra akışı").getByRole("img"),
    ).toContainText("sistik");
    const junction = diagram(hepatopancreaticJunctionTitle);
    await expect(junction.getByRole("img")).toContainText("Koledok");
    await expect(junction.getByRole("img")).toContainText("Wirsung");
    expect(await audit(hepatopancreaticJunctionTitle)).toMatchObject({
      issues: [],
    });
    await junction
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(junction).toContainText("Vater kabarcığıdır");
    expect(await audit(hepatopancreaticJunctionTitle)).toMatchObject({
      issues: [],
    });
    if (surface === ".guide-section")
      await captureStudyDiagram(
        page,
        junction.getByRole("img"),
        info.outputPath("pankreas-safra-320.png"),
      );

    await navigate(pancreaticRoute);
    const pancreas = diagram("Midenin arkasında bir karma bez").getByRole(
      "img",
    );
    await expect(pancreas).toContainText("Wirsung: pankreas sıvısı");
    await expect(pancreas).toContainText("koledok (safra)");
  }
  expect(learning(await storage(page))).toEqual(before);
});
