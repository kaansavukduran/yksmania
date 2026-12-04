import { expect, test } from "@playwright/test";
import { cardiacCycleClockTitle } from "../../src/learning/cardiacCycleEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows cardiac cycle timing, valve transitions and output offline", async ({
  page,
  context,
}, info) => {
  test.setTimeout(115_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=dolasim-kalp"],
    [".cheat-section", "cheatsheets?topic=detail-311"],
  ]) {
    const selector = (title: string) =>
      `${surface} figure[data-section-figure="${title}"]`;
    const diagram = (title: string) => page.locator(selector(title));
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const timing = diagram(cardiacCycleClockTitle);
    for (const label of [
      "S1",
      "S2",
      "0,15 s",
      "0,30 s",
      "0,40 s",
      "Örnek atım: 0,85 s",
    ]) {
      await expect(
        timing.getByRole("img").getByText(label, { exact: true }),
      ).toBeVisible();
    }
    expect(
      await page.evaluate(svgLayoutAudit, {
        scope: selector(cardiacCycleClockTitle),
        figuresOnly: true,
      }),
    ).toMatchObject({ issues: [] });
    await timing
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(timing).toContainText("AV kapakları kapanır (S1)");
    await timing
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(timing).toContainText("yarımay kapakları kapanır (S2)");
    if (surface === ".guide-section")
      await captureStudyDiagram(
        page,
        timing.getByRole("img"),
        info.outputPath("kalp-dongusu-320.png"),
      );

    const valves = diagram("Hacim sabit kasılmadan fırlatmaya");
    await valves
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(valves.getByRole("img")).toContainText("AV kapak kapalı");
    await expect(valves.getByRole("img")).toContainText("yarımay kapalı");
    await expect(valves.getByRole("img")).toContainText(
      "ventrikül hacmi: sabit",
    );

    const output = diagram("Atım hacminden dakikalık debiye");
    await expect(output).toContainText("5.250 mL/dk");
    await output
      .getByRole("slider", { name: "Atım sayısı" })
      .press("ArrowRight");
    await expect(output).toContainText("5.600 mL/dk");
    await expect(output.getByRole("img")).toContainText("çevrim 0,75 s");
  }
  expect(learning(await storage(page))).toEqual(before);
});
