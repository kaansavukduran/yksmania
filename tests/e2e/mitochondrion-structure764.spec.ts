import { expect, test } from "@playwright/test";
import { mitochondrionStructureTitle } from "../../src/learning/mitochondrionStructureEvidence";
import { glycolysisCarbonTraceTitle, krebsCarbonCycleTitle } from "../../src/learning/respirationPathEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("traces the mitochondrion and the two glycolysis branches in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [route, surface] of [
    ["lesson?id=solunum-oksijenli-bilanco", ".guide-section"],
    ["cheatsheets?topic=detail-338", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(page.locator(surface).getByRole("heading", { name: mitochondrionStructureTitle, exact: true })).toBeVisible();
    const scope = `${surface} figure[data-section-figure="${mitochondrionStructureTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    await expect(diagram).toHaveAccessibleName(/Dış sınır dış zardır.*matrikste halkasal DNA ve ribozomlar/);
    await expect(figure).toContainText("Dış zar mitokondriyi çevreler");
    const advance = figure.getByRole("button", { name: "İleri", exact: true });
    for (const key of [
      "protonlar birikir",
      "Krista iç zarın kıvrımıdır",
      "Matriks iç zarın çevrelediği bölmedir",
      "Mitokondri DNA’sı matrikste bulunur",
      "Matriksteki mitokondri ribozomları",
    ]) {
      await advance.press("Enter");
      await expect(figure).toContainText(key);
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
      if (key === "Krista iç zarın kıvrımıdır" && surface === ".guide-section") {
        await captureStudyDiagram(page, diagram, info.outputPath("mitochondrial-cristae-320.png"));
      }
    }
    const example = page.locator(".worked-example").filter({ hasText: "Kristanın sağladığı alanı bul" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${mitochondrionStructureTitle}"]`);
    await expect(solution).toBeHidden();
    if (surface === ".guide-section") await example.getByRole("button", { name: "Çözümün tamamını göster" }).press("Enter");
    else await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(solution).toContainText("Dış zar mitokondriyi çevreler");

    const carbonScope = `${surface} figure[data-section-figure="${glycolysisCarbonTraceTitle}"]`;
    const carbon = page.locator(carbonScope);
    await expect(carbon.locator("svg text").filter({ hasText: /^C$/ })).toHaveCount(6);
    const carbonNext = carbon.getByRole("button", { name: "İleri", exact: true });
    await carbonNext.press("Enter");
    await expect(carbon.locator("svg text").filter({ hasText: /^C$/ })).toHaveCount(12);
    await expect(carbon).toContainText("Altı karbon, üçer karbonlu iki kola dağıldı");
    await carbonNext.press("Enter");
    await expect(carbon.getByText("1 NADH · 2 ATP", { exact: true })).toHaveCount(2);
    await expect(carbon.getByText("Toplam ATP: 4 − 2 = 2 net", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope: carbonScope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, carbon.getByRole("img"), info.outputPath("glycolysis-carbon-320.png"));
    }

    const cycleScope = `${surface} figure[data-section-figure="${krebsCarbonCycleTitle}"]`;
    const cycle = page.locator(cycleScope);
    await expect(cycle).toContainText("6 karbonlu sitrat oluşur");
    const cycleNext = cycle.getByRole("button", { name: "İleri", exact: true });
    await cycleNext.press("Enter");
    await expect(cycle).toContainText("5 karbonlu ara ürün ve 1 NADH");
    await cycleNext.press("Enter");
    await expect(cycle).toContainText("4 karbonlu ara ürün ve bir NADH daha");
    await cycleNext.press("Enter");
    await expect(cycle).toContainText("4 karbonlu oksaloasetat yeniden hazırdır");
    expect(await page.evaluate(svgLayoutAudit, { scope: cycleScope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, cycle.getByRole("img"), info.outputPath("krebs-carbon-320.png"));
    }

    const ledger = page.locator(surface).filter({
      has: page.getByRole("heading", { name: "İki turun defterini kapat", exact: true }),
    }).getByRole("table");
    await expect(ledger.getByRole("columnheader")).toHaveText(["Bir glikoz için evre", "CO₂", "NADH", "FADH₂", "Doğrudan net ATP eşdeğeri"]);
    const totalRow = ledger.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "Toplam", exact: true }) });
    const totals = totalRow.getByRole("cell");
    await expect(totals).toHaveCount(4);
    for (const [index, value] of ["6", "10", "2", "4"].entries()) {
      await expect(totals.nth(index)).toHaveAccessibleName(value);
    }
    const headers = (await totalRow.getByRole("cell", { name: "10", exact: true }).getAttribute("headers"))?.split(" ");
    expect(headers).toContain(await totalRow.getByRole("rowheader", { name: "Toplam", exact: true }).getAttribute("id"));
    expect(headers).toContain(await ledger.getByRole("columnheader", { name: "NADH", exact: true }).getAttribute("id"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
