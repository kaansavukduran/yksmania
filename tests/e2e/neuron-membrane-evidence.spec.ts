import { expect, test } from "@playwright/test";
import { neuronGliaTitle, neuronSomaTitle } from "../../src/learning/neuronSomaEvidence";
import { sodiumPotassiumPumpTitle } from "../../src/learning/sodiumPotassiumPumpEvidence";
import { chemicalSynapseTitle } from "../../src/learning/chemicalSynapseEvidence";
import { saltatoryConductionTitle } from "../../src/learning/saltatoryConductionEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("inspects the neuron body, glia and membrane pump in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, neuron, membrane] of [
    [".guide-section", "lesson?id=sinir-sistemi-noron-ve-glialar", "lesson?id=sinir-sistemi-aksiyon-potansiyeli"],
    [".cheat-section", "cheatsheets?topic=detail-285", "cheatsheets?topic=detail-286"],
  ]) {
    await page.goto(`./#/${neuron}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const somaScope = `${surface} figure[data-section-figure="${neuronSomaTitle}"]`;
    const soma = page.locator(somaScope);
    await expect(soma).toContainText("DNA’nın büyük bölümü çekirdekte bulunur");
    const somaNext = soma.getByRole("button", { name: "İleri", exact: true });
    for (const expected of ["ribozomları temsil eder", "Golgi bazı proteinleri işler", "Mitokondri ATP üretimine katkı verir", "Lizozom, hücrede", "kargolar taşınabilir"]) {
      await somaNext.press("Enter");
      await expect(soma).toContainText(expected);
      expect(await page.evaluate(svgLayoutAudit, { scope: somaScope, figuresOnly: true })).toMatchObject({ issues: [] });
      if (expected === "ribozomları temsil eder" && surface === ".guide-section") {
        await captureStudyDiagram(page, soma.getByRole("img"), info.outputPath("nissl-320.png"));
      }
    }

    const gliaScope = `${surface} figure[data-section-figure="${neuronGliaTitle}"]`;
    const glia = page.locator(gliaScope);
    await expect(glia).toContainText("birden çok aksonun farklı bölgelerinde miyelin");
    const nextGlia = glia.getByRole("button", { name: "İleri", exact: true });
    for (const expected of ["tek bir aksonun bir bölümünü sarar", "Astrositin uzantıları damar", "mikroglia tarafından alınarak", "omuriliğin merkez kanalını döşer"]) {
      await nextGlia.press("Enter");
      await expect(glia).toContainText(expected);
      expect(await page.evaluate(svgLayoutAudit, { scope: gliaScope, figuresOnly: true })).toMatchObject({ issues: [] });
    }

    await page.goto(`./#/${membrane}`);
    const pumpScope = `${surface} figure[data-section-figure="${sodiumPotassiumPumpTitle}"]`;
    const pump = page.locator(pumpScope);
    await expect(pump.getByText("Na⁺", { exact: true })).toHaveCount(3);
    const pumpNext = pump.getByRole("button", { name: "İleri", exact: true });
    await pumpNext.press("Enter");
    await expect(pump).toContainText("üç Na⁺ hücre dışına bırakılır");
    await pumpNext.press("Enter");
    await expect(pump.getByText("K⁺", { exact: true })).toHaveCount(2);
    await pumpNext.press("Enter");
    await expect(pump).toContainText("İki K⁺ hücre içine bırakılır");
    expect(await page.evaluate(svgLayoutAudit, { scope: pumpScope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, pump.getByRole("img"), info.outputPath("pompa-320.png"));

    const nodeScope = `${surface} figure[data-section-figure="${saltatoryConductionTitle}"]`;
    const conduction = page.locator(nodeScope);
    await expect(conduction).toContainText("aksonun içinden 2. boğuma");
    await conduction.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(conduction).toContainText("aksonun içinden 3. boğuma");
    expect(await page.evaluate(svgLayoutAudit, { scope: nodeScope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, conduction.getByRole("img"), info.outputPath("miyelin-320.png"));
    await conduction.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(conduction).toContainText("3. boğumda aksiyon potansiyeli oluşur");
    await expect(conduction.getByRole("button", { name: "Geri", exact: true })).toBeFocused();

    const synapseScope = `${surface} figure[data-section-figure="${chemicalSynapseTitle}"]`;
    const synapse = page.locator(synapseScope);
    await expect(synapse).toContainText("kesecikler haberci molekülleri taşır");
    const synapseNext = synapse.getByRole("button", { name: "İleri", exact: true });
    for (const expected of ["difüzyonla yayılır", "uygun reseptöre bağlanır", "gönderen uca geri alınır"]) {
      await synapseNext.press("Enter");
      await expect(synapse).toContainText(expected);
      expect(await page.evaluate(svgLayoutAudit, { scope: synapseScope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    if (surface === ".guide-section") await captureStudyDiagram(page, synapse.getByRole("img"), info.outputPath("sinaps-320.png"));

    const example = page.locator(".worked-example").filter({ hasText: "Pompa çalışınca hangi yöne daha çok yük gider?" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${sodiumPotassiumPumpTitle}"]`);
    await expect(solution).toBeHidden();
    if (surface === ".guide-section") await example.getByRole("button", { name: "Çözümün tamamını göster" }).press("Enter");
    else await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(solution).toContainText("Hücre içindeki üç Na⁺");
  }
  expect(learning(await storage(page))).toEqual(before);
});
