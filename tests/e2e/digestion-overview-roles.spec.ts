import { expect, test } from "@playwright/test";
import { dentalArchTitle, digestionPathTitle, lipidDigestionTitle, mouthStructuresTitle, toothSectionTitle } from "../../src/learning/digestionOverviewEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows the digestive route, lipid changes and teeth in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=sindirim-agiz-yutak-yemek-borusu"],
    [".cheat-section", "cheatsheets?topic=detail-305"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    const diagram = (title: string) => page.locator(selector(title));
    const path = diagram(digestionPathTitle);
    await expect(path.getByRole("img").getByText("Yemek borusu", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(digestionPathTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    for (const labels of [["Safra kesesi", "Duodenum"], ["Kana", "Lenfe"], ["Rektum", "Anüs"]]) {
      await path.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      for (const label of labels) {
        await expect(path.getByRole("img").getByText(label, { exact: true })).toBeVisible();
      }
      expect(await page.evaluate(svgLayoutAudit, { scope: selector(digestionPathTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    }

    const lipid = diagram(lipidDigestionTitle);
    await expect(lipid.getByRole("img")).toContainText("Bir büyük damla");
    await lipid.getByRole("button", { name: "İleri", exact: true }).click();
    await expect(lipid).toContainText("toplam alan iki katına çıkar");
    await lipid.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(lipid.getByRole("img")).toContainText("Monoaçilgliserol");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(lipidDigestionTitle), figuresOnly: true })).toMatchObject({ issues: [] });

    const mouth = diagram(mouthStructuresTitle);
    await expect(mouth.getByRole("img")).toContainText("Küçük dil");
    await expect(mouth.getByRole("img")).toContainText("Yutak girişi");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(mouthStructuresTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    const dental = diagram(dentalArchTitle);
    await expect(dental.getByRole("img")).toContainText("Her yarım çenede 2");
    await dental.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(dental.getByRole("img")).toContainText("Her yarım çenede 1");
    await dental.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await dental.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(dental.getByRole("img")).toContainText("Her yarım çenede 3");
    await expect(diagram(toothSectionTitle).getByRole("img")).toContainText("pulpa");
    if (surface === ".guide-section") await captureStudyDiagram(page, dental.getByRole("img"), info.outputPath("ust-dis-kemeri-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
