import { expect, test } from "@playwright/test";
import { phaseApplicationsTitle } from "../../src/learning/mebiPhaseApplications";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares all four source phase applications in the offline readers", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=maddenin-halleri", ".guide-section"], ["./#/cheatsheets?topic=detail-161", ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${phaseApplicationsTitle}"]`;
    const diagram = page.locator(scope);
    await expect(diagram).toContainText("LPG · Gaz ağırlıklı karışım → Sıvı ağırlıklı karışım");
    const next = diagram.getByRole("button", { name: "İleri", exact: true });
    for (const text of ["yaklaşık −162 °C", "Kapta sıvı ve buhar → Çıkışta genişleyen gaz", "İç ortamdan enerji alan soğutucu buharlaşır"]) {
      await next.press("Enter");
      await expect(diagram).toContainText(text, { ignoreCase: true });
    }
    const table = page.locator(section).filter({ has: page.getByRole("heading", { name: phaseApplicationsTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(5);
    await expect(table.getByRole("row").nth(4)).toContainText("Enerji alarak buharlaşma");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
