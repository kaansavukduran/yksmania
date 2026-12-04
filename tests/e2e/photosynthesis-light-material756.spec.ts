import { expect, test } from "@playwright/test";
import {
  chloroplastCompartmentsTitle,
  photoOxygenEvidenceTitle,
  photosynthesisEquationTitle,
  photosynthesisPhotonTitle,
  plantMaterialPathsTitle,
} from "../../src/learning/photosynthesisEvidenceRoles";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("reads photosynthesis material paths, isotope evidence and photon numbers offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=ayt-fotosentez-genel"],
    [".cheat-section", "cheatsheets?topic=detail-334"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = (title: string) => page.locator(`${surface} figure[data-section-figure="${title}"]`);
    const path = figure(plantMaterialPathsTitle);
    await expect(path.getByText(/Organik ürünün atomları madde girdilerinden gelir/)).toBeVisible();
    await path.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(path.getByText(/su kökten yaprağa taşınır/)).toBeVisible();
    const atoms = figure(photosynthesisEquationTitle);
    await expect(atoms.getByText(/Brüt: C 6 = 6, H 24 = 24, O 24 = 24/)).toBeVisible();
    await atoms.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(atoms.getByText(/Net: C 6 = 6, H 12 = 12, O 18 = 18/)).toBeVisible();
    const tracer = figure(photoOxygenEvidenceTitle);
    await expect(tracer.getByText(/oksijen gazında ¹⁸O saptanır/)).toBeVisible();
    await tracer.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(tracer.getByText(/oksijen atomlarının kaynağı yine sudur/)).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, tracer.getByRole("img"), info.outputPath("water-to-oxygen.png"));
    await expect(figure(chloroplastCompartmentsTitle).getByRole("img")).toBeVisible();

    const photons = figure(photosynthesisPhotonTitle);
    const wavelength = photons.getByRole("slider", { name: "Dalga boyu", exact: true });
    await wavelength.press("Home");
    await expect(photons.getByText(/788,9 THz.*3,26 eV/)).toBeVisible();
    await wavelength.press("End");
    await expect(photons.getByText(/399,7 THz.*1,65 eV/)).toBeVisible();

    const example = page.locator(".worked-example").filter({ hasText: "İşaretli su" });
    await example.locator(":scope > summary").press("Enter");
    const exampleTrace = example.locator(`figure[data-section-figure="${photoOxygenEvidenceTitle}"]`);
    await expect(exampleTrace).toBeHidden();
    if (surface === ".guide-section") {
      await example.getByRole("button", { name: "İlk adımı göster" }).press("Enter");
      await expect(exampleTrace).toHaveCount(0);
      await example.getByRole("button", { name: "Sonraki adım" }).press("Enter");
    } else {
      await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    }
    await expect(exampleTrace.getByText(/oksijen gazında ¹⁸O saptanır/)).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
