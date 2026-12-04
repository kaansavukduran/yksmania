import { expect, test } from "@playwright/test";
import { osmosisTubeExampleTitle, osmosisTubeTitle } from "../../src/learning/osmosisTube";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("ozmoz borusu iki okuyucuda suyu aktarır, şekeri ve toplam hacmi korur", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  const destinations = [
    [".guide-section", "lesson?id=hucre-zarinda-madde-alisverisleri"],
    [".cheat-section", "cheatsheets?topic=detail-12"],
  ];
  for (const [surface, route] of destinations) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${osmosisTubeTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "Model adımı", exact: true });
    await expect(figure.getByText("Sol 100 mL, sağ 100 mL. Toplam 200 mL.", { exact: true })).toBeVisible();

    await slider.press("End");
    await expect(graphic.getByText("90 mL", { exact: true })).toBeVisible();
    await expect(graphic.getByText("110 mL", { exact: true })).toBeVisible();
    await expect(graphic.getByText("4 g şeker", { exact: true })).toBeVisible();
    await expect(graphic.getByText("10 g şeker", { exact: true })).toBeVisible();
    await expect(figure.getByText("Net su yönü soldan sağa.", { exact: true })).toBeVisible();
    await expect(figure.getByText("100 mL başına şeker: sol 4,44 g, sağ 9,09 g.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, graphic, info.outputPath("ozmoz-borusu.png"));

    await figure.getByRole("button", { name: "Sol daha derişik", exact: true }).press("Enter");
    await expect(figure.getByText("Sol 110 mL, sağ 90 mL. Toplam 200 mL.", { exact: true })).toBeVisible();
    await expect(figure.getByText("Net su yönü sağdan sola.", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "Başlangıç derişimleri eşit", exact: true }).press("Enter");
    await expect(figure.getByText("Kollar arasında net su geçişi sıfır.", { exact: true })).toBeVisible();
    await expect(figure.getByText("Sol 100 mL, sağ 100 mL. Toplam 200 mL.", { exact: true })).toBeVisible();
    await graphic.getByText("Sol derişik", { exact: true }).click();
    await expect(figure.getByRole("button", { name: "Sol daha derişik", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(figure.getByText("Net su yönü sağdan sola.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: osmosisTubeTitle, exact: true }) });
    await expect(section.getByRole("row")).toHaveCount(4);
    const example = page.locator(".worked-example").filter({ hasText: osmosisTubeExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${osmosisTubeExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByText("Sol 90 mL, sağ 110 mL. Toplam 200 mL.", { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
