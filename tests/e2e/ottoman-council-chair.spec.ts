import { expect, test } from "@playwright/test";
import { enderunFieldChoicesKey, enderunFieldChoicesSource, enderunFieldChoicesTitle } from "../../src/learning/enderunFieldChoices";
import { ottomanCouncilChairSource, ottomanCouncilChairTitle } from "../../src/learning/ottomanCouncilChair";
import { expectWholeWords, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads the council window and verifies Enderun fields in both offline readers", async ({ page, context }) => {
  test.setTimeout(90_000);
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
    const chairSelector = `figure[data-section-figure="${ottomanCouncilChairTitle}"]`;
    const chairScope = `${reader} ${chairSelector}`;
    const chair = page.locator(chairScope);
    await expect(chair.getByRole("img")).toHaveAccessibleName(/kafesli penceresi/);
    await expect(chair.getByRole("link", { name: "Adalet Dergisi · Toplantı düzeni", exact: true }))
      .toHaveAttribute("href", ottomanCouncilChairSource);
    const locations = chair.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç", exact: true });
    for (const [button, detail] of [
      ["Kasr-ı Adl", "Divan toplantısını takip edebilirdi"],
      ["Sadrazam", "Sadrazamın yeri kafesli pencerenin altındaydı"],
    ]) {
      const option = locations.getByRole("button", { name: button, exact: true });
      await option.press("Enter");
      await expect(option).toHaveAttribute("aria-pressed", "true");
      await expect(chair.locator(".sf-pick-card")).toContainText(detail);
    }
    expect(await page.evaluate(svgLayoutAudit, { scope: chairScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    const chairTable = page.locator(reader).filter({ has: page.locator(chairSelector) }).getByRole("table");
    await expect(chairTable.getByRole("row", { name: /Pencere.*Padişah/ })).toBeVisible();
    await expect(chairTable.getByRole("row", { name: /Alt yer.*Sadrazam/ })).toBeVisible();
    await expectWholeWords(chairTable);

    const exercise = page.getByRole("figure", { name: enderunFieldChoicesTitle, exact: true });
    const educationSection = page.locator(reader).filter({ has: exercise });
    const enderun = educationSection.getByRole("figure", { name: enderunFieldChoicesTitle, exact: true });
    const educationTable = educationSection.getByRole("table").filter({
      has: page.getByRole("row", { name: /Dil.*Türkçeydi/ }),
    });
    await expect(educationTable.getByRole("row")).toHaveCount(5);
    await expect(educationTable.getByRole("row", { name: /Dil.*Türkçeydi/ })).toBeVisible();
    await expect(educationTable.getByRole("row", { name: /Öğrenci.*Devşirme/ })).toBeVisible();
    await expectWholeWords(educationTable);

    await expect(enderun.getByRole("link", {name: "OGM etkinliği · s. 200", exact: true})).toHaveAttribute("href", enderunFieldChoicesSource);
    await expect(enderun.getByRole("link", {name: "OGM yanıt kaydı · s. 260", exact: true})).toHaveAttribute("href", enderunFieldChoicesKey);
    const fields = enderun.getByRole("group", { name: "Enderun çalışma alanları", exact: true });
    const sourceTable = fields.getByRole("table", { name: "Alan ve seçim", exact: true });
    await expect(sourceTable.getByRole("rowheader")).toHaveCount(7);
    await expect(sourceTable.getByRole("button")).toHaveCount(7);
    await expectWholeWords(sourceTable);
    const explanationTable = enderun.getByRole("table", { name: "Alanların gerekçeleri", exact: true });
    const check = enderun.getByRole("button", { name: "Seçimleri kontrol et", exact: true });
    await expect(check).toBeDisabled();
    await expect(explanationTable).toHaveCount(0);
    for (const title of ["Siyaset", "Askerlik", "Ticaret"]) {
      const option = fields.getByRole("button", { name: `Seç: ${title}`, exact: true });
      await option.press("Enter");
      await expect(option).toHaveAttribute("aria-pressed", "true");
    }
    await check.press("Enter");
    await expect(enderun).toContainText("Seçimlerini gerekçelerle karşılaştırıp yeniden dene");
    await expectWholeWords(explanationTable);
    await fields.getByRole("button", { name: "Seç: Ticaret", exact: true }).press("Enter");
    await expect(check).toBeDisabled();
    await expect(explanationTable).toHaveCount(0);
    await fields.getByRole("button", { name: "Seç: Eğitim", exact: true }).press("Enter");
    await check.press("Enter");
    await expect(enderun).toContainText("Üç alan da doğru eşleşti");
    await expect(explanationTable.getByRole("rowheader")).toHaveCount(7);

    const example = page.locator(".worked-example").filter({ hasText: "Pencerenin altında kim oturuyor?" });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(example.locator(chairSelector).getByRole("img")).toBeVisible();
    await expect(example.locator(".worked-conclusion, .cheat-solution")).toContainText("Sadrazam toplantıya başkanlık eder");
  }
  expect(learning(await storage(page))).toEqual(before);
});
