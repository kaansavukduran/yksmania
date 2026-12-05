import { expect, test } from "@playwright/test";
import { rumeliCrossingTitle } from "../../src/learning/rumeliCrossingEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";

const id = "sogut-arsivinin-iki-kurulus-kayitcisi";

test("continues the original Söğüt story and opens the source model offline", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 375, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  await page.goto(`./#/lesson?id=osmanli-kurulus-siyaseti`);
  await page.getByRole("link", { name: "Hikâyeyle çalış · Söğüt Arşivinin İki Kayıtçısı", exact: true }).press("Enter");
  await expect(page.getByRole("heading", { name: "Söğüt Arşivinin İki Kayıtçısı", exact: true })).toBeVisible();
  await expect(page.getByText(/Mühür takıldı/)).toBeVisible();
  const dialogue = page.getByRole("button", { name: "Sonraki söz", exact: true });
  for (let line = 0; line < 3; line++) await dialogue.press("Enter");
  await expect(page.getByText(/komutanları, denizcilik kaydını ve karşı kıyıdaki üssü/)).toBeVisible();
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  await expect(page.getByRole("heading", { name: "İnceleme", exact: true })).toBeFocused();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.getByRole("heading", { name: "İnceleme", exact: true })).toBeVisible();
  const secondary = page.locator(".academy-example").filter({ has: page.getByText(rumeliCrossingTitle, { exact: true }) });
  const figure = secondary.locator(`figure[data-section-figure="${rumeliCrossingTitle}"]`);
  await expect(figure).not.toBeVisible();
  await secondary.locator(":scope > summary").press("Enter");
  await figure.getByRole("button", { name: "Üs de kayıtta", exact: true }).press("Enter");
  await expect(figure.getByRole("img").getByText("Çimpe üssü", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Göreve geç", exact: true }).press("Enter");
  await page.getByRole("radio", { name: "Evlilik bağıyla siyasi edinim", exact: true }).check();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).press("Enter");
  await page.getByRole("button", { name: "Bölümü bitir", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).explorations[`academy:${id}`]).toMatchObject({ stage: "done", completed: true });
  expect(learning(await storage(page))).toEqual(before);
});
