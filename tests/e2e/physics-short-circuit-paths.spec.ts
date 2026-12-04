import { expect, test } from "@playwright/test";
import { shortCircuitExampleTitle, shortCircuitPathsTitle } from "../../src/learning/shortCircuitPaths";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("üç kısa devre dalı çevrimdışı açılır ve kaynak ile lamba akımı ayrı okunur", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  const circuits = [
    { name: "İki lambanın altında tel", voltage: "4", lamp: "1", source: "2" },
    { name: "Tek lambanın üstünde tel", voltage: "4,8", lamp: "1,2", source: "1,2" },
    { name: "Ampermetre yan kolda", voltage: "4,8", lamp: "1,2", source: "1,2" },
  ];
  for (const [surface, route] of [
    [".guide-section", "lesson?id=elektrik-akimi"],
    [".cheat-section", "cheatsheets?topic=detail-123"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${shortCircuitPathsTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const back = figure.getByRole("button", { name: "Geri", exact: true });
    for (const circuit of circuits) {
      await figure.getByRole("button", { name: circuit.name, exact: true }).press("Enter");
      await expect(figure.getByRole("listitem").filter({ hasText: `Düğüm farkı ${circuit.voltage} V. Lamba başına ${circuit.lamp} A.` })).toBeVisible();
      await expect(figure.getByRole("listitem").filter({ hasText: `Kaynak akımı ${circuit.source} A.` })).toBeVisible();
      await next.press("Enter");
      await expect(figure.getByRole("listitem").filter({ hasText: "Düğüm farkı 0 V. Lamba başına 0 A." })).toBeVisible();
      await expect(figure.getByRole("listitem").filter({ hasText: "Kaynak akımı 6 A." })).toBeVisible();
      if (circuit.name === "Ampermetre yan kolda") {
        await expect(graphic.getByText("A", { exact: true })).toBeVisible();
        await expect(graphic.getByText("V", { exact: true })).toBeVisible();
        await expect(figure.getByRole("listitem").filter({ hasText: "Voltmetreyle seri kolda akım 0 A." })).toBeVisible();
      }
      await back.press("Enter");
    }
    await graphic.getByText("Altta tel", { exact: true }).click();
    await expect(figure.getByRole("button", { name: "İki lambanın altında tel", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(figure.getByRole("listitem").filter({ hasText: "Kaynak akımı 2 A." })).toBeVisible();

    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: shortCircuitPathsTitle, exact: true }) });
    await expect(section.getByRole("row")).toHaveCount(4);
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: shortCircuitExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${shortCircuitExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Düğüm farkı 0 V. Lamba başına 0 A." })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("kisa-devre.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
