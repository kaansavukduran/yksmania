import { expect, test } from "@playwright/test";
import {
  inflammationTitle,
  interferonSignalTitle,
} from "../../src/learning/innateDefenseEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows local inflammation and cell signaling as separate offline processes", async ({
  page,
  context,
}, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=bagisiklik-sistemi"],
    [".cheat-section", "cheatsheets?topic=detail-315"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    for (const [title, phases] of [
      [
        inflammationTitle,
        [
          "Mast hücresi sinyal verir",
          "Damar genişler",
          "Sıvı dokuya çıkar",
          "Fagosit bölgeye geçer",
        ],
      ],
      [
        interferonSignalTitle,
        [
          "İnterferon salınır",
          "Komşu hücre sinyali algılar",
          "Savunma yanıtı başlar",
        ],
      ],
    ] as const) {
      const scope = `${surface} figure[data-section-figure="${title}"]`;
      const figure = page.locator(scope);
      const diagram = figure.getByRole("img");
      const next = figure.getByRole("button", { name: "İleri", exact: true });
      for (const [index, phase] of phases.entries()) {
        if (index > 0) await next.press("Enter");
        await expect(
          diagram.getByText(phase, { exact: true }).first(),
        ).toBeVisible();
        expect(
          await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true }),
        ).toMatchObject({ issues: [] });
      }
      await expect(next).toBeDisabled();
      if (surface === ".guide-section")
        await captureStudyDiagram(
          page,
          diagram,
          info.outputPath(
            `${title === inflammationTitle ? "yangı" : "interferon"}-320.png`,
          ),
        );
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
