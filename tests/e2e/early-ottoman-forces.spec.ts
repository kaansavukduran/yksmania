import { expect, test } from "@playwright/test";
import { earlyOttomanForcesExample, earlyOttomanForcesSource, earlyOttomanForcesTitle } from "../../src/learning/earlyOttomanForces";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares frontier fighters, regular units and auxiliary forces offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-askeri-teskilat"],
    [".cheat-section", "cheatsheets?topic=detail-234"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${earlyOttomanForcesTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    await expect(figure.getByRole("link", { name: "OGM Tarih 10 · İlk düzenli birlikler" }))
      .toHaveAttribute("href", earlyOttomanForcesSource);

    const picks = figure.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç" });
    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    for (const [name, clue] of [
      ["Alp ve gazi", "uç savaşçıları"],
      ["Uç toplulukları", "farklı türde katkılar"],
      ["Yaya", "savaşta gündelik"],
      ["Müsellem", "düzenli atlı birlik"],
      ["Azeb", "gönüllüler arasından"],
      ["Akıncı", "sınır boyunda keşif"],
    ]) {
      await expect(drawing.getByText(name, { exact: true })).toBeVisible();
      const control = picks.getByRole("button", { name, exact: true });
      await control.press("Enter");
      await expect(control).toHaveAttribute("aria-pressed", "true");
      await expect(figure.locator(".sf-readout")).toContainText(clue, { ignoreCase: true });
      await expect(table.getByRole("rowheader", { name, exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }

    if (reader === ".guide-section") {
      await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
      await drawing.screenshot({ path: info.outputPath("kuvvetler.png"), animations: "disabled" });
    }
    const example = page.locator(".worked-example").filter({ hasText: earlyOttomanForcesExample.title });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
      await expect(example.getByText(
        `Sonuç ve kontrol: ${earlyOttomanForcesExample.answer} ${earlyOttomanForcesExample.check}`, { exact: true },
      )).toBeVisible();
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
      await expect(example.getByText(`Sonuç: ${earlyOttomanForcesExample.answer}`, { exact: true })).toBeVisible();
      await expect(example.getByText(`Kontrol: ${earlyOttomanForcesExample.check}`, { exact: true })).toBeVisible();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
