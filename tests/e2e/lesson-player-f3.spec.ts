import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/*
 * F3 ders oynatıcısı varsayılan okuma biçimidir. Ortak yapılandırma eski
 * testler için “Tümünü gör” tercihini önceden yazar; burada temiz profil
 * (tercih yok) açılır, böylece gerçek varsayılan denenir.
 */
test.use({ locale: "tr-TR", timezoneId: "Europe/Istanbul", storageState: { cookies: [], origins: [] } });

const pager = (page: Page) => page.getByRole("navigation", { name: "Anlatım sayfaları" });
const nextPage = (page: Page) => pager(page).getByRole("button", { name: "Sonraki sayfa", exact: true });

test("the diagram sits beside the reading and follows it when space runs out", async ({ page }) => {
  await page.setViewportSize({ width: 1360, height: 850 });
  await page.goto("/#/lesson?id=nefron-isleyisi");
  const scene = page.locator(".player-scene");
  const diagram = scene.locator("> figure").first();
  const paragraph = scene.locator("> p").first();
  await expect(diagram).toBeVisible();
  const text = (await paragraph.boundingBox())!;
  const figure = (await diagram.boundingBox())!;
  expect(figure.x).toBeGreaterThan(text.x + text.width);
  expect(figure.y).toBeLessThan(text.y);
  for (const width of [430, 375, 320]) {
    await page.setViewportSize({ width, height: 844 });
    const narrow = (await paragraph.boundingBox())!;
    const drawing = (await diagram.boundingBox())!;
    expect(drawing.y).toBeGreaterThanOrEqual(narrow.y + narrow.height);
    expect(drawing.x + drawing.width).toBeLessThanOrEqual(width);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test("mobile navigation, focus mode and large text keep the study controls usable", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/#/courses");
  const menu = page.getByRole("button", { name: "Menüyü aç" });
  await menu.press("Enter");
  await expect(page.locator('.sidebar [aria-current="page"]')).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.press("Enter");
  await page.keyboard.press("f");
  await expect(page.getByRole("button", { name: "Odaktan çık" })).toBeVisible();
  const ayt = page.getByRole("button", { name: "AYT", exact: true });
  await ayt.click();
  await expect(ayt).toHaveAttribute("aria-pressed", "true");
  expect((await ayt.boundingBox())!.y).toBe((await page.getByRole("button", { name: "TYT", exact: true }).boundingBox())!.y);
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: "Ayarlar" }).click();
  await page.getByLabel("Arayüz ölçeği %", { exact: true }).fill("150");
  await page.getByLabel("Yalnızca yazı boyutu %", { exact: true }).fill("125");
  await expect(page.locator(".save-status")).toContainText("Bu cihazda kaydedildi");
  await page.setViewportSize({ width: 1024, height: 768 });
  await menu.press("Enter");
  await page.locator(".sidebar").getByRole("button", { name: "Konu Anlatımı" }).click();
  await page.getByRole("button", { name: "Kum saati süre ayarları" }).click();
  const panel = (await page.locator(".hourglass-menu").boundingBox())!;
  expect(panel.x).toBeGreaterThanOrEqual(0);
  expect(panel.x + panel.width).toBeLessThanOrEqual(1024);
});

test("an open drawer keeps page keys out of the lesson and its saved place", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 810 });
  await page.goto("/#/lesson?id=cembersel-hareket");
  const progress = page.getByRole("progressbar", { name: "Anlatımda konum" });
  await expect(progress).toHaveAttribute("aria-valuenow", "1");
  const menu = page.getByRole("button", { name: "Menüyü aç" });
  await menu.press("Enter");
  await expect(page.locator('.sidebar [aria-current="page"]')).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("PageDown");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(progress).toHaveAttribute("aria-valuenow", "1");
  await page.reload();
  await expect(progress).toHaveAttribute("aria-valuenow", "1");
  await page.locator("body").press("ArrowRight");
  await expect(progress).toHaveAttribute("aria-valuenow", "2");
});

async function openContents(page: Page, target: string) {
  const drawer = page.locator(".player-drawer");
  if (!(await drawer.evaluate((d) => (d as HTMLDetailsElement).open))) await drawer.locator("> summary").click();
  const nav = page.getByRole("navigation", { name: "Anlatım içeriği", exact: true });
  if (!(await nav.locator("details").evaluate((d) => (d as HTMLDetailsElement).open))) await nav.locator("summary").click();
  await nav.getByRole("button", { name: target, exact: true }).click();
}

test("a fresh profile opens the lesson player: first paragraph and next action on the first phone screen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#/lesson?id=oran-oranti");
  const modes = page.getByRole("group", { name: "Okuma biçimi" });
  await expect(modes.getByRole("button", { name: /^Sayfa sayfa \(1\/\d+\)$/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".guide-section")).toHaveCount(1);
  await expect(page.locator(".guide-section > p").first()).toBeInViewport({ ratio: 1 });
  await expect(nextPage(page)).toBeInViewport({ ratio: 1 });
  // Hourglass and objectives wait in the drawer.
  await expect(page.locator(".study-heading .study-timer")).toHaveCount(0);
  await expect(page.locator(".player-drawer .study-timer")).toHaveCount(1);
  await expect(page.locator(".player-drawer").getByRole("heading", { name: "Bu çalışmada" })).toBeHidden();
  // One quiet info affordance instead of repeated notices.
  await expect(page.getByText("Sayfa numarası yalnız yerini gösterir", { exact: false })).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
});

test("pages turn with the keyboard, focus the new heading and announce the page; reload keeps the place", async ({ page }) => {
  await page.goto("/#/lesson?id=cembersel-hareket");
  await expect(page.locator(".player-scene")).toHaveCount(1);
  await page.locator("body").press("PageDown");
  await expect(page.locator(".guide-section > h2")).toBeFocused();
  await expect(page.locator(".guided-reader .sr-only[aria-live]")).toHaveText(/^Sayfa 2 \/ \d+: /);
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("progressbar", { name: "Anlatımda konum" })).toHaveAttribute("aria-valuenow", "3");
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("progressbar", { name: "Anlatımda konum" })).toHaveAttribute("aria-valuenow", "2");
  await expect(page.locator(".save-status")).toContainText("Bu cihazda kaydedildi");
  await page.reload();
  await expect(page.getByRole("progressbar", { name: "Anlatımda konum" })).toHaveAttribute("aria-valuenow", "2");
  await page.getByRole("button", { name: "Tümünü gör", exact: true }).click();
  await expect(page.locator(".guide-section").nth(3)).toBeAttached();
  await page.reload();
  await expect(page.getByRole("button", { name: "Tümünü gör", exact: true })).toHaveAttribute("aria-pressed", "true");
});

test("a mid-lesson check asks for a commitment, flips and is self-rated without any learning write", async ({ page }) => {
  await page.goto("/#/lesson?id=oran-oranti");
  await expect(page.locator(".save-status")).toContainText("Bu cihazda kaydedildi");
  const card = page.locator(".player-retrieval").first();
  for (let i = 0; i < 20 && !(await card.count()); i++) await nextPage(page).click();
  await expect(card.getByRole("button", { name: "Kartı çevir", exact: true })).toBeHidden();
  await card.getByLabel(/Kısa cevabın/).fill("Birimleri eşitlerim.");
  await card.getByRole("button", { name: "Hazırım, kartı çevir" }).click();
  await expect(card.locator(".ix-flip-card")).toHaveClass(/is-flipped/);
  await expect(card.getByRole("button", { name: "Bildim", exact: true })).toBeFocused();
  await card.getByRole("button", { name: "Emin değilim" }).click();
  await expect(card.getByText("Senin cevabın:")).toBeVisible();
});

test("worked examples: full first, then the learner picks the next step, last one asks for an answer first; pitfall callout", async ({ page }) => {
  await page.goto("/#/lesson?id=oran-oranti");
  await openContents(page, "Çözümlü örnekler");
  const example = page.locator(".player-example");
  await expect(example.getByText("Birlikte çöz", { exact: true })).toBeVisible();
  while (await example.locator(".ix-step-next").count()) await example.locator(".ix-step-next").click();
  await expect(example.locator(".player-pitfall")).toContainText("Tuzak:");
  await page.getByRole("button", { name: "Sonraki örnek" }).click();
  await example.locator(".ix-step-next").click();
  const choose = example.getByRole("group", { name: /Sıradaki adım hangisi\?/ });
  await expect(choose).toBeVisible();
  expect(await choose.locator(".ix-step-choice").count()).toBeGreaterThan(1);
  const next = page.getByRole("button", { name: "Sonraki örnek" });
  while (!(await next.isDisabled())) await next.click();
  const commit = page.getByRole("button", { name: "Cevabımı verdim, çözümü aç" });
  await expect(commit).toBeDisabled();
  await expect(example.locator(".ix-steps")).toHaveCount(0);
  await example.getByLabel("Çözümü görmeden önce kendi cevabını yaz").fill("Cevabım");
  await commit.click();
  await expect(example.locator(".ix-steps")).toHaveCount(1);
});

test("the end round re-asks unsure cards, then one next action: Soruları başlat", async ({ page }) => {
  await page.goto("/#/lesson?id=oran-oranti");
  await openContents(page, "Bakmadan hatırla");
  const deck = page.locator(".player-deck");
  let first = true;
  while (await deck.count()) {
    const card = deck.locator(".player-retrieval");
    await card.getByRole("button", { name: "Hazırım, kartı çevir" }).click();
    await card.getByRole("button", { name: first ? "Bilemedim" : "Bildim" }).click();
    first = false;
    if (await page.getByRole("heading", { name: "Bakmadan hatırla: bir tur daha" }).count())
      await expect(deck.locator(".player-deck-count")).toContainText("Bakmadan hatırla");
    await deck.getByRole("button", { name: /Sıradaki kart|Turu bitir/ }).click();
  }
  const end = page.locator(".player-end");
  await expect(end.getByText("Hatırlama turu bitti.")).toBeVisible();
  await expect(end.getByRole("button", { name: "Soruları başlat" })).toBeVisible();
  await expect(end.getByRole("button", { name: "Konuyu çalıştım" })).toBeVisible();
});

test("player stays within 320 px at 200% interface and 150% text, and passes axe", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/#/settings");
  await page.getByLabel("Arayüz ölçeği %", { exact: true }).fill("200");
  await page.getByLabel("Yalnızca yazı boyutu %", { exact: true }).fill("150");
  await expect(page.locator(".save-status")).toContainText("Bu cihazda kaydedildi");
  await page.goto("/#/lesson?id=endokrin-tiroit");
  await expect(page.locator(".player-scene")).toHaveCount(1);
  const box = await pager(page).boundingBox();
  expect(box?.height).toBeLessThanOrEqual(96);
  for (const target of ["Çözümlü örnekler", "Bakmadan hatırla"]) {
    await openContents(page, target);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  }
  const axe = await new AxeBuilder({ page }).include(".guided-reader").analyze();
  expect(axe.violations).toEqual([]);
});
