import { expect, test } from "@playwright/test";
import { forceSlopeSolutionTitle, forceSlopeTitle, threeForcesTitle } from "../../src/learning/mebiThreeForces";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("tracks three forces in equal time and reads mass from the graph in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=newton"],
    [".cheat-section", "cheatsheets?topic=detail-117"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const motionScope = `${surface} figure[data-section-figure="${threeForcesTitle}"]`;
    const motion = page.locator(motionScope);
    await motion.getByRole("slider", { name: /Geçen süre/ }).press("End");
    for (const [force, acceleration, displacement] of [[2, 1, 2], [4, 2, 4], [6, 3, 6]]) {
      await expect(motion.getByRole("listitem").filter({ hasText: `${force} N. İvme ${acceleration} m/s². 2 s sonunda yer değiştirme ${displacement} m.` })).toBeVisible();
    }

    const graphScope = `${surface} figure[data-section-figure="${forceSlopeTitle}"]`;
    const graph = page.locator(graphScope);
    const readout = graph.getByRole("listitem");
    await expect(readout).toContainText("Kuvvet farkı 2 N. İvme farkı 1 m/s². Eğim 2 kg.");
    await graph.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(readout).toContainText("Kuvvet farkı 4 N. İvme farkı 2 m/s². Eğim 2 kg.");
    await graph.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(readout).toContainText("Kuvvet farkı 6 N. İvme farkı 3 m/s². Eğim 2 kg.");
    const placementIssues = [];
    for (const scope of [motionScope, graphScope]) {
      const report = await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true });
      placementIssues.push(...report.issues);
    }
    expect(placementIssues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: "Kuvvet ve ivme verildiğinde kütleyi grafikten bul" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${forceSlopeSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem")).toContainText("Kuvvet farkı 4 N. İvme farkı 2 m/s². Eğim 2 kg.");
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("kuvvet-ivme-egimi.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
