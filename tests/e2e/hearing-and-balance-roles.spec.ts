import { expect, test } from "@playwright/test";
import { hearingSequenceTitle, vestibularMechanismsTitle } from "../../src/learning/earAnatomyEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows sound, canal motion and otoliths in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(85_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=duyu-organlari-kulak"],
    [".cheat-section", "cheatsheets?topic=detail-301"],
  ]) {
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const sound = page.locator(selector(hearingSequenceTitle));
    await expect(sound).toContainText("titreşim havada ilerler");
    const nextSound = sound.getByRole("button", { name: "İleri", exact: true });
    for (const evidence of ["kulak zarını titreştirir", "Çekiç, örs ve üzengi", "perilenfindeki basınç değişimini", "Korti organı bu zarın üzerindedir", "dereceli elektriksel yanıt", "Aksiyon potansiyeli duyu nöronunun", "talamusun işitme bağlantısından"]) {
      await nextSound.press("Enter");
      await expect(sound).toContainText(evidence);
    }
    await expect(sound.getByRole("img")).toContainText("Beyin sapı");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(hearingSequenceTitle), figuresOnly: true })).toMatchObject({ issues: [] });

    const balance = page.locator(selector(vestibularMechanismsTitle));
    const drawing = balance.getByRole("img");
    await expect(drawing).toContainText("Kupula");
    const nextBalance = balance.getByRole("button", { name: "İleri", exact: true });
    for (const evidence of ["göreli hareket azalır", "başlangıca göre tersine döner", "göreli olarak sola kayıp", "yüzeyine paralel bileşeni değişir"]) {
      await nextBalance.press("Enter");
      await expect(balance).toContainText(evidence);
      expect(await page.evaluate(svgLayoutAudit, { scope: selector(vestibularMechanismsTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    }
    await expect(drawing).toContainText("Otolitli tabaka");
    if (surface === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("otolit-tabakasi-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
