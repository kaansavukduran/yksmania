import { expect, test } from "@playwright/test";
import { chromatinPackagingTitle } from "../../src/learning/chromatinPackagingEvidence";
import { circularOriginTitle, linearOriginsTitle, replicationForkTitle } from "../../src/learning/dnaForkEvidence";
import { inheritanceBandsTitle } from "../../src/learning/dnaInheritanceBands";
import { trnaStructureTitle } from "../../src/learning/rnaStructureEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("reads RNA shape, DNA packaging and finished replication in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, lessonRoute, replicationRoute] of [
    [".guide-section", "lesson?id=nukleik-asitler-yapi", "lesson?id=dna-eslenmesi"],
    [".cheat-section", "cheatsheets?topic=detail-328", "cheatsheets?topic=detail-330"],
  ]) {
    const figure = (title: string) => page.locator(`${surface} figure[data-section-figure="${title}"]`);
    await page.goto(`./#/${lessonRoute}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const trna = figure(trnaStructureTitle);
    await expect(trna.getByText(/3′ CCA üst uçta, antikodon alt uçtadır/)).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, trna.getByRole("img"), info.outputPath("trna-clover.png"));
    await trna.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(trna.getByText(/L biçiminin birbirinden uzak iki ucundadır/)).toBeVisible();
    const chromatin = figure(chromatinPackagingTitle);
    for (let move = 0; move < 3; move++) await chromatin.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(chromatin.getByText(/iki kardeş kromatit taşıyan tek eşlenmiş kromozom/)).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, chromatin.getByRole("img"), info.outputPath("chromosome.png"));

    await page.goto(`./#/${replicationRoute}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const bands = figure(inheritanceBandsTitle);
    const nextModel = bands.getByRole("button", { name: "İleri", exact: true });
    await expect(bands.getByText("Ağır bant · Molekül payı %50.", { exact: true })).toBeVisible();
    await nextModel.press("Enter");
    await expect(bands.getByText("Ara bant · Molekül payı %100.", { exact: true })).toBeVisible();
    await bands.getByRole("slider", { name: "Kuşak", exact: true }).press("ArrowRight");
    await expect(bands.getByText("Ara bant · Molekül payı %50.", { exact: true })).toBeVisible();
    await expect(bands.getByText("Hafif bant · Molekül payı %50.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, bands.getByRole("img"), info.outputPath("inheritance-bands.png"));
    await nextModel.press("Enter");
    await expect(bands.getByText("Hafife yakın ara bant · Molekül payı %100.", { exact: true })).toBeVisible();
    for (const [title, completion] of [
      [linearOriginsTitle, /Uçlar da kopyalandı/],
      [circularOriginTitle, /İki ayrı halka DNA oluştu/],
    ] as const) {
      await figure(title).getByRole("slider").press("End");
      await expect(figure(title).getByText(completion)).toBeVisible();
    }
    await expect(figure(replicationForkTitle).getByRole("img")).toBeVisible();
    const fork = page.locator(surface).filter({
      has: page.getByRole("heading", { name: replicationForkTitle, exact: true }),
    });
    const ligase = fork.getByRole("row").filter({
      has: page.getByRole("cell", { name: "DNA ligaz", exact: true }),
    });
    await expect(ligase.getByRole("cell", { name: "Primer işlendikten sonra parçalar arasındaki bağlantı", exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
