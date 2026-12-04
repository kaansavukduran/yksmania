import { expect, test } from "@playwright/test";
import { cartilageTissueTitle, jointMobilityTitle } from "../../src/learning/cartilageJointEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("recognizes cartilage structures and joint motion in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=destek-hareket-kikirdak-eklem"],
    [".cheat-section", "cheatsheets?topic=detail-303"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    const tissue = page.locator(selector(cartilageTissueTitle));
    await expect(tissue.getByRole("img")).toContainText("Soluk borusu");
    await expect(tissue).toContainText("İnce kollajen ağı");
    await tissue.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(tissue.getByRole("img")).toContainText("Kulak kepçesi");
    await expect(tissue.getByRole("img")).toContainText("Elastik lif ağı");
    await tissue.getByRole("button", { name: "İleri", exact: true }).click();
    await expect(tissue.getByRole("img")).toContainText("Kollajen demetleri");
    await expect(tissue).toContainText("dış halkasında fibröz yapı");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(cartilageTissueTitle), figuresOnly: true })).toMatchObject({ issues: [] });

    const joint = page.locator(selector(jointMobilityTitle));
    await expect(joint.getByRole("img")).toContainText("Kafatası sütürü");
    await joint.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(joint.getByRole("img")).toContainText("Omur gövdesi");
    await expect(joint).toContainText("sınırlı harekete izin verir");
    await joint.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    for (const label of ["Eklem kıkırdağı", "Sinoviyal sıvı", "Kapsül", "Ligament"]) {
      await expect(joint.getByRole("img").getByText(label, { exact: true })).toBeVisible();
    }
    await expect(joint).toContainText("Ligament iki kemiği birbirine bağlar");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(jointMobilityTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, joint.getByRole("img"), info.outputPath("diz-eklemi-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
