import { expect, test } from "@playwright/test";
import { boneShapeTitle, girdleTitle, ribAttachmentTitle, skeletonRegionsTitle } from "../../src/learning/skeletonRegionsEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares bone forms, skeleton regions and rib attachments in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=destek-hareket-kemik"],
    [".cheat-section", "cheatsheets?topic=detail-302"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    const diagram = (title: string) => page.locator(selector(title));

    const shape = diagram(boneShapeTitle);
    await expect(shape.getByRole("img")).toContainText("Uyluk kemiği");
    await shape.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(shape.getByRole("img")).toContainText("El bileği kemiği");
    await shape.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(shape.getByRole("img")).toContainText("Kürek kemiği");
    await shape.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(shape.getByRole("img")).toContainText("Omur");

    const skeleton = diagram(skeletonRegionsTitle);
    await expect(skeleton.getByRole("img")).toContainText("Göğüs kafesi");
    await expect(skeleton).toContainText("80 kemiktir");
    await skeleton.getByRole("button", { name: "İleri", exact: true }).click();
    await expect(skeleton.getByRole("img")).toContainText("Omuz kemeri");
    await expect(skeleton).toContainText("126 kemiktir");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(skeletonRegionsTitle), figuresOnly: true })).toMatchObject({ issues: [] });

    const ribs = diagram(ribAttachmentTitle);
    await expect(ribs.getByRole("img")).toContainText("Doğrudan bağlantı");
    await ribs.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(ribs.getByRole("img")).toContainText("Dolaylı bağlantı");
    await expect(ribs).toContainText("ortak kıkırdak yayı");
    await ribs.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(ribs.getByRole("img")).toContainText("Ön uçlar serbest");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(ribAttachmentTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, ribs.getByRole("img"), info.outputPath("kaburgalar-320.png"));

    const girdle = diagram(girdleTitle);
    await expect(girdle.getByRole("img")).toContainText("Köprücük kemiği");
    await expect(girdle.getByRole("img")).toContainText("Pazu başı");
    await girdle.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(girdle.getByRole("img")).toContainText("Oturga kemiği");
    await expect(girdle.getByRole("img")).toContainText("Uyluk başı");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(girdleTitle), figuresOnly: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
