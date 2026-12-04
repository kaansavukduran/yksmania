import { expect, test, type Page } from "@playwright/test";
import { captureStudyDiagram, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";

async function openMembranePractice(page: Page, indexToOpen: number) {
  await openCourse(page, { lesson: "hucre-zarinda-madde-alisverisleri", search: "Hücre zarında madde alışverişleri" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const panel = page.locator(".question-panel");
  for (let index = 0; index < indexToOpen; index++) {
    await expect(panel.locator(".question-meta")).toContainText(`Soru ${index + 1} / 10`);
    await panel.locator(".answer-options .answer").first().click();
    await panel.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await panel.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }
  return panel;
}

test("bitki hücresinde başlangıç şekli, ipucu ve ayrılma üç kayıtlı yardım adımında açılır", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const panel = await openMembranePractice(page, 5);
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

test("zar keseleri sorusunda başlangıç, iki yön ve süreç adları sırayla görünür", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const panel = await openMembranePractice(page, 7);
  const stem = panel.getByRole("figure", { name: "İki hücrede yüklerin başlangıç yeri", exact: true });
  const hint = panel.getByRole("figure", { name: "Önce yükün bulunduğu yeri ayır", exact: true });
  const uptake = panel.getByRole("figure", { name: "Akyuvarın zarı bakteriyi çevreler", exact: true });
  const secretion = panel.getByRole("figure", { name: "Salgı kesesi hücre dışına açılır", exact: true });
  const summary = panel.getByRole("figure", { name: "İki olayın geçiş yönü ve adı", exact: true });
  await expect(stem.getByRole("img")).toHaveAccessibleDescription(/Solda akyuvarın zarı üstünde/);
  for (const hidden of [hint, uptake, secretion, summary]) await expect(hidden).toHaveCount(0);
  const before = learning(await storage(page));

  await panel.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(hint.getByRole("cell", { name: "Hücre dışında", exact: true })).toBeVisible();
  await expect(hint.getByRole("cell", { name: "Hücre içinde", exact: true })).toBeVisible();
  await expect(uptake).toHaveCount(0);
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await panel.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const next = panel.getByRole("button", { name: "Sonraki adım", exact: true });
  await next.press("Enter");
  await expect(uptake.getByRole("img")).toHaveAccessibleDescription(/bakteri içteki kapalı kesede/);
  await captureStudyDiagram(page, uptake.getByRole("img"), info.outputPath("iceri-alma.png"));
  await expect(secretion).toHaveCount(0);
  await next.press("Enter");
  await expect(secretion.getByRole("img")).toHaveAccessibleDescription(/protein taneleri dışarıdadır/);
  await captureStudyDiagram(page, secretion.getByRole("img"), info.outputPath("disari-salgilama.png"));
  await expect(summary).toHaveCount(0);
  await next.press("Enter");
  await expect(summary.getByRole("cell", { name: "Fagositoz", exact: true })).toBeVisible();
  await expect(summary.getByRole("cell", { name: "Ekzositoz", exact: true })).toBeVisible();
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(5);
  expect(learning(await storage(page))).toEqual({
    ...before, draft: { ...before.draft, helpLevel: 5, helpPanelCount: 5, hint: true },
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  const assistedDraft = (await storage(page)).draft;
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(stem).toBeVisible();
  expect((await storage(page)).draft).toEqual(assistedDraft);
  await panel.locator(".answer-options .answer").first().click();
  await panel.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)).toMatchObject({
    questionId: "f093-membrane-8", correct: true, assisted: true,
    visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
    solutionFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
  });
});
