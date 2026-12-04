import { expect, test } from "@playwright/test";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";

test("reads two different graph axes and opens saved help in order", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, { lesson: "newton", search: "Kuvvet ve Newton" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const panel = page.locator(".question-panel");
  for (let index = 0; index < 7; index++) {
    await expect(panel.locator(".question-meta")).toContainText(`Soru ${index + 1} / 8`);
    await panel.locator(".answer-options .answer").first().click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }
  const stem = panel.getByRole("figure", { name: "X’in hız grafiği ve Y’nin konum grafiği", exact: true });
  const graph = stem.getByRole("img");
  await expect(graph.getByText("X’in hızı (m/s)", { exact: true })).toBeVisible();
  await expect(graph.getByText("Y’nin konumu (m)", { exact: true })).toBeVisible();
  await expect(graph).toHaveAccessibleDescription(/D’de aşağı doğru giderek dikleşen bir eğri/);
  const bounds = await graph.evaluate(async (svg: SVGSVGElement) => {
    await document.fonts.ready;
    const chart = svg.viewBox.baseVal;
    const boxes = Array.from(svg.querySelectorAll("text"), label => ({ text: label.textContent, box: label.getBBox() }));
    return boxes.filter(({ box }) =>
      box.x < chart.x || box.y < chart.y ||
      box.x + box.width > chart.x + chart.width || box.y + box.height > chart.y + chart.height,
    ).map(({ text }) => text);
  });
  await stem.screenshot({ path: info.outputPath("denge-grafikleri.png") });
  expect(bounds).toEqual([]);

  const hint = panel.getByRole("figure", { name: "Eksen değişince hangi eğimi kullanırsın?", exact: true });
  const first = panel.getByRole("figure", { name: "X’te sabit hız aralıkları", exact: true });
  const second = panel.getByRole("figure", { name: "Y’de değişmeyen eğim", exact: true });
  const summary = panel.getByRole("figure", { name: "İki cismin dengedeki aralıkları", exact: true });
  for (const role of [hint, first, second, summary]) await expect(role).toHaveCount(0);
  const before = learning(await storage(page));
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(hint.getByRole("table")).toBeVisible();
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(first).toHaveCount(0);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const nextStep = page.getByRole("button", { name: "Sonraki adım", exact: true });
  await nextStep.press("Enter");
  await expect(first.getByRole("img")).toBeVisible();
  await expect(second).toHaveCount(0);
  await nextStep.press("Enter");
  await expect(second.getByRole("img")).toBeVisible();
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(4);
  await nextStep.press("Enter");
  await expect(summary.getByRole("cell", { name: "A, B ve C", exact: true })).toBeVisible();
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(5);
  expect(learning(await storage(page))).toEqual({
    ...before, draft: { ...before.draft, helpLevel: 5, helpPanelCount: 5, hint: true },
  });
  const assistedDraft = (await storage(page)).draft;
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(stem).toBeVisible();
  expect((await storage(page)).draft).toEqual(assistedDraft);
  await panel.locator(".answer-options .answer").nth(1).click();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)).toMatchObject({
    assisted: true, correct: true, questionId: "newton-iki-grafikte-denge-968",
    visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
    solutionFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
  });
});
