import { expect, test } from "@playwright/test";
import { waterPassageFigures } from "../../src/learning/waterPassageEvidence";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";

test("discovers the same source rhythm through the existing question without showing the answer early", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 870 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, { lesson: "su-dalgalari", search: "Su dalgaları" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  await page.locator(".answer-options .answer").nth(1).click();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  await expect(page.locator(".question-meta")).toContainText("Soru 2 / 11");

  const given = page.getByRole("figure", { name: waterPassageFigures.figure.title, exact: true });
  const hint = page.getByRole("figure", { name: waterPassageFigures.hintFigure.title, exact: true });
  const [ratio, result, frequency] = waterPassageFigures.stepFigures.map(({ title }) =>
    page.getByRole("figure", { name: title, exact: true }));
  await expect(given.getByRole("img")).toHaveAccessibleDescription(/40 cm\/s.*8 cm.*20 cm\/s/);
  await expect(given.getByText("λ₂ = ?", { exact: true })).toBeVisible();
  await expect(hint).toHaveCount(0);
  await expect(frequency).toHaveCount(0);
  await expect(result).toHaveCount(0);
  await given.getByRole("img").screenshot({ path: info.outputPath("tepe-araligi-soru-320.png") });

  const before = await storage(page);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(hint.getByText("f₁ = f₂", { exact: true })).toBeVisible();
  await expect(result).toHaveCount(0);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(2);
  await next.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(3);
  await expect(ratio.getByText("v₂ / v₁ = 20 / 40", { exact: true })).toBeVisible();
  await expect(result).toHaveCount(0);
  await next.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(4);
  await expect(result.getByText("4 cm", { exact: true })).toBeVisible();
  await result.getByRole("img").screenshot({ path: info.outputPath("tepe-araligi-cozum-320.png") });
  await next.press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(5);
  await expect(frequency.getByRole("cell", { name: "5 Hz", exact: true })).toHaveCount(2);
  await page.reload();
  await expect(frequency.getByRole("cell", { name: "5 Hz", exact: true })).toHaveCount(2);
  expect(learning({ ...(await storage(page)), draft: before.draft })).toEqual(learning(before));

  await page.locator(".answer-options .answer").nth(3).click();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  const after = await storage(page);
  expect(after.draft?.responses.at(-1)).toMatchObject({ questionId: "su-dalgalari-q2", correct: true, assisted: true });
});
