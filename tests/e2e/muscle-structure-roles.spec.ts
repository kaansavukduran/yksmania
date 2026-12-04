import { expect, test } from "@playwright/test";
import { muscleOrganizationTitle, muscleTissueTitle } from "../../src/learning/muscleStructureEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("explores muscle scales and compares muscle cells in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=kas-doku"],
    [".cheat-section", "cheatsheets?topic=detail-304"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    const organization = page.locator(selector(muscleOrganizationTitle));
    await expect(organization.getByRole("img")).toContainText("Kas demeti");
    await organization.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(organization.getByRole("img")).toContainText("Kas lifi");
    await organization.getByRole("button", { name: "İleri", exact: true }).click();
    for (const name of ["Sarkolemma", "Miyofibril", "Kalsiyum deposu", "Mitokondri"]) {
      await expect(organization.getByRole("img").getByText(name, { exact: true })).toBeVisible();
    }
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(muscleOrganizationTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    await organization.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(organization.getByRole("img").getByText("Z", { exact: true })).toHaveCount(3);
    await expect(organization).toContainText("tek sarkomerdir");

    const tissue = page.locator(selector(muscleTissueTitle));
    await expect(tissue.getByRole("img")).toContainText("Çok çekirdek");
    await expect(tissue).toContainText("Somatik motor sinirler");
    await tissue.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(tissue.getByRole("img")).toContainText("Mekik biçimi");
    await expect(tissue).toContainText("Düzenli bantlaşma görülmez");
    await tissue.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(tissue.getByRole("img")).toContainText("Ara disk");
    await expect(tissue.getByRole("img")).toContainText("Dallanma");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(muscleTissueTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, tissue.getByRole("img"), info.outputPath("kalp-kasi-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
