import { expect, test } from "@playwright/test";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";

test("reads the green wave sign and reveals solution visuals only after help is saved", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, { lesson: "dogrusal-hareket", search: "Doğrusal hareket" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const panel = page.locator(".question-panel");
  for (let index = 0; index < 6; index++) {
    await expect(panel.locator(".question-meta")).toContainText(`Soru ${index + 1} / 7`);
    await panel.locator(".answer-options .answer").first().click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }
  const stem = panel.getByRole("figure", { name: "Yeşil dalga sürat levhası", exact: true });
  await expect(stem.getByRole("img")).toHaveAccessibleDescription(/72 km\/sa/);
  await expect(stem.getByRole("img").getByText("72", { exact: true })).toBeVisible();
  await expect(stem.getByRole("img").getByText("km/sa", { exact: true })).toBeVisible();
  const labelLayout = await stem.getByRole("img").evaluate(async (image: SVGSVGElement) => {
    await document.fonts.ready;
    const [speed, unit, name] = Array.from(image.querySelectorAll("text"), label => label.getBBox());
    const circle = image.querySelector("circle")!.getBBox();
    const withinSign = (box: DOMRect) => {
      const centerX = circle.x + circle.width / 2;
      const centerY = circle.y + circle.height / 2;
      return [box.x, box.x + box.width].every(x => [box.y, box.y + box.height].every(y =>
        Math.hypot(x - centerX, y - centerY) < circle.width / 2,
      ));
    };
    return {
      numbersInsideCircle: withinSign(speed) && withinSign(unit),
      rowsSeparate: speed.y + speed.height < unit.y,
      nameWithinPlate: name.x > 37 && name.x + name.width < 213 && name.y > 111 && name.y + name.height < 146,
    };
  });
  await stem.screenshot({ path: info.outputPath("yesil-dalga-levhasi.png") });
  expect(labelLayout).toEqual({ numbersInsideCircle: true, rowsSeparate: true, nameWithinPlate: true });
  const hint = panel.getByRole("figure", { name: "İlk yarıyı toplam yoldan ayır", exact: true });
  const conversion = panel.getByRole("figure", { name: "Levhadaki sürati dönüştür", exact: true });
  const remaining = panel.getByRole("figure", { name: "Kalan 400 metrenin süresi", exact: true });
  for (const figure of [hint, conversion, remaining]) await expect(figure).toHaveCount(0);
  const before = learning(await storage(page));

  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(hint.getByRole("table")).toBeVisible();
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(remaining).toHaveCount(0);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  await page.getByRole("button", { name: "Sonraki adım", exact: true }).press("Enter");
  await expect(conversion).toBeVisible();
  await expect(remaining).toHaveCount(0);
  await page.getByRole("button", { name: "Sonraki adım", exact: true }).press("Enter");
  const total = panel.getByRole("figure", { name: "Bütün yolun süresini bul", exact: true });
  await expect(total).toBeVisible();
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(4);
  await expect(remaining).toHaveCount(0);
  await page.getByRole("button", { name: "Sonraki adım", exact: true }).press("Enter");
  await expect(remaining.getByRole("cell", { name: "22 s", exact: true })).toBeVisible();
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(5);
  expect(learning(await storage(page))).toEqual({
    ...before, draft: { ...before.draft, helpLevel: 5, helpPanelCount: 5, hint: true },
  });
  const savedDraft = (await storage(page)).draft;
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(stem).toBeVisible();
  expect((await storage(page)).draft).toEqual(savedDraft);
  await panel.locator(".answer-options .answer").nth(2).click();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)).toMatchObject({
    assisted: true,
    correct: true,
    questionId: "dogrusal-hareket-yesil-dalga-varis-960",
    visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
    solutionFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
  });
});
