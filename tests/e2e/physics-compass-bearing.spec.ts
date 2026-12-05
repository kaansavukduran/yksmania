import { expect, test } from "@playwright/test";
import { compassBearingExampleTitle, compassBearingTitle } from "../../src/learning/compassBearing";
import { earthCompassQuestionId } from "../../src/learning/earthCompassQuestion";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("yerel sapma haritadaki ve kapsüldeki doğuyu iki okuyucuda ayırır", async ({ page, context }, info) => {
  test.setTimeout(100_000);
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
    const selector = `${surface} > figure[data-section-figure="${compassBearingTitle}"]`;
    const figure = page.locator(selector);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure.getByText("Manyetik kuzey, coğrafi kuzeyden 12° doğuya sapar.", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByText("Pusuladaki 90° yönü, haritada 102° yönüdür.", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByText("Haritadaki 90° yönü için pusulada 78° seçilir.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("pusula-dogu.png"));
    const slider = figure.getByRole("slider", { name: "Yerel manyetik sapma", exact: true });
    await slider.press("Home");
    await expect(figure.getByText("Haritadaki 90° yönü için pusulada 120° seçilir.", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(figure.getByText("Haritadaki 90° yönü için pusulada 60° seçilir.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: compassBearingExampleTitle });
    const solution = example.locator(`figure[data-section-figure="${compassBearingExampleTitle}"]`);
    await example.locator(":scope > summary").press("Enter");
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img").getByText("Pusulada 78°", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("var olan kutup sorusunun yanıt görseli çözüm adımından önce açılmaz", async ({ page, context }) => {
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
  for (const key of ["İtme", "Her biri N ve S", "Cismin kalıcı mıknatıs olması", /N\s*→\s*S ve S\s*→\s*N/, "Sağa", "Yukarı", "40", "4", "Aynı kalır"]) {
    await answer(key).click();
    await check.press("Enter");
    await nextQuestion.press("Enter");
  }
  const stem = panel.getByRole("figure", { name: "Pusulanın coğrafi kuzey yakınına yönelmesi", exact: true });
  const resolved = panel.getByRole("figure", { name: "N ucunu çeken bölgenin kutup niteliği", exact: true });
  await expect(stem.getByText("Bu bölge", { exact: true })).toBeVisible();
  await expect(resolved).toHaveCount(0);
  const before = learning(await storage(page));
  await panel.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(panel.getByRole("figure", { name: "Coğrafi adı ve gözlemi ayır", exact: true })).toBeVisible();
  await expect(resolved).toHaveCount(0);
  await panel.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(2);
  for (const level of [3, 4]) {
    await expect(resolved).toHaveCount(0);
    await panel.getByRole("button", { name: "Sonraki adım", exact: true }).press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(level);
  }
  await expect(resolved.getByText("S gibi", { exact: true })).toBeVisible();
  const help = learning(await storage(page));
  expect({ ...help, draft: before.draft }).toEqual(before);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(resolved).toBeVisible();
  expect(learning(await storage(page))).toEqual(help);
  await answer(/Nitelik olarak S gibi davranır/).click();
  await check.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)).toMatchObject({
    questionId: earthCompassQuestionId, assisted: true, correct: true,
    visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
    solutionFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
  });
});
