import { expect, test } from "@playwright/test";
import { settlementEvidenceFigures, settlementEvidenceQuestion, settlementPolicyTitle } from "../../src/learning/settlementEvidence";
import { ottomanQuestions } from "../../src/learning/narratives/ottoman";
import { openCourse, prepare, pressRecordedHelpStep, storage } from "./helpers/revisedCourse";

test("reads accessible evidence tables in the readers and saves the helped item offline", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  await context.setOffline(true);
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-kurulus-siyaseti"],
    [".cheat-section", "cheatsheets?topic=detail-233"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const section = page.locator(reader).filter({ has: page.getByText(settlementPolicyTitle, { exact: true }) });
    const table = section.getByRole("table");
    await expect(table.getByRole("columnheader", { name: "Verilen kayıt" })).toBeVisible();
    await expect(table.getByRole("cell", { name: "İskân uygulaması", exact: true })).toBeVisible();
  }

  await openCourse(page, { lesson: "osmanli-kurulus-siyaseti", search: "Osmanlı siyaseti" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const questions = ottomanQuestions["osmanli-kurulus-siyaseti"];
  const index = questions.findIndex(({ id }) => id === settlementEvidenceQuestion.id);
  for (const { answer } of questions.slice(0, index)) {
    await page.locator(".answer-options .answer").nth(answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }
  const table = (name: string) => page.getByRole("figure", { name, exact: true }).getByRole("table");
  const given = table(settlementEvidenceFigures.figure.title);
  const hint = table(settlementEvidenceFigures.hintFigure.title);
  const [first, second] = settlementEvidenceFigures.stepFigures.map(({ title }) => table(title));
  await expect(given.getByRole("rowheader", { name: "Sicil A", exact: true })).toBeVisible();
  await expect(given.getByRole("rowheader", { name: "Sicil B", exact: true })).toBeVisible();
  await expect(given.getByRole("cell").first()).toHaveCSS("display", "block");
  await expect.poll(() => given.evaluate((table) => {
    const caption = (table as HTMLTableElement).caption!;
    return caption.getBoundingClientRect().width / table.getBoundingClientRect().width;
  })).toBeGreaterThan(0.9);
  const region = given.locator("..");
  await expect.poll(() => region.evaluate((element) => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(1);
  await region.focus();
  await expect(region).toBeFocused();
  await given.screenshot({ path: test.info().outputPath("iskan-kaydi-320.png") });
  await expect(hint).toHaveCount(0);
  await expect(second).toHaveCount(0);
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "İpucu al", exact: true }), 1);
  await expect(hint.getByRole("rowheader", { name: "Aktör", exact: true })).toBeVisible();
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "Adım adım çözüm", exact: true }), 2);
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  await pressRecordedHelpStep(page, next, 3);
  await expect(first.getByRole("rowheader", { name: "Sicil B", exact: true })).toBeVisible();
  await expect(second).toHaveCount(0);
  await pressRecordedHelpStep(page, next, 4);
  await expect(second.getByRole("cell", { name: "Köye iskân uygulandı.", exact: true })).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(second).toBeVisible();
  for (const [offset, { answer }] of questions.slice(index).entries()) {
    if (offset) await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
    await page.locator(".answer-options .answer").nth(answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  }
  await page.getByRole("button", { name: "Çalışmayı kaydet", exact: true }).click();
  await expect(page.locator(".result-page")).toBeVisible();
  const response = (await storage(page)).sessions.at(-1)!.responses.find(({ questionId }) => questionId === settlementEvidenceQuestion.id);
  expect(response).toMatchObject({ correct: true, assisted: true });
  expect(response?.visibleFigureRevision).toMatch(/^[a-f0-9]{14}$/);
});
