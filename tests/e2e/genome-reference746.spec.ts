import { expect, test } from "@playwright/test";
import { genomeProjectTitle, humanGenomeProjectSource, modelOrganismTitle } from "../../src/learning/humanGenomeEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("distinguishes the genome project dates and evidence in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=ayt-biyoteknoloji"],
    [".cheat-section", "cheatsheets?topic=detail-333"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const section = (title: string) => page.locator(surface).filter({
      has: page.getByRole("heading", { name: title, exact: true }),
    });
    await expect(section("Klasik uygulama ve kontrollü seçim").getByRole("rowheader", { name: "Yoğurt üretimi" })).toBeVisible();
    await expect(section(modelOrganismTitle).getByRole("columnheader", { name: "Yorumu ne sınırlar?" })).toBeVisible();
    await expect(section(modelOrganismTitle).getByRole("rowheader", { name: /Arabidopsis/ })).toBeVisible();
    const timeline = section(genomeProjectTitle).locator("figure");
    const next = timeline.getByRole("button", { name: "İleri", exact: true });
    await expect(timeline.getByText("1990 · Proje başlangıcı", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(timeline.getByText(/yaklaşık %90’ını kapsıyordu/)).toBeVisible();
    await next.press("Enter");
    await expect(timeline.getByText(/yaklaşık %92’ye çıktı/)).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, timeline.getByRole("img"), info.outputPath("reference-genome-history.png"));
    await next.press("Enter");
    await expect(timeline.getByText(/Bu referansta Y kromozomu yoktu/)).toBeVisible();
    await next.press("Enter");
    await expect(timeline.getByText(/ayrı bir örnekten insan Y kromozomunun ilk tam dizisini/)).toBeVisible();
    await expect(timeline.getByRole("link", { name: humanGenomeProjectSource.label })).toHaveAttribute("href", humanGenomeProjectSource.url);
  }
  expect(learning(await storage(page))).toEqual(before);
});
