import { expect, test } from "@playwright/test";
import { connectiveMatrixTitle, coveringEpitheliumTitle, secretoryEpitheliumTitle, tasteEpitheliumTitle } from "../../src/learning/epithelialTissueEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads tissue models and the two original micrographs in both readers offline", async ({ page, context }, info) => {
  test.setTimeout(80_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=duyu-organlari-deri"],
    [".cheat-section", "cheatsheets?topic=detail-298"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;

    const taste = page.locator(selector(tasteEpitheliumTitle));
    await expect(taste.getByRole("img")).toContainText("Tat açıklığı");
    await taste.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(taste.getByRole("img")).toContainText("Duyu siniri");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(tasteEpitheliumTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, taste.getByRole("img"), info.outputPath("tat-tomurcugu-320.png"));

    const matrix = page.locator(selector(connectiveMatrixTitle));
    await matrix.getByRole("img").getByText("Fibroblast", { exact: true }).click();
    await expect(matrix).toContainText("lifler ve temel maddenin bileşenlerini üretir");
    await matrix.getByRole("button", { name: "Kılcal damar", exact: true }).press("Enter");
    await expect(matrix).toContainText("kılcal damar ile hücreler arasındaki madde alışverişine");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(connectiveMatrixTitle), figuresOnly: true })).toMatchObject({ issues: [] });

    for (const [title, width, height, licence, evidence] of [
      [secretoryEpitheliumTitle, 641, 768, "CC BY 4.0", "bezin iç boşluğudur"],
      [coveringEpitheliumTitle, 1069, 741, "CC0 1.0", "koyu çekirdekler yüzey boyunca"],
    ] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      await expect(section).toContainText(evidence);
      const zoom = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      const image = zoom.getByRole("img");
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => [element.naturalWidth, element.naturalHeight])).toEqual([width, height]);
      await expect(section.getByRole("link", { name: licence, exact: true })).toHaveAttribute("href", /^https:\/\/creativecommons\.org\//);
      await zoom.press("Enter");
      await expect(page.getByRole("dialog", { name: title, exact: true }).getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(zoom).toBeFocused();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
