import { expect, test } from "@playwright/test";
import { kayiMarkExample, kayiMarkTitle } from "../../src/learning/kayiMarkEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads the location and evidence limit of an artifact mark offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-kurulus-siyaseti"],
    [".cheat-section", "cheatsheets?topic=detail-233"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${reader} figure[data-section-figure="${kayiMarkTitle}"]`;
    const figure = page.locator(scope);
    const image = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [step, label] of ["Ok ucu · şema", "İki ok arasında yay", "Bakır para · şema"].entries()) {
      if (step) await next.press("Enter");
      await expect(image.getByText(label, { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
      if (reader === ".guide-section") await captureStudyDiagram(page, image, info.outputPath(`kayi-${step}.png`));
    }
    await expect(figure.getByText(/Amasya Müzesi kataloğu II\. Murad/)).toBeVisible();
    const example = page.locator(".worked-example").filter({ hasText: kayiMarkExample.title });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(example.getByText(/daha eski soy ilişkileri için başka tarihli/i)).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
