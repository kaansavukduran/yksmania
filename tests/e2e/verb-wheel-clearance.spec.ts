import { test, expect } from "@playwright/test";
import { openGuideDrawings, svgLayoutAudit } from "./helpers/svgAudit";

test("each of the 36 verb forms fits the wheels and keeps suffixes clear of the rims", async ({ page }) => {
  test.setTimeout(90_000);
  await openGuideDrawings(page, "fiiller");
  const dial = page.locator(".verb-dial");
  const issues: string[] = [];
  for (const width of [320, 375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const moods = dial.getByRole("group", { name: /İç halka/ }).getByRole("button");
    const persons = dial.getByRole("group", { name: /Dış halka/ }).getByRole("button");
    await expect(moods).toHaveCount(6);
    await expect(persons).toHaveCount(6);
    for (let i = 0; i < 6; i++) {
      await moods.nth(i).press("Enter");
      for (let j = 0; j < 6; j++) {
        await persons.nth(j).press("Enter");
        await expect(moods.nth(i)).toHaveAttribute("aria-pressed", "true");
        await expect(persons.nth(j)).toHaveAttribute("aria-pressed", "true");
        const measured = await page.evaluate(svgLayoutAudit, { scope: ".verb-dial" });
        for (const issue of measured.issues) issues.push([width, i, j, issue.kind, issue.s].join(" "));
      }
    }
  }
  expect(issues).toEqual([]);
});
