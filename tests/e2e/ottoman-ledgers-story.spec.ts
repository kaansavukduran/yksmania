import { expect, test } from "@playwright/test";
import { ottomanConditionsTitle } from "../../src/learning/ottomanConditions";
import { learning, prepare, storage } from "./helpers/revisedCourse";

const episode = "ocak-ve-timarin-ayri-defterleri";

test("continues Aion's existing ledger story and compares evidence offline", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 375, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  await page.goto("./#/lesson?id=osmanli-askeri-teskilat");
  await page.getByRole("link", { name: "Hikâyeyle çalış · Ocak ve Tımarın Ayrı Defterleri", exact: true }).press("Enter");
  await expect(page.getByRole("heading", { name: "Ocak ve Tımarın Ayrı Defterleri", exact: true })).toBeVisible();
  const next = page.getByRole("button", { name: "Sonraki söz", exact: true });
  await next.press("Enter");
  await next.press("Enter");
  await expect(page.getByText(/Atlar dilekçe yazıp itiraz edebilir/)).toBeVisible();
  await next.press("Enter");
  await expect(page.getByText(/Merkezden ulufe alan süvari de var/)).toBeVisible();
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  await expect(page.getByRole("heading", { name: "İnceleme", exact: true })).toBeFocused();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.getByRole("heading", { name: "İnceleme", exact: true })).toBeVisible();

  const panel = page.locator(".academy-example").filter({ has: page.getByText(ottomanConditionsTitle, { exact: true }) });
  const figure = panel.locator(`figure[data-section-figure="${ottomanConditionsTitle}"]`);
  await expect(figure).not.toBeVisible();
  await panel.locator(":scope > summary").press("Enter");
  await figure.getByRole("button", { name: "Birliğin geliri", exact: true }).press("Enter");
  await expect(figure.getByRole("img").getByText("Dirlik geliri ve cebelü", { exact: true })).toBeVisible();
  await expect(figure.locator(".sf-pick-card")).toContainText("tek başına belirli bir Kapıkulu ocağını kesinleştirmez");
  await page.getByRole("button", { name: "Göreve geç", exact: true }).press("Enter");

  await page.getByRole("radio", { name: "Merkezî ulufe düzeni", exact: true }).check();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).press("Enter");
  await expect(page.getByText(/Bir daha dene/)).toBeVisible();
  await page.getByRole("button", { name: "Tekrar dene", exact: true }).press("Enter");
  await page.getByRole("radio", { name: "Tımar düzeni", exact: true }).check();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).press("Enter");
  await page.getByRole("button", { name: "Bölümü bitir", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).explorations[`academy:${episode}`]).toMatchObject({ stage: "done", completed: true });
  expect(learning(await storage(page))).toEqual(before);
});
