import { expect, test } from "@playwright/test";
import { captureStudyDiagram, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";

test("bitki hücresinde başlangıç şekli, ipucu ve ayrılma üç kayıtlı yardım adımında açılır", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, { lesson: "hucre-zarinda-madde-alisverisleri", search: "Hücre zarında madde alışverişleri" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const panel = page.locator(".question-panel");
  for (let index = 0; index < 5; index++) {
    await expect(panel.locator(".question-meta")).toContainText(`Soru ${index + 1} / 10`);
    await panel.locator(".answer-options .answer").first().click();
    await panel.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await panel.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }
  const stem = panel.getByRole("figure", { name: "Bitki hücresi ortama bırakıldığında", exact: true });
  const hint = panel.getByRole("figure", { name: "İçteki ve dıştaki sınırı ayır", exact: true });
  const direction = panel.getByRole("figure", { name: "Suyun ilk net hareketi", exact: true });
  const change = panel.getByRole("figure", { name: "Çeper sabit, iç sınır geri çekiliyor", exact: true });
  const summary = panel.getByRole("figure", { name: "Plazmolizi çizimden tanı", exact: true });
  await expect(stem.getByRole("img")).toHaveAccessibleDescription(/Suya geçirgen hücre zarı sağlam çeperin hemen içinde/);
  for (const hidden of [hint, direction, change, summary]) await expect(hidden).toHaveCount(0);
  await captureStudyDiagram(page, stem.getByRole("img"), info.outputPath("baslangic.png"));

  const before = learning(await storage(page));
  await panel.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(hint.getByRole("img")).toHaveAccessibleDescription(/Soldaki işaret dıştaki sağlam çeperi/);
  await expect(direction).toHaveCount(0);
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await panel.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const next = panel.getByRole("button", { name: "Sonraki adım", exact: true });
  await next.press("Enter");
  await expect(direction.getByRole("img")).toHaveAccessibleDescription(/sağ taraftaki hipertonik ortama/);
  await expect(change).toHaveCount(0);
  await next.press("Enter");
  await expect(change.getByRole("img")).toHaveAccessibleDescription(/Dış çeperler aynı boyutta/);
  await captureStudyDiagram(page, change.getByRole("img"), info.outputPath("ic-zar.png"));
  await next.press("Enter");
  await expect(summary.getByRole("cell", { name: "Çeperden uzaklaşır.", exact: true })).toBeVisible();
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(5);
  expect(learning(await storage(page))).toEqual({
    ...before, draft: { ...before.draft, helpLevel: 5, helpPanelCount: 5, hint: true },
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  const assistedDraft = (await storage(page)).draft;
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(stem).toBeVisible();
  expect((await storage(page)).draft).toEqual(assistedDraft);
  await panel.locator(".answer-options .answer").nth(1).click();
  await panel.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)).toMatchObject({
    questionId: "f093-membrane-6", correct: true, assisted: true,
    visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
    solutionFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
  });
});
