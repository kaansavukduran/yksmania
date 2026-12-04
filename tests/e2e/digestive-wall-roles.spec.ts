import { expect, test } from "@playwright/test";
import { colonRegionsTitle, gastricWallDetailTitle } from "../../src/learning/digestiveWallEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("shows gastric layers, villus vessels and colon regions in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, stomachRoute, intestineRoute] of [
    [".guide-section", "lesson?id=sindirim-mide", "lesson?id=sindirim-bagirsaklar"],
    [".cheat-section", "cheatsheets?topic=detail-306", "cheatsheets?topic=detail-307"],
  ]) {
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    const diagram = (title: string) => page.locator(selector(title));
    await page.goto(`./#/${stomachRoute}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(diagram("İki geçit arasında değişen bir depo").getByRole("img")).toContainText("pilor");
    const wall = diagram(gastricWallDetailTitle);
    await expect(wall.getByRole("img")).toContainText("Mide bezi");
    await wall.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    for (const name of ["İç eğik", "Orta halkasal", "Dış boyuna"]) {
      await expect(wall.getByRole("img").getByText(name, { exact: true })).toBeVisible();
    }
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(gastricWallDetailTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    await wall.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(wall.getByRole("img")).toContainText("Seroza");

    await page.goto(`./#/${intestineRoute}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(diagram("Bir tüpün farklı görevli bölgeleri").getByRole("img")).toContainText("Jejunum");
    const villus = diagram("Kıvrım, villus ve mikrovillus üç ayrı ölçektir");
    await expect(villus.getByRole("img")).toContainText("kılcal kan ağı");
    await expect(villus.getByRole("img")).toContainText("lakteal (lenf)");

    const colon = diagram(colonRegionsTitle);
    await expect(colon.getByRole("img")).toContainText("Çıkan kolon");
    await expect(colon.getByRole("img")).toContainText("Apendiks");
    await colon.getByRole("button", { name: "İleri", exact: true }).click();
    await expect(colon.getByRole("img")).toContainText("Yatay kolon");
    await expect(colon.getByRole("img")).toContainText("İnen kolon");
    await colon.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(colon.getByRole("img")).toContainText("Sigmoid kolon");
    await expect(colon.getByRole("img")).toContainText("Rektum");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(colonRegionsTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, colon.getByRole("img"), info.outputPath("kolon-bolgeleri-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
