import { expect, test } from "@playwright/test";
import { analysisBranches, analyticalBranchesTitle } from "../../src/learning/disciplineBranches";
import { disciplineRows210, disciplineSection210 } from "../../src/learning/depth210";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads seven questions and splits analytical results across the offline course", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=kimya-disiplinleri", ".guide-section"],
    ["./#/cheatsheets?topic=detail-140", ".cheat-section"],
    ["./#/academy?id=bilesim-dedektifi", ".academy-example"],
  ]) {
    await page.goto(route);
    if (section === ".academy-example") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-example > summary").filter({ hasText: analyticalBranchesTitle }).press("Enter");
    } else {
      const scopes = [
        [disciplineSection210.title, 8],
        [analyticalBranchesTitle, 3],
      ] as const;
      for (const [title, rows] of scopes) {
        const table = page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) }).getByRole("table");
        await expect(table.getByRole("row")).toHaveCount(rows);
      }
      const scope = `${section} figure[data-section-figure="${disciplineSection210.title}"]`;
      const figure = page.locator(scope);
      for (const [index, branch] of disciplineRows210.entries()) {
        if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
        const image = figure.getByRole("img");
        await expect(image.getByText(branch.name, { exact: true })).toBeVisible();
        await expect(image.getByText(branch.verb, { exact: true })).toBeVisible();
        await expect(figure).toContainText(branch.example[0].toLocaleLowerCase("tr-TR") + branch.example.slice(1));
      }
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

      const flames = page.locator(`${section} figure[data-section-figure="Analitik kimya: ne var, ne kadar var?"]`).getByRole("img");
      const colours = await flames.locator("polygon[style], path[style]").evaluateAll((shapes) =>
        shapes.map((shape) => getComputedStyle(shape).fill),
      );
      expect(colours).toEqual(["rgb(251, 187, 54)", "rgb(91, 201, 165)", "rgb(214, 64, 101)"]);
    }

    const scope = `${section} figure[data-section-figure="${analyticalBranchesTitle}"]`;
    const figure = page.locator(scope);
    for (const [index, branch] of analysisBranches.entries()) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.getByRole("img").getByText(branch.question, { exact: true })).toBeVisible();
      await expect(figure.getByRole("img").getByText(branch.finding, { exact: true })).toBeVisible();
      await expect(figure).toContainText(branch.sample);
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }

  expect(learning(await storage(page))).toEqual(before);
});
