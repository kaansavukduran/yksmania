import { expect, test, type Page } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.describe.configure({ mode: "parallel" });

async function openRoad(page: Page) {
  await page.evaluate(() => localStorage.setItem("yksmania.academyView", "road"));
  await page.goto("./#/academy");
  await expect(page.getByRole("list", { name: "Hikâye yolu", exact: true })).toBeVisible();
}

async function addExplorations(page: Page, ids: string[]) {
  await page.evaluate((ids) => new Promise<void>((resolve, reject) => {
    const request = indexedDB.open("yksmania", 2);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction("state", "readwrite");
      const store = tx.objectStore("state");
      const read = store.get("current");
      read.onsuccess = () => {
        const value = read.result;
        for (const id of ids) value.explorations[`academy:${id}`] = { stage: "done", completed: true };
        store.put(value, "current");
      };
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onabort = () => { db.close(); reject(tx.error); };
    };
  }), ids);
}

test("the road groups 535 stops into regions, opens the current one and stays short on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await prepare(page);
  const before = learning(await storage(page));
  await openRoad(page);
  const regions = page.locator(".road-region");
  await expect(regions).toHaveCount(16);
  await expect(page.locator(".academy-road a[data-roving]")).toHaveCount(535);
  await expect(regions.first().locator("summary")).toContainText("Temel İnşa");
  await expect(regions.first().locator("summary")).toContainText("0/25");
  await expect(page.locator(".road-region details[open]")).toHaveCount(1);
  const current = page.locator('.road-stop[data-state="current"]');
  await expect(current.getByRole("link", { name: "Parantez İsyanı", exact: true })).toBeVisible();
  await expect(current.locator(".road-marker .aion-sprite")).toBeVisible();
  await expect(page.getByRole("link", { name: "Hikâyeye başla: Parantez İsyanı", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThan(8000);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  // One tab stop per open region list; arrows move between stops.
  await regions.first().locator("summary").focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Parantez İsyanı", exact: true })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("link", { name: "Bodrumun Eksi Katı", exact: true })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(regions.nth(1).locator("summary")).toBeFocused();

  // Search switches to the flat list with the same link names.
  await page.getByRole("searchbox", { name: "Hikâye veya konu ara" }).fill("yankinin donus");
  await expect(page.getByRole("list", { name: "Bölüm haritası" }).getByRole("listitem")).toHaveCount(1);
  await page.getByRole("searchbox", { name: "Hikâye veya konu ara" }).fill("");

  // The list view is remembered on this device.
  await page.getByRole("button", { name: "Liste", exact: true }).click();
  await expect(page.getByRole("list", { name: "Bölüm haritası" }).getByRole("listitem")).toHaveCount(535);
  await page.reload();
  await expect(page.getByRole("button", { name: "Liste", exact: true })).toHaveAttribute("aria-pressed", "true");
  expect(learning(await storage(page))).toEqual(before);
});

test("a wrong try locks the options until Tekrar dene, then they reshuffle; Aion walks to the next stop", async ({ page }) => {
  await prepare(page);
  const before = learning(await storage(page));
  await openRoad(page);
  await page.getByRole("link", { name: "Parantez İsyanı", exact: true }).click();
  await expect(page.locator(".academy-aion-line")).toContainText("Çatlak Usta");
  await page.getByRole("button", { name: "İncelemeye geç" }).click();
  await page.getByRole("button", { name: "Göreve geç" }).click();
  const labels = page.locator(".academy-answers label");
  await expect(labels).toHaveCount(3);
  const first = (await labels.allTextContents()).map((text) => text.trim());
  await page.getByRole("radio", { name: "2", exact: true }).check();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await expect(page.getByText(/Bir daha dene/)).toBeVisible();
  await expect(page.getByRole("radio", { name: "7", exact: true })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Tekrar dene", exact: true })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(labels.first().getByRole("radio")).toBeFocused();
  const second = (await labels.allTextContents()).map((text) => text.trim());
  expect(second).not.toEqual(first);
  expect([...second].sort()).toEqual([...first].sort());
  await page.getByRole("radio", { name: "7", exact: true }).check();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await page.getByRole("button", { name: "Bölümü bitir", exact: true }).click();
  await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
  await expect(page.getByText("İlk denemede", { exact: true })).toHaveCount(0);
  await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  await expect(page.getByRole("link", { name: "Parantez İsyanı", exact: true })).toBeFocused();
  await expect(page.locator('.road-stop[data-episode="parantez-isyani"]')).toHaveAttribute("data-state", "done");
  await expect(page.locator('.road-stop[data-state="current"]')).toHaveAttribute("data-episode", "bodrumun-eksi-kati");

  await page.getByRole("link", { name: "Bodrumun Eksi Katı", exact: true }).click();
  await page.getByRole("button", { name: "İncelemeye geç" }).click();
  await page.getByRole("button", { name: "Göreve geç" }).click();
  await page.getByRole("radio", { name: "2", exact: true }).check();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await page.getByRole("button", { name: "Bölümü bitir", exact: true }).click();
  await expect(page.getByText("İlk denemede", { exact: true })).toBeVisible();
  const saved = await storage(page);
  expect(saved.explorations["academy:bodrumun-eksi-kati"]).toEqual({ stage: "done", completed: true });
  expect(learning(saved)).toEqual(before);
});

test("finishing a region opens an optional finale that creates no learning record", async ({ page }) => {
  await prepare(page);
  await openRoad(page);
  const ids = await page
    .locator('.road-region[data-region="temel-insa"] .road-stop[data-episode]:not(.road-finale)')
    .evaluateAll((stops) => stops.map((stop) => (stop as HTMLElement).dataset.episode!));
  expect(ids).toHaveLength(25);
  expect(ids.at(-1)).toBe("kavram-fisleri");
  await page.getByRole("link", { name: "Parantez İsyanı", exact: true }).click();
  await page.getByRole("button", { name: "İncelemeye geç" }).click();
  await expect.poll(async () => (await storage(page)).explorations["academy:parantez-isyani"]).toBeTruthy();
  await addExplorations(page, ids.slice(0, -1));
  // Kayıt doğrudan yazıldı: uygulama onu yeniden yüklemeyle okur, yol da eksik bölgeyi bir kez görür.
  await page.reload();
  await page.goto("./#/academy");
  await expect(page.locator(".academy-road")).toBeVisible();
  await page.goto("./#/academy?id=kavram-fisleri");
  await page.getByRole("button", { name: "İncelemeye geç" }).click();
  await page.getByRole("button", { name: "Göreve geç" }).click();
  await page.getByRole("radio", { name: "Ahlak", exact: true }).check();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await page.getByRole("button", { name: "Bölümü bitir", exact: true }).click();
  const before = await storage(page);
  await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  await expect(page.locator(".road-news")).toContainText("Temel Şantiyesi toparlandı.");
  await page.getByRole("link", { name: "Bölge sınavı · Temel Şantiyesi", exact: true }).click();
  await expect(page.getByText(/Puan, XP ya da ustalık kaydı oluşturmaz/)).toBeVisible();
  const quizzes = page.locator(".road-finale-list > li");
  await expect(quizzes).toHaveCount(5);
  for (let index = 0; index < 5; index++) {
    await quizzes.nth(index).locator(".ix-option").first().click();
    await expect(quizzes.nth(index).locator('.ix-option[aria-disabled="true"]')).toHaveCount(3);
  }
  await expect(page.getByRole("heading", { name: "Bölge sınavı bitti", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Gerçek ustalık için Soruları aç", exact: true }))
    .toHaveAttribute("href", /#\/topic\?id=.+&mode=questions/);
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(after.explorations).toEqual(before.explorations);
});
