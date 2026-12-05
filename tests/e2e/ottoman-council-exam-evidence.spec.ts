import { expect, test } from "@playwright/test";
import { ottomanCouncilAgendaTitle, ottomanCouncilBooklet, ottomanCouncilExamReference } from "../../src/learning/ottomanCouncilExamEvidence";
import { expectWholeWords, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("separates council business from succession and verifies both official 2019 links", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await openCourse(page, { lesson: "sultan-osmanli-merkez-teskilati", search: "Sultan ve Osmanlı Merkez Teşkilatı" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [reader, route] of [
    [".guide-section", "lesson?id=sultan-osmanli-merkez-teskilati"],
    [".cheat-section", "cheatsheets?topic=detail-237"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${ottomanCouncilAgendaTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    await expect(figure.getByRole("link", { name: "2019 TYT · Sosyal Bilimler 3", exact: true }))
      .toHaveAttribute("href", `${ottomanCouncilBooklet}#page=17`);
    const controls = figure.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç", exact: true });
    for (const [name, clue] of [
      ["Devlet işleri", "Elçi kabulü"],
      ["Başvuru ve dava", "Halkın şikâyetleri"],
      ["Tahtın geçişi", "veraset uygulamaları"],
    ]) {
      const button = controls.getByRole("button", { name, exact: true });
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(figure.locator(".sf-readout")).toContainText(clue);
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    await expect(table.getByRole("rowheader", { name: "Veraset", exact: true })).toBeVisible();
    await expectWholeWords(table);
  }

  await page.goto("./#/topic?id=detail-237&mode=questions");
  const panel = page.getByRole("region", { name: "Bu konunun geçmiş ÖSYM soruları" });
  await panel.getByRole("combobox", { name: "Sınav", exact: true }).selectOption("TYT");
  await panel.getByRole("combobox", { name: "Yıl", exact: true }).selectOption("2019");
  const example = panel.locator(".past-exam-reference").filter({
    has: page.getByRole("heading", { name: ottomanCouncilExamReference.title, exact: true }),
  });
  await expect(example).toHaveCount(1);
  await expect(example).toContainText("Kaynakla ilişkili özgün öğretim örneği");
  const table = (title: string) => example.getByRole("figure", { name: title, exact: true }).getByRole("table");
  const given = table("Arşivdeki üç kayıt");
  const hint = table("Kayıtlara sorulacak iki soru");
  const solution = table("Kayıtları iki kutuya yerleştir");
  await expect(given.getByRole("rowheader")).toHaveCount(3);
  await expect(hint).not.toBeVisible();
  await expect(solution).toHaveCount(0);
  await example.getByText("İpucu", { exact: true }).press("Enter");
  await expect(hint.getByRole("rowheader")).toHaveCount(2);
  await example.getByRole("button", { name: "Çözümü adım adım aç", exact: true }).press("Enter");
  const next = example.getByRole("button", { name: "Sonraki çözüm adımı", exact: true });
  await expect(table("İlk iki kaydın gündemi")).toBeVisible();
  await next.press("Enter");
  await expect(table("Hanedan kaydının konusu")).toBeVisible();
  await expect(solution).toHaveCount(0);
  await next.press("Enter");
  await expect(solution.getByRole("cell", { name: "Devlet işleri", exact: true })).toBeVisible();
  await expect(solution.getByRole("cell", { name: "Tahtın geçişi", exact: true })).toBeVisible();
  for (const [name, view] of [["verilenler", given], ["ipucu", hint], ["çözüm", solution]] as const) {
    await expectWholeWords(view);
    expect(await view.evaluate((node) => {
      const frame = node.closest(".guide-table")!;
      return frame.scrollWidth - frame.clientWidth;
    }), `${name} tablosunda yatay taşma`).toBe(0);
  }
  await solution.screenshot({ path: info.outputPath("divan-ve-veraset.png"), animations: "disabled" });
  await example.getByRole("button", { name: "Yeniden düşün", exact: true }).press("Enter");
  await expect(solution).toHaveCount(0);
  await example.getByText("Doğrulanmış sınav kaydı", { exact: true }).press("Enter");
  await expect(example).toContainText("Resmî cevap: D.");
  await expect(example.getByRole("link", { name: "Resmî kaynak kaydı (internet)" }))
    .toHaveAttribute("href", `${ottomanCouncilBooklet}#page=17`);
  await expect(example.getByRole("link", { name: "Resmî cevap anahtarı (internet)" }))
    .toHaveAttribute("href", `${ottomanCouncilBooklet}#page=43`);
  expect(learning(await storage(page))).toEqual(before);
});
