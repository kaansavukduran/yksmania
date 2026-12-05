import { expect, test } from "@playwright/test";
import { beratSourceUrl, ottomanDocumentTitle } from "../../src/learning/ottomanDocumentEvidence";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reveals the document types and missing evidence one decision at a time", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  await openCourse(page, { lesson: "osmanli-medeniyeti", search: "Osmanlı medeniyeti" });
  const before = learning(await storage(page));
  await context.setOffline(true);
  const answers = ["Ferman", "Berat", "Kanıt eksik"];

  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-medeniyeti"],
    [".cheat-section", "cheatsheets?topic=detail-235"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${ottomanDocumentTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    await expect(figure.getByRole("link", { name: "TDV İslâm Ansiklopedisi · Berat" })).toHaveAttribute("href", beratSourceUrl);
    await expect(drawing.getByText("?", { exact: true })).toHaveCount(3);
    const section = page.locator(reader).filter({ has: page.locator(selector) });
    await expect(section.getByRole("table").getByRole("rowheader")).toHaveCount(3);
    await expect(section.getByRole("table").getByRole("cell", { name: /Belgenin üstünde tuğra/ })).toBeVisible();
    for (const [index, answer] of answers.entries()) {
      for (const later of answers.slice(index)) await expect(drawing.getByText(later, { exact: true })).toHaveCount(0);
      await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(drawing.getByText(answer, { exact: true })).toBeVisible();
      await expect(drawing.getByText("?", { exact: true })).toHaveCount(2 - index);
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    await expect(figure).toContainText("İki belgede de tuğra olabilir");
    if (reader === ".guide-section") {
      await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
      await drawing.screenshot({ path: info.outputPath("ferman-ve-berat.png"), animations: "disabled" });
    }
    await figure.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(drawing.getByText("Kanıt eksik", { exact: true })).toHaveCount(0);
  }
  expect(learning(await storage(page))).toEqual(before);
});
