import { expect, test } from "@playwright/test";
import { solenoidDensityExampleTitle, solenoidDensityQuestion, solenoidDensityTitle } from "../../src/learning/solenoidDensity";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("sarım yoğunluğu dersi ve Kopya Kağıdı’nda aynı alanı gösterir", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [surface, route] of [
    [".guide-section", "lesson?id=miknatislar-ve-manyetik-alan"],
    [".cheat-section", "cheatsheets?topic=detail-124"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${solenoidDensityTitle}"]`;
    const figure = page.locator(scope);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const slider = figure.getByRole("slider", { name: "Bobin akımı", exact: true });
    await expect(figure.getByText("N/L = 1.250 sarım/m. B yaklaşık 3,14 mT.", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByText("N/L = 2.500 sarım/m. B yaklaşık 6,28 mT.", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByText("N/L = 1.250 sarım/m. B yaklaşık 3,14 mT.", { exact: true })).toBeVisible();
    await slider.press("Home");
    await expect(figure.getByText("N/L = 1.250 sarım/m. B yaklaşık 0 mT.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const worked = page.locator(".worked-example").filter({ hasText: solenoidDensityExampleTitle });
    await worked.locator(":scope > summary").press("Enter");
    const solution = worked.locator(`figure[data-section-figure="${solenoidDensityExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await worked.locator(".cheat-solution summary").press("Enter");
    else await worked.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img").getByText("250 sarım · 2 A", { exact: true })).toBeVisible();
    await solution.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(solution.getByRole("img").getByText("500 sarım · 2 A", { exact: true })).toBeVisible();
    await expect(solution.getByText("N/L = 1.250 sarım/m. B yaklaşık 3,14 mT.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("bobin-yogunluk.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("var olan bobin sorusu eşitliği yalnız çözüm kaydı sonrası açar", async ({ page, context }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=miknatislar-ve-manyetik-alan");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");
  const panel = page.locator(".question-panel");
  const answer = (text: string | RegExp) => panel.locator(".answer-options .answer").getByText(text, { exact: typeof text === "string" });
  const check = panel.getByRole("button", { name: "Cevabı kontrol et", exact: true });
  const nextQuestion = panel.getByRole("button", { name: "Sonraki soru", exact: true });
  for (const key of ["İtme", "Her biri N ve S", "Cismin kalıcı mıknatıs olması", /N\s*→\s*S ve S\s*→\s*N/, "Sağa", "Yukarı", "40", "4"]) {
    await answer(key).click();
    await check.press("Enter");
    await nextQuestion.press("Enter");
  }
  const stem = panel.getByRole("group", { name: "İlk ve yeni bobinin verilenleri", exact: true });
  const result = panel.getByRole("figure", { name: "Alan büyüklüğü için yeni ve ilk oranı", exact: true });
  await expect(stem.getByRole("img")).toHaveCount(2);
  await expect(result).toHaveCount(0);
  const before = learning(await storage(page));
  await panel.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(panel.getByRole("figure", { name: "Sarım ile uzunluğu aynı oranda karşılaştır", exact: true })).toBeVisible();
  await panel.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(2);
  for (const level of [3, 4, 5]) {
    await expect(result).toHaveCount(0);
    await panel.getByRole("button", { name: "Sonraki adım", exact: true }).press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(level);
  }
  await expect(result.getByRole("cell", { name: "1", exact: true })).toBeVisible();
  const helped = learning(await storage(page));
  expect({ ...helped, draft: before.draft }).toEqual(before);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(result).toBeVisible();
  expect(learning(await storage(page))).toEqual(helped);
  await answer("Aynı kalır").click();
  await check.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)).toMatchObject({
    questionId: solenoidDensityQuestion, assisted: true, correct: true,
    visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
    solutionFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
  });
});
