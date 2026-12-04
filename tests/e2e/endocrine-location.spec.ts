import { expect, test } from "@playwright/test";
import { endocrineLocationTitle, pituitaryRoutesTitle, pituitaryTargetsTitle } from "../../src/learning/endocrineLocationEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("locates endocrine glands and follows both pituitary routes offline", async ({ page, context }, info) => {
  test.setTimeout(65_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, endocrine, pituitary] of [
    [".guide-section", "lesson?id=endokrin-hipotalamus", "lesson?id=endokrin-hipofiz"],
    [".cheat-section", "cheatsheets?topic=detail-291", "cheatsheets?topic=detail-292"],
  ]) {
    await page.goto(`./#/${endocrine}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const locationScope = `${surface} figure[data-section-figure="${endocrineLocationTitle}"]`;
    const location = page.locator(locationScope);
    for (const [label, fact] of [
      ["Hipotalamus", "Beynin alt bölümündedir"],
      ["Hipofiz", "hipotalamusun hemen altındadır"],
      ["Epifiz", "Melatonin salgılar"],
      ["Tiroit", "soluk borusunun ön-yan tarafındadır"],
      ["Paratiroit", "tiroidin arka yüzünde"],
      ["Timüs", "akciğerlerin arasında bulunur"],
      ["Böbrek üstü", "Her böbreğin üst tarafında"],
      ["Pankreas", "Pankreas · midenin arkası"],
      ["Yumurtalık", "rahmin iki yanında"],
      ["Testis", "skrotum içinde"],
    ]) {
      await location.getByRole("button", { name: label, exact: true }).press("Enter");
      await expect(location).toContainText(fact);
      expect(await page.evaluate(svgLayoutAudit, { scope: locationScope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    if (surface === ".guide-section") {
      await location.getByRole("img").getByText("Böbrek üstü", { exact: true }).click();
      await expect(location).toContainText("Her böbreğin üst tarafında");
      await captureStudyDiagram(page, location.getByRole("img"), info.outputPath("endokrin-konum-320.png"));
    }

    await page.goto(`./#/${pituitary}`);
    const routeScope = `${surface} figure[data-section-figure="${pituitaryRoutesTitle}"]`;
    const routes = page.locator(routeScope);
    await expect(routes).toContainText("Ön lob daha önde, arka lob daha geridedir");
    const next = routes.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(routes.getByRole("img")).toContainText("Portal kan");
    await expect(routes).toContainText("Ön lob hücreleri kendi hormonlarını üretir");
    expect(await page.evaluate(svgLayoutAudit, { scope: routeScope, figuresOnly: true })).toMatchObject({ issues: [] });
    await next.press("Enter");
    await expect(routes.getByRole("img")).toContainText("Akson");
    await expect(routes).toContainText("ADH ve oksitosin hipotalamusta üretilir");
    expect(await page.evaluate(svgLayoutAudit, { scope: routeScope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, routes.getByRole("img"), info.outputPath("hipofiz-akson-320.png"));

    const targetsScope = `${surface} figure[data-section-figure="${pituitaryTargetsTitle}"]`;
    const targets = page.locator(targetsScope);
    await expect(targets.getByRole("img")).toContainText("Kemik ve kas");
    const targetNext = targets.getByRole("button", { name: "İleri", exact: true });
    for (const fact of ["folikül gelişimine", "yumurtlamayı tetikler", "süt üretimini", "tiroit bezini", "özellikle kortizol", "MSH, melanin yapımıyla"]) {
      await targetNext.press("Enter");
      await expect(targets).toContainText(fact);
      expect(await page.evaluate(svgLayoutAudit, { scope: targetsScope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    await expect(targets.getByRole("img")).toContainText("Ara bölge");
    if (surface === ".guide-section") await captureStudyDiagram(page, targets.getByRole("img"), info.outputPath("hipofiz-msh-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
