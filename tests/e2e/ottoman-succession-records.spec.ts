import { expect, test } from "@playwright/test";
import { ottomanSuccessionTimelineSource, ottomanSuccessionTimelineTitle } from "../../src/learning/ottomanSuccessionRecords";
import { expectWholeWords, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the 1617 and 1618 succession records in both offline readers", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await openCourse(page, { lesson: "sultan-osmanli-merkez-teskilati", search: "Sultan ve Osmanlı Merkez Teşkilatı" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [reader, route] of [
    [".guide-section", "lesson?id=sultan-osmanli-merkez-teskilati"],
    [".cheat-section", "cheatsheets?topic=detail-237"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${ottomanSuccessionTimelineTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    await expect(figure).toHaveCount(1);
    await expect(figure.getByRole("link", { name: "TDV İslâm Ansiklopedisi · Veliaht", exact: true }))
      .toHaveAttribute("href", ottomanSuccessionTimelineSource);
    const previous = figure.getByRole("button", { name: "Geri", exact: true });
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(previous).toBeDisabled();
    for (const period of ["I. Murat", "Fatih dönemi", "1617"]) {
      await next.press("Enter");
      await expect(figure.locator(".sf-step-label")).toContainText(period);
    }
    await expect(figure.locator(".sf-readout")).toContainText("I. Ahmed ölünce yerine kardeşi I. Mustafa geçti");
    await next.press("Enter");
    await expect(figure.locator(".sf-readout")).toContainText("I. Ahmed’in oğlu II. Osman geçti");
    await expect(next).toBeDisabled();
    await expect(previous).toBeFocused();
    await previous.press("Enter");
    await expect(figure.locator(".sf-step-label")).toContainText("1617");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    await expect(table.getByRole("rowheader")).toHaveCount(5);
    await expect(table.getByRole("row", { name: /1617.*kardeşi I\. Mustafa/ })).toBeVisible();
    await expect(table.getByRole("row", { name: /1618.*yeğeni.*II\. Osman/ })).toBeVisible();
    await expectWholeWords(table);

    const example = page.locator(".worked-example").filter({ hasText: "1617 ve 1618’de kim tahta geçti?" });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(example.locator(selector).getByRole("img")).toBeVisible();
    await expect(example.locator(".worked-conclusion, .cheat-solution")).toContainText("1617’de kardeş, 1618’de yeğen");
  }
  expect(learning(await storage(page))).toEqual(before);
});
