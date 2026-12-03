import { expect, test } from "@playwright/test";
import { grapeLeafTitle, leafAttachmentTitle, locustLeafTitle, maizeLeafTitle, maizeSheathTitle } from "../../src/learning/leafOuterEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("inspects leaf blades, veins, and their attachment offline", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [route, surface] of [
    ["lesson?id=ayt-yaprak-yapisi", ".guide-section"],
    ["cheatsheets?topic=detail-348", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    for (const [title, width, key] of [
      [grapeLeafTitle, 880, "asma"], [locustLeafTitle, 880, "akasya"],
      [maizeLeafTitle, 660, "damar"], [maizeSheathTitle, 597, "kin"],
    ] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      const photo = open.getByRole("img");
      await expect.poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(width);
      await open.press("Enter");
      const viewer = page.getByRole("dialog", { name: title, exact: true });
      await expect(viewer.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await viewer.screenshot({ path: info.outputPath(`yaprak-${key}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
    const figure = page.locator(`${surface} figure[data-section-figure="${leafAttachmentTitle}"]`);
    const diagram = figure.locator("svg");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [step, prompt] of [[1, /Dar sapı ayadan gövdeye/], [2, /Yaprağın tabanı kın olarak gövdeyi sarar/]] as const) {
      if (step === 2) await next.press("Enter");
      await expect(figure.getByText(prompt)).toBeVisible();
      expect(await diagram.evaluate((svg) => {
        const view = svg.getBoundingClientRect();
        return [...svg.querySelectorAll("text")].every((label) => {
          const box = label.getBoundingClientRect();
          return box.left >= view.left - 1 && box.right <= view.right + 1 &&
            box.top >= view.top - 1 && box.bottom <= view.bottom + 1;
        });
      })).toBe(true);
      if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath(`yaprak-baglanti-${step}-320.png`));
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
