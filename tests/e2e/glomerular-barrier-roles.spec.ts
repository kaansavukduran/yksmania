import { expect, test } from "@playwright/test";
import { glomerularBarrierTitle } from "../../src/learning/urinaryEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares what crosses the glomerular barrier offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=nefron-isleyisi"],
    [".cheat-section", "cheatsheets?topic=detail-320"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${glomerularBarrierTitle}"]`;
    const model = page.locator(scope);
    const graphic = model.getByRole("img");
    const geometry = () => graphic.locator("path,line,polygon").evaluateAll((items) =>
      items.map((item) => [item.getAttribute("d"), item.getAttribute("points"), item.getAttribute("y2")])
    );
    for (const label of ["Pencereli endotel", "Bazal membran", "Podosit ayakları"]) {
      await expect(graphic.getByText(label, { exact: true })).toBeVisible();
    }
    await expect(graphic.getByText("Küçük madde", { exact: true })).toBeVisible();
    const crossings = await geometry();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(graphic.getByText("Büyük yapı", { exact: true })).toBeVisible();
    await expect(graphic.getByText("Küçük madde", { exact: true })).toHaveCount(0);
    await expect(model.getByText(/büyük plazma proteinlerinin çoğu kanda kalır/)).toBeVisible();
    expect(await geometry()).not.toEqual(crossings);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, graphic, info.outputPath("glomerulus-bariyeri-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
