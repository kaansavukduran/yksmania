import { test, expect, type Page, type Locator } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import type { AppState } from "../../src/domain/model";
import { registerOfflineBootDiagnostics } from "./helpers/offlineBootDiagnostics";
import { setThemePreference } from "./helpers/theme";

registerOfflineBootDiagnostics();
const ids = [
  "temel-acilar",
  "ucgende-acilar",
  "ucgen-esitsizligi",
  "dik-ucgen",
  "eslik-benzerlik",
  "ucgen-merkezleri",
];
async function stored(page: Page): Promise<AppState> {
  return page.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const request = indexedDB.open("yksmania", 2);
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const read = db
            .transaction("state")
            .objectStore("state")
            .get("current");
          read.onerror = () => {
            db.close();
            reject(read.error);
          };
          read.onsuccess = () => {
            db.close();
            resolve(read.result);
          };
        };
      }),
  );
}
const learning = (s: AppState) => ({
  sessions: s.sessions,
  reviews: s.reviews,
  theoryReviewCompletions: s.theoryReviewCompletions,
  topicProgress: s.topicProgress,
  notes: s.notes,
  draft: s.draft,
  unlocked: s.unlocked,
  examSessions: s.examSessions,
});
async function open(page: Page, id: string) {
  await page.goto(`/#/lesson?id=tyt-geo-${id}-031`);
  const lab = page.locator(".g031-lab");
  await expect(lab).toBeVisible();
  await expect(lab.locator("svg")).toHaveCount(1);
  await expect(page.locator('input[type="file"]')).toHaveCount(0);
  return lab;
}
const triangleChapterFigure =
  '[data-section-figure="Üç köşe bir üçgeni nasıl oluşturur?"] svg';

test("right triangle worksheet models explain the perimeter and fixed reach offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=tyt-geo-dik-ucgen-031");
  const perimeter = page.locator('.guide-section figure[data-section-figure="30°’lik dik üçgende çevreden kenara"]');
  await expect(perimeter).toContainText("kısa kenarı a ile göster");
  const next = perimeter.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(perimeter).toContainText("a(3 + √3)");
  await next.press("Enter");
  await expect(perimeter).toContainText("hipotenüs 12, alan 18√3");
  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-dik-ucgen-031");
  const reach = page.locator('.cheat-section figure[data-section-figure="İp aynı uzunlukta kalırken direk uzar"]');
  await expect(reach).toContainText("Yatay açıklık √(50² − 14²) = 48 cm");
  await reach.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(reach).toContainText("Yeni direk 64 + 46 = 110 cm. Artış 110 − 60 = 50 cm");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("right triangle projections and ratio repair work offline without awarding progress", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=tyt-geo-dik-ucgen-031");
  const projections = page.locator('.guide-section figure[data-section-figure="Eğik uzunluğu iki dik bileşene ayır"]');
  await expect(projections.getByRole("img")).toHaveAccessibleName(/Eğik kenar 8 birimdir/);
  await expect(projections).not.toContainText("4√3 br");
  const next = projections.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(projections).toContainText("Yatay: 8 · cos 60° = 4 br. Düşey: 8 · sin 60° = 4√3 br.");
  const angle = projections.getByRole("slider", { name: "Yatayla yapılan açı" });
  await angle.press("ArrowLeft");
  await expect(angle).toHaveValue("45");
  await expect(projections).toContainText("Yatay: 8 · cos 45° = 4√2 br. Düşey: 8 · sin 45° = 4√2 br.");
  await angle.press("ArrowLeft");
  await expect(angle).toHaveValue("30");
  await next.press("Enter");
  await expect(projections).toContainText("Kareler toplamı 48 + 16 = 64 = 8²");
  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-dik-ucgen-031");
  const repair = page.locator('.cheat-section figure[data-section-figure="Tanjantta doğru paydayı seç"]');
  const step = repair.getByRole("button", { name: "İleri", exact: true });
  await step.press("Enter");
  await expect(repair).toContainText("tan θ = 7/24");
  await step.press("Enter");
  await expect(repair).toContainText("cos θ = 24/25. 7/25 ise sin θ’dır");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("right triangle height uses projections or area and the old slider keeps its stated value", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=tyt-geo-dik-ucgen-031");
  const previous = page.locator('.guide-section figure[data-section-figure="Öklid yüksekliği ve alanla ikinci yol"]');
  const slider = previous.getByRole("slider", { name: /p = BH/ });
  await expect(slider).toHaveValue("3.6");
  await slider.press("ArrowRight");
  await expect(slider).toHaveValue("3.7");
  const selector = 'figure[data-section-figure="Verilen kenardan yüksekliğe iki yol"]';
  const lesson = page.locator(`.guide-section ${selector}`);
  await expect(lesson.getByRole("img")).toHaveAccessibleName(/A’dan inen dikme BC’yi H’de iki parçaya ayırır/);
  await lesson.getByRole("img").getByText("Alan", { exact: true }).click();
  await expect(lesson.getByRole("button", { name: "Dik kenarlar 8 ve 15", exact: true })).toHaveAttribute("aria-pressed", "true");
  await lesson.getByRole("img").getByText("İzdüşüm", { exact: true }).click();
  await expect(lesson).not.toContainText("2√2");
  const next = lesson.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(lesson).toContainText("AH² = 1 · 8 = 8, AH = 2√2");
  await next.press("Enter");
  await expect(lesson).toContainText("Dik kenarlar 3 ve 6√2 birim");
  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-dik-ucgen-031");
  const sheet = page.locator(`.cheat-section ${selector}`);
  await sheet.getByRole("button", { name: "Dik kenarlar 8 ve 15", exact: true }).press("Enter");
  const sheetNext = sheet.getByRole("button", { name: "İleri", exact: true });
  await sheetNext.press("Enter");
  await expect(sheet).toContainText("BC = √(64 + 225) = 17 birim");
  await sheetNext.press("Enter");
  await expect(sheet).toContainText("17 · AH / 2 = 60 eşitliğinden AH = 120/17 birim");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("right triangle area follows the given lengths and equal legs offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  await page.goto("./#/lesson?id=tyt-geo-dik-ucgen-031");
  const selector = 'figure[data-section-figure="Alan ve uzunluk arasında iki yol"]';
  const lesson = page.locator(`.guide-section ${selector}`);
  await expect(lesson).toContainText("Hipotenüs 10 ve bir dik kenar 6 birim");
  await expect(lesson).not.toContainText("24 birim²");
  const next = lesson.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(lesson).toContainText("diğer dik kenar 8 birim");
  await next.press("Enter");
  await expect(lesson).toContainText("Alan = 6 · 8 / 2 = 24 birim²");
  const slope = page.locator('.guide-section figure[data-section-figure="Dik yolda eğim ve uzunluk"]');
  await expect(slope).toContainText("Sinüs: sin α = 5/13");
  await expect(slope).toContainText("Eğim: tan α = 5/12");

  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-dik-ucgen-031");
  const sheet = page.locator(`.cheat-section ${selector}`);
  await sheet.getByRole("button", { name: "Alan ve eş dik kenarlar", exact: true }).press("Enter");
  await expect(sheet).not.toContainText("8√2");
  const sheetNext = sheet.getByRole("button", { name: "İleri", exact: true });
  await sheetNext.press("Enter");
  await expect(sheet).toContainText("Dik kenarların her biri 8 birim");
  await sheetNext.press("Enter");
  await expect(sheet).toContainText("Hipotenüs = √(8² + 8²) = 8√2 birim");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("the right triangle method follows each given case and the source decision table offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const selector = 'figure[data-section-figure="Verilene göre ilk işlemi seç"]';
  await page.goto("./#/lesson?id=tyt-geo-dik-ucgen-031");
  const section = page.locator(".guide-section").filter({ has: page.locator(selector) });
  await expect(section.getByRole("table")).toContainText("Üç kenar, diklik bilinmiyor");
  await expect(section.getByRole("table")).toContainText("Hipotenüs bir dik kenarın √2 katı");
  const lesson = section.locator(selector);
  await expect(lesson).not.toContainText("h = 4,8");
  const next = lesson.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(lesson).toContainText("Alan = 6 · 8 / 2 = 24");
  await next.press("Enter");
  await expect(lesson).toContainText("h = 4,8 birim");
  await lesson.getByRole("img").getByText("Özel açı", { exact: true }).click();
  await expect(lesson).toContainText("Uzun dik kenar 9√3 birim");

  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-dik-ucgen-031");
  const sheet = page.locator(`.cheat-section ${selector}`);
  await sheet.getByRole("button", { name: "İki dik kenar", exact: true }).press("Enter");
  const sheetNext = sheet.getByRole("button", { name: "İleri", exact: true });
  await sheetNext.press("Enter");
  await expect(sheet).toContainText("c² = 9² + 12² = 81 + 144 = 225");
  await sheetNext.press("Enter");
  await expect(sheet).toContainText("c = √225 = 15 birim");
  await sheet.getByRole("button", { name: "Hipotenüs ve dik kenar", exact: true }).press("Enter");
  await expect(sheet).toContainText("x = √225 = 15 birim");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("right triangle practice reveals tips and answers in order and resets on a new question", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const selector = 'figure[data-section-figure="Dik üçgende karışık prova"]';
  await page.goto("./#/lesson?id=tyt-geo-dik-ucgen-031");
  const lesson = page.locator(`.guide-section ${selector}`);
  const next = lesson.getByRole("button", { name: "İleri", exact: true });
  const steps = [
    ["3 ve 4 birim", "c = √(9 + 16) = 5 birim"],
    ["13 ve 12 birim", "x = √(169 − 144) = 5 birim"],
    ["8 ve 8 birim", "c = √(64 + 64) = 8√2 birim"],
    ["7 ve 10 birim", "Alan = 7 · 10 / 2 = 35 birim²"],
    ["4 ve 9 birimlik izdüşümler", "h = √(4 · 9) = 6 birim"],
    ["5 ve 12 birim", "c = √169 = 13 birim"],
  ];
  for (const [label, answer] of steps) {
    await lesson.getByRole("button", { name: label, exact: true }).press("Enter");
    await expect(lesson).toContainText("1/3");
    await expect(lesson).not.toContainText(answer);
    await next.press("Enter");
    await expect(lesson).toContainText("İpucunu oku");
    await expect(lesson).not.toContainText(answer);
    await next.press("Enter");
    await expect(lesson).toContainText(answer);
  }

  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-dik-ucgen-031");
  const sheet = page.locator(`.cheat-section ${selector}`);
  await sheet.getByRole("img").getByText("Hata", { exact: true }).click();
  await expect(sheet).toContainText("6 + 8 = 14");
  const sheetNext = sheet.getByRole("button", { name: "İleri", exact: true });
  await sheetNext.press("Enter");
  await expect(sheet).toContainText("hangi büyüklükler toplanıyor");
  await expect(sheet).not.toContainText("10 birim çıkar");
  await sheetNext.press("Enter");
  await expect(sheet).toContainText("Karekök alınca hipotenüs 10 birim çıkar");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("the 10 meter ladder shows both exact angle cases in the lesson and sheet offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const selector = 'figure[data-section-figure="Merdivenin boyu sabit, açısı değişiyor"]';
  await page.goto("./#/lesson?id=tyt-geo-dik-ucgen-031");
  const lesson = page.locator(`.guide-section ${selector}`);
  await expect(lesson.getByRole("img")).toHaveAccessibleName(/10 metre uzunluğunda/);
  await expect(lesson).not.toContainText("5√3 m");
  const next = lesson.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(lesson).toContainText("Yatay: 10 · cos 60° = 5 m. Düşey: 10 · sin 60° = 5√3 m.");
  const slider = lesson.getByRole("slider", { name: "Yatayla yapılan açı" });
  await slider.press("Home");
  await expect(slider).toHaveValue("30");
  await next.press("Enter");
  await expect(lesson).toContainText("Yatay: 10 · cos 30° = 5√3 m. Düşey: 10 · sin 30° = 5 m.");
  await expect(lesson).toContainText("Kareler toplamı 75 + 25 = 100 = 10²");

  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-dik-ucgen-031");
  const sheet = page.locator(`.cheat-section ${selector}`);
  await sheet.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(sheet).toContainText("Düşey: 10 · sin 60° = 5√3 m");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("right triangle conditions transfer to coordinates, angles and a bisector offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=tyt-geo-dik-ucgen-031");
  const distance = page.locator('.guide-section figure[data-section-figure="Yatay ve düşey farktan uzaklığı bul"]');
  await expect(distance.getByRole("img")).toHaveAccessibleName(/A\(1; 2\) ile B\(7; 10\)/);
  const distanceNext = distance.getByRole("button", { name: "İleri", exact: true });
  await distanceNext.press("Enter");
  await expect(distance).toContainText("Yatay fark 7 − 1 = 6, düşey fark 10 − 2 = 8");
  await distanceNext.press("Enter");
  await expect(distance).toContainText("√(36 + 64) = 10 birim");
  const angles = page.locator('.guide-section figure[data-section-figure="Verilen kenarın karşısındaki açıyı değiştir"]');
  await angles.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(angles).toContainText("Hipotenüs 10 birim");
  await angles.getByRole("slider", { name: "5 birimlik kenarın karşısındaki açı" }).press("ArrowRight");
  await expect(angles).toContainText("Hipotenüs 10/√3 birim");

  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-dik-ucgen-031");
  const altitude = page.locator('.cheat-section figure[data-section-figure="Dikme ve açıortayın ayırdığı parçalar"]');
  await expect(altitude).toContainText("Alan = 13 · 6 / 2 = 39 birim²");
  await expect(altitude).toContainText("√52 · √117 / 2 = 39 birim²");
  await altitude.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(altitude).toContainText("BT = 5,2, TC = 7,8 birim");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("similarity scales an exact coordinate triangle and unfolds the two source cuts offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=tyt-geo-eslik-benzerlik-031");
  const scale = page.locator('.guide-section figure[data-section-figure="Aynı köşeden küçülen üçgen"]');
  await expect(scale.getByRole("img")).toHaveAccessibleName(/B\(6; 0\) ve C\(0; 8\)/);
  await expect(scale).toContainText("D(3; 0) ve E(0; 4)");
  await scale.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(scale).toContainText("Çevre: 24 · 0,5 = 12 birim");
  await expect(scale).toContainText("Alan: 24 · 0,5² = 6 birim²");
  await scale.getByRole("slider", { name: "Küçük / büyük uzunluk oranı (%)" }).press("End");
  await expect(scale).toContainText("Alan: 24 · 0,75² = 13,5 birim²");

  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-eslik-benzerlik-031");
  const fold = page.locator('.cheat-section figure[data-section-figure="Kat yerinden tabanı ve alanı bul"]');
  await expect(fold).toContainText("C, katlanınca B’nin üstüne gelir");
  const next = fold.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(fold).toContainText("AB = 2 · 6 = 12 birim");
  await fold.getByRole("slider", { name: "Kat çizgisi uzunluğu" }).press("End");
  await expect(fold.getByRole("img")).toContainText("C′");
  await expect(fold).toContainText("Vurgulu üçgenin yüksekliği 8 birimdir");
  await next.press("Enter");
  await expect(fold).toContainText("18 · 12 / 2 = 108 birim²");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("similarity chooses the first ratio in four source examples offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=tyt-geo-eslik-benzerlik-031");
  const selector = 'figure[data-section-figure="Benzerlikte ilk oranı seç"]';
  const model = page.locator(`.guide-section ${selector}`);
  const next = model.getByRole("button", { name: "İleri", exact: true });
  const cases = [
    ["Karşılıklı kenarlar", "AB/DE = 8/12 = 2/3", "BC = 15 · 2/3 = 10 birim"],
    ["Alandan kenara", "√(4/9) = 2/3", "21 · 2/3 = 14 birim"],
    ["İç paralel kesit", "6 + 4 = 10", "15 · 6/10 = 9 birim"],
    ["Alt bölgeden bütüne", "1 − 9/25 = 16/25", "64 · 25/16 = 100 birim²"],
  ];
  for (const [name, operation, answer] of cases) {
    await model.getByRole("button", { name, exact: true }).press("Enter");
    await expect(model).toContainText("1/3");
    await expect(model).not.toContainText(answer);
    await next.press("Enter");
    await expect(model).toContainText(operation);
    await next.press("Enter");
    await expect(model).toContainText(answer);
  }

  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-eslik-benzerlik-031");
  const sheet = page.locator(`.cheat-section ${selector}`);
  await sheet.getByRole("img").getByText("Kesit", { exact: true }).click();
  await expect(sheet).toContainText("AD = 6, DB = 4 ve BC = 15");
  await expect(sheet.locator("..").getByRole("table").getByRole("row")).toHaveCount(5);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("similarity practice with exact source givens separates hint and answer offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=tyt-geo-eslik-benzerlik-031");
  const selector = 'figure[data-section-figure="Benzerlikte eksik parçayı bul"]';
  const model = page.locator(`.guide-section ${selector}`);
  const next = model.getByRole("button", { name: "İleri", exact: true });
  const cases = [
    ["Kalan kenarı bul", "her küçük kenarı bütün karşılığıyla", "AC = 12 ve EC = 4 birim"],
    ["Alan farkını kullan", "alan payları 9 ve 25", "Küçük alan 9u = 36, büyük alan 25u = 100 birim²"],
    ["Paralel çizginin boyu", "paralel parçalarda da vardır", "DE/15 = 4/10. DE = 6 birim"],
    ["Çevreden alana geç", "k = 18/30", "13,5 · 25/9 = 37,5 birim²"],
  ];
  for (const [label, hint, answer] of cases) {
    await model.getByRole("button", { name: label, exact: true }).press("Enter");
    await expect(model).not.toContainText(answer);
    await next.press("Enter");
    await expect(model).toContainText(hint);
    await expect(model).not.toContainText(answer);
    await next.press("Enter");
    await expect(model).toContainText(answer);
  }
  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-eslik-benzerlik-031");
  const sheet = page.locator(`.cheat-section ${selector}`);
  await sheet.getByRole("img").getByText("Fark", { exact: true }).click();
  await expect(sheet).toContainText("Büyük alan 64 birim² fazla");
  await expect(sheet).not.toContainText("25u = 100");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("similarity changes the geometric givens before accepting AA or SAS offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=tyt-geo-eslik-benzerlik-031");
  const aa = page.locator('.guide-section figure[data-section-figure="Benzerliği hangi veriler kanıtlar?"]');
  await expect(aa).toContainText("Tek açı çifti benzerlik için yetmez");
  await aa.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(aa).toContainText("OC = 6 · 10/4 = 15 birim");
  const selector = 'figure[data-section-figure="Aynı açıyla iki kenar oranını denetle"]';
  const sas = page.locator(`.guide-section ${selector}`);
  await expect(sas).toContainText("4/2 = 6/3 = 2");
  await sas.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(sas).toContainText("Sağ üçüncü kenar 2√7");
  await sas.getByRole("slider", { name: "Sağdaki taban" }).press("Home");
  await expect(sas).toContainText("5/3 oranı farklı");
  await expect(sas).toContainText("Sağ üçüncü kenar √21");

  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-eslik-benzerlik-031");
  const sheet = page.locator(`.cheat-section ${selector}`);
  await expect(sheet).toContainText("KAK benzerliği var");
  const methodTable = page.getByRole("table").filter({ hasText: "40° + 60° + 80°" });
  await expect(methodTable.getByRole("row")).toHaveCount(5);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("similarity recall and remaining-area drawing stay ungraded offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=tyt-geo-eslik-benzerlik-031");
  const area = page.locator('.guide-section figure[data-section-figure="Paralel kesitte üst ve alt alan payları"]');
  const next = area.getByRole("button", { name: "İleri", exact: true });
  await expect(area).not.toContainText("3/4");
  await next.press("Enter");
  await expect(area).toContainText("(1/2)² = 1/4");
  await next.press("Enter");
  await expect(area).toContainText("1 − 1/4 = 3/4");
  const repair = page.locator(".guide-recall details").filter({ hasText: "Alan ve çevre kaç katına çıkar?" });
  await expect(repair.locator("p")).toBeHidden();
  await repair.locator("summary").press("Enter");
  await expect(repair.locator("p")).toBeVisible();
  await expect(repair.locator("p")).toContainText("Alan 2 · 2 = 4 kat");

  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-eslik-benzerlik-031");
  const roots = page.locator(".cheat-recall-card").filter({ hasText: "alanları 49 ve 81" });
  const answer = roots.locator(".cheat-recall-answer");
  await expect(answer).toHaveCount(0);
  await roots.getByRole("button", { name: "Yanıtı göster", exact: true }).press("Enter");
  await expect(answer).toContainText("√(49/81) = 7/9");
  await roots.getByRole("button", { name: "Yanıtı gizle", exact: true }).press("Enter");
  await expect(answer).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("similarity stops using the same ratio when the point moves off the parallel cut offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=tyt-geo-eslik-benzerlik-031");
  const selector = 'figure[data-section-figure="Paralellik kalkınca oranı yeniden denetle"]';
  const parallel = page.locator(`.guide-section ${selector}`);
  const next = parallel.getByRole("button", { name: "İleri", exact: true });
  await expect(parallel).toContainText("AD/AB = 5/15 = 1/3");
  await expect(parallel).not.toContainText("= 7 birim");
  await next.press("Enter");
  await expect(parallel).toContainText("DE = 21 · 1/3 = 7 birim");
  await next.press("Enter");
  await expect(parallel).toContainText("AD/AB = 1/3, AE/AC = 1/2");
  await expect(parallel).not.toContainText("DE = 21 · 1/3 = 7 birim");

  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-eslik-benzerlik-031");
  const sheet = page.locator(`.cheat-section ${selector}`);
  await sheet.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(sheet).toContainText("DE = 21 · 1/3 = 7 birim");
  const lengths = page.locator(".cheat-recall-card").filter({ hasText: "9, 12, 15" });
  await lengths.getByRole("button", { name: "Yanıtı göster", exact: true }).press("Enter");
  await expect(lengths).toContainText("9/6 = 12/8 = 15/10 = 3/2");
  await expect(lengths).toContainText("Alan oranı (3/2)² = 9/4");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("OGM congruence figures show the exact three sets of givens offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=tyt-geo-eslik-benzerlik-031");
  const selector = 'figure[data-section-figure="Üç eşlik ölçütünü çizimde dene"]';
  const model = page.locator(`.guide-section ${selector}`);
  await expect(model.getByRole("img").getByText("55°", { exact: true })).toHaveCount(2);
  await model.getByRole("button", { name: "Açı–kenar–açı", exact: true }).press("Enter");
  await expect(model.getByRole("img").getByText("50°", { exact: true })).toHaveCount(2);
  await expect(model).not.toContainText("180° − 50° − 65° = 65°");
  await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(model).toContainText("180° − 50° − 65° = 65°");

  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-eslik-benzerlik-031");
  const sheet = page.locator(`.cheat-section ${selector}`);
  await sheet.getByRole("img").getByText("KKK", { exact: true }).click();
  await expect(sheet.getByRole("img").getByText("8", { exact: true })).toHaveCount(2);
  await sheet.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(sheet).toContainText("KKK eşliğiyle ABC ≅ DEF");
  await expect(sheet.locator("..").getByRole("table").getByRole("row")).toHaveCount(4);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("OGM equal angles and shape scale open on the normal offline study routes", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  await page.goto("./#/lesson?id=tyt-geo-eslik-benzerlik-031");
  const measuresTitle = "Doğru parçasında ve açıda eşliği gör";
  const measures = page.locator(`.guide-section figure[data-section-figure="${measuresTitle}"]`);
  await expect(measures.getByRole("img").getByText("4", { exact: true })).toHaveCount(2);
  await measures.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(measures.getByRole("img").getByText("45°", { exact: true })).toHaveCount(2);

  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-eslik-benzerlik-031");
  const shapeTitle = "Eşkenar üçgenleri ve çemberleri ölçekle";
  const shapes = page.locator(`.cheat-section figure[data-section-figure="${shapeTitle}"]`);
  await expect(shapes).toContainText("4 → 6 birim");
  const slider = shapes.getByRole("slider", { name: "Sağ / sol ölçek" });
  await slider.press("Home");
  await expect(shapes).toContainText("İki şekil eş ve benzerdir");
  await shapes.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await slider.press("End");
  await expect(shapes).toContainText("2 → 4 birim");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

test("the historical geometry terms identify the correct parts of the drawing offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto("./#/settings");
  await setThemePreference(page, "dark");
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const figureSelector = 'figure[data-section-figure="Geometriyi anlatmak için ortak sözcükler"]';
  await page.goto("./#/lesson?id=tyt-geo-ucgende-acilar-031");
  const guide = page.locator(".guide-section").filter({ has: page.locator(figureSelector) });
  await expect(guide).toContainText("Ali Kuşçu’nun er-Risâletü’l-Muhammediyye");
  await expect(guide).toContainText("Geometri kitabı 1937’de yayımlandı");
  await expect(guide.getByRole("img")).toHaveAccessibleName(/B köşesindeki iç açı/);
  await expect(guide.locator(figureSelector)).toContainText("Zaviye → açı");
  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-ucgende-acilar-031");
  await expect(page.locator(`.cheat-section ${figureSelector}`)).toContainText("Müselles → üçgen");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test("corresponding triangle lines remain measurable in the lesson and sheet offline", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await setThemePreference(page, "matrix");
  await page.getByLabel("Arayüz ölçeği %", { exact: true }).fill("200");
  await page.getByLabel("Yalnızca yazı boyutu %", { exact: true }).fill("150");
  await expect(page.locator(".save-status")).toContainText("Bu cihazda kaydedildi");
  const before = learning(await stored(page));
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const title = "Yükseklik, kenarortay ve açıortayın ölçeği";
  const figureSelector = `figure[data-section-figure="${title}"]`;
  await page.goto("./#/lesson?id=tyt-geo-eslik-benzerlik-031");
  const figure = page.locator(`.guide-section ${figureSelector}`);
  await expect(figure.getByRole("img")).toHaveAccessibleName(/bir dikme, bir kenarortay ve bir açıortay/);
  await expect(figure).toContainText("Yükseklik (sol → sağ): 6 → 3 birim");
  const slider = figure.getByRole("slider", { name: /Sağ \/ sol uzunluk oranı/ });
  await slider.press("ArrowRight");
  await expect(figure).toContainText("Yükseklik (sol → sağ): 6 → 3,3 birim");
  await slider.press("End");
  await expect(figure).toContainText("Üçgenler eş ve karşılıklı uzunluklar aynı.");
  await expect(figure).toContainText("Yükseklik (sol → sağ): 6 → 6 birim");
  const audit = await new AxeBuilder({ page }).include(`.guide-section ${figureSelector}`).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(audit.violations).toEqual([]);
  await figure.screenshot({ path: info.outputPath("equal-320px.png") });

  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-eslik-benzerlik-031");
  const sheet = page.locator(`.cheat-section ${figureSelector}`);
  await expect(sheet).toContainText("Yükseklik (sol → sağ): 6 → 3 birim");
  await sheet.getByRole("slider").press("End");
  await expect(sheet).toContainText("Üçgenler eş ve karşılıklı uzunluklar aynı.");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await stored(page))).toEqual(before);
});

async function vertexDragCoordinates(vertex: Locator) {
  return vertex.evaluate((node: SVGCircleElement) => {
    const matrix = node.getScreenCTM();
    if (!matrix) throw new Error("The drag handle is outside the rendered SVG");
    const section = node.closest(".guide-section");
    if (!section) throw new Error("The drag handle is outside the lesson section");
    const start = new DOMPoint(node.cx.baseVal.value, node.cy.baseVal.value);
    const target = new DOMPoint(450, 130);
    return {
      start: start.matrixTransform(matrix).toJSON(),
      target: target.matrixTransform(matrix).toJSON(),
      offset: matrix.f - section.getBoundingClientRect().top,
    };
  });
}
async function range(lab: Locator, name: string, target: number) {
  const input = lab.getByRole("slider", { name, exact: true });
  const min = Number(await input.getAttribute("min")),
    max = Number(await input.getAttribute("max"));
  const step = Number(await input.getAttribute("step")) || 1;
  const initial = Number(await input.inputValue());
  const choices = [
    { n: initial, key: "" },
    { n: min, key: "Home" },
    { n: max, key: "End" },
  ].sort((a, b) => Math.abs(a.n - target) - Math.abs(b.n - target));
  const start = choices[0];
  if (start.key) await input.press(start.key);
  for (let i = 0; i < Math.round(Math.abs(target - start.n) / step); i++)
    await input.press(target > start.n ? "ArrowRight" : "ArrowLeft");
  await expect(input).toHaveValue(String(target));
}
async function bounds(lab: Locator, page: Page) {
  const result = await lab.evaluate((node) => {
    const svg = node.querySelector("svg")!;
    const rect = svg.getBoundingClientRect();
    const scale = rect.width / svg.viewBox.baseVal.width;
    return {
      overflow: document.documentElement.scrollWidth - innerWidth,
      labels: [...svg.querySelectorAll("text")].map((text) => {
        const box = text.getBBox();
        return {
          text: text.textContent,
          x: box.x,
          right: box.x + box.width,
          y: box.y,
          bottom: box.y + box.height,
          font: parseFloat(getComputedStyle(text).fontSize) * scale,
        };
      }),
      height: svg.viewBox.baseVal.height,
      controls: [...node.querySelectorAll("button,input[type=range]")].map(
        (button) => ({
          height: button.getBoundingClientRect().height,
          width: button.getBoundingClientRect().width,
        }),
      ),
    };
  });
  expect(result.overflow).toBeLessThanOrEqual(1);
  for (const label of result.labels) {
    expect(label.x, label.text ?? "").toBeGreaterThanOrEqual(-1);
    expect(label.right, label.text ?? "").toBeLessThanOrEqual(641);
    expect(label.y, label.text ?? "").toBeGreaterThanOrEqual(-1);
    expect(label.bottom, label.text ?? "").toBeLessThanOrEqual(
      result.height + 1,
    );
    expect(label.font, label.text ?? "").toBeGreaterThanOrEqual(14.5);
  }
  for (const control of result.controls)
    expect(control.height).toBeGreaterThanOrEqual(43);
  const audit = await new AxeBuilder({ page })
    .include(".g031-lab")
    .withTags(["wcag2a", "wcag2aa"])
    .analyze();
  expect(audit.violations).toEqual([]);
}
for (const profile of [
  { name: "desktop", width: 1280, theme: "dark" as const },
  { name: "320px Matrix", width: 320, theme: "matrix" as const },
]) {
  test.describe(profile.name, () => {
    test.use({
      viewport: { width: profile.width, height: 1000 },
      hasTouch: true,
      locale: "tr-TR",
      reducedMotion: "reduce",
    });
    test("six geometry models explain changing data without changing learning evidence, and restore offline", async ({
      page,
      context,
    }, info) => {
      test.setTimeout(150_000);
      await page.goto("/#/settings");
      await setThemePreference(page, profile.theme);
      const before = learning(await stored(page));
      for (const id of ids) {
        const lab = await open(page, id);
        if (id === "temel-acilar") {
          await range(lab, "Turuncu açı", 120);
          await lab
            .getByRole("checkbox", {
              name: "Paralel doğruları göster",
              exact: true,
            })
            .check();
          await expect(lab.locator("dl")).toContainText("120° + 60° = 180°");
          await expect(
            lab.locator(".g031-sector.g031-first").first(),
          ).toHaveCSS("fill", "rgb(255, 173, 148)");
        } else if (id === "ucgende-acilar") {
          await range(lab, "C köşesinin yatay konumu", -2);
          await range(lab, "C köşesinin yüksekliği", 2);
          await expect(lab.locator("dl")).toContainText("135°");
          await lab
            .getByRole("button", { name: "Sonraki adım", exact: true })
            .click();
          await lab
            .getByRole("button", { name: "Sonraki adım", exact: true })
            .click();
          await expect(lab.locator("svg .g031-sector")).toHaveCount(6);
          await expect(lab.locator("svg")).toHaveAccessibleName(
            /toplam 180 derece/,
          );
        } else if (id === "ucgen-esitsizligi") {
          await lab
            .getByRole("button", { name: "3–4–8: çizilmez", exact: true })
            .click();
          await expect(lab.locator("svg polygon")).toHaveCount(0);
          await expect(lab.locator("dl")).toContainText("Üçgen yok");
          await lab
            .getByRole("button", { name: "3–4–7: sınır", exact: true })
            .click();
          await expect(lab.locator("svg polygon")).toHaveCount(0);
          await lab
            .getByRole("button", { name: "3–4–5: çizilir", exact: true })
            .click();
          await expect(lab.locator("svg polygon")).toHaveCount(1);
          await expect(lab.locator("dl")).toContainText("6 birim²");
        } else if (id === "dik-ucgen") {
          for (let i = 0; i < 3; i++)
            await lab
              .getByRole("button", { name: "Sonraki adım", exact: true })
              .click();
          await expect(lab.locator("dl")).toContainText("3,6 birim");
          await expect(lab.locator("dl")).toContainText("6,4 birim");
          await expect(lab.locator("dl")).toContainText("23,04 birim²");
        } else if (id === "eslik-benzerlik") {
          await range(lab, "Küçük / büyük uzunluk oranı", 50);
          await expect(lab.locator("dl")).toContainText("10 / 40 = 0,25");
          await expect(lab).toContainText("alanı %25'idir");
        } else {
          await lab
            .getByRole("button", { name: "Açıortay", exact: true })
            .click();
          await expect(lab.locator("dl")).toContainText("BD / DC");
          await lab
            .getByRole("button", { name: "İç teğet çember", exact: true })
            .click();
          await expect(lab.locator(".g031-incircle")).toHaveCount(1);
          await expect(lab).toContainText("İç çember yarıçapı");
          await lab
            .getByRole("button", { name: "Diklik merkezi", exact: true })
            .click();
          await lab
            .getByRole("button", { name: "Geniş açılı örnek", exact: true })
            .click();
          await expect(lab.locator("dl")).toContainText("(5; 8,333)");
          await bounds(lab, page);
          await lab
            .getByRole("button", { name: "Çevrel merkez", exact: true })
            .click();
          await expect(lab.locator("dl")).toContainText("(5; -2,667)");
          await expect(lab.locator(".g031-circumcircle")).toHaveCount(1);
          await bounds(lab, page);
          await lab
            .getByRole("button", { name: "Dik açılı örnek", exact: true })
            .click();
          await expect(lab.locator("dl")).toContainText("(5; 3)");
          await lab
            .getByRole("button", { name: "İç teğet çember", exact: true })
            .click();
        }
        await bounds(lab, page);
        await lab.scrollIntoViewIfNeeded();
        await page.screenshot({
          path: info.outputPath(`${id}-${profile.width}.png`),
          fullPage: false,
        });
      }
      await expect
        .poll(
          async () =>
            Object.keys((await stored(page)).explorations).filter((key) =>
              key.startsWith("g031:"),
            ).length,
        )
        .toBe(6);
      expect(learning(await stored(page))).toEqual(before);
      await page.evaluate(async () => {
        await navigator.serviceWorker.ready;
      });
      await context.setOffline(true);
      await page.reload();
      await expect(page.locator(".g031-incircle")).toHaveCount(1);
      await page.goto("/#/lesson?id=tyt-geo-eslik-benzerlik-031");
      await expect(page.locator(".g031-lab dl")).toContainText(
        "10 / 40 = 0,25",
      );
      expect(learning(await stored(page))).toEqual(before);
    });
  });
}
test("dragging a real vertex has keyboard equivalents, ends cleanly, and survives reload", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 1280, height: 1200 });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  // A fresh read-only launch intentionally has no stored state yet. Establish
  // a profile through an actual preference action before comparing its records.
  await page.goto("/#/settings");
  await setThemePreference(page, "dark");
  const lab = await open(page, "ucgende-acilar");
  await expect(page.locator(triangleChapterFigure)).toBeVisible();
  const before = learning(await stored(page));
  const vertex = lab.getByTestId("g031-drag-vertex");
  await vertex.scrollIntoViewIfNeeded();
  const { start, target } = await vertexDragCoordinates(vertex);
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(target.x, target.y, { steps: 12 });
  await page.mouse.up();
  await expect(
    lab.getByRole("slider", { name: "C köşesinin yatay konumu", exact: true }),
  ).toHaveValue("10");
  await expect(
    lab.getByRole("slider", { name: "C köşesinin yüksekliği", exact: true }),
  ).toHaveValue("8");
  await expect
    .poll(async () => (await stored(page)).explorations["g031:triangle-angles"])
    .toMatchObject({ x: 10, y: 8 });
  await page.reload();
  await expect(
    lab.getByRole("slider", { name: "C köşesinin yüksekliği", exact: true }),
  ).toHaveValue("8");
  await lab
    .getByRole("slider", { name: "C köşesinin yatay konumu", exact: true })
    .press("Home");
  await expect(
    lab.getByRole("slider", { name: "C köşesinin yatay konumu", exact: true }),
  ).toHaveValue("-2");
  expect(learning(await stored(page))).toEqual(before);
  expect(errors).toEqual([]);
});
test("a delayed lesson figure keeps the triangle lab in place during a drag", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 1200 });
  let resumeFigure: () => void = () => {};
  const figurePaused = new Promise<void>((resolve) => {
    resumeFigure = resolve;
  });
  let figureRequested = false;
  await page.route("**/assets/registry-*.js", async (route) => {
    figureRequested = true;
    await figurePaused;
    await route.continue();
  });
  try {
    const lab = await open(page, "ucgende-acilar");
    const chapterFigure = page.locator(triangleChapterFigure);
    await expect.poll(() => figureRequested).toBe(true);
    await expect(chapterFigure).toHaveCount(0);
    const vertex = lab.getByTestId("g031-drag-vertex");
    await vertex.scrollIntoViewIfNeeded();
    const before = await vertexDragCoordinates(vertex);
    await page.mouse.move(before.start.x, before.start.y);
    await page.mouse.down();
    resumeFigure();
    await expect(chapterFigure).toBeVisible();
    const after = await vertexDragCoordinates(vertex);
    await page.mouse.move(before.target.x, before.target.y, { steps: 12 });
    await page.mouse.up();
    expect(Math.abs(after.offset - before.offset)).toBeLessThan(1);
    await expect(
      lab.getByRole("slider", { name: "C köşesinin yatay konumu", exact: true }),
    ).toHaveValue("10");
    await expect(
      lab.getByRole("slider", { name: "C köşesinin yüksekliği", exact: true }),
    ).toHaveValue("8");
  } finally {
    resumeFigure();
  }
});
test("geometry labels and controls remain readable at 320px with maximum interface and text scales", async ({
  page,
}, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 1000 });
  await page.goto("/#/settings");
  await setThemePreference(page, "matrix");
  await page.getByLabel("Arayüz ölçeği %", { exact: true }).fill("200");
  await page.getByLabel("Yalnızca yazı boyutu %", { exact: true }).fill("150");
  for (const id of ids) {
    const lab = await open(page, id);
    await bounds(lab, page);
    await expect(lab.locator("dd").first()).toHaveCSS("font-size", "45px");
  }
  await page.locator(".g031-lab").scrollIntoViewIfNeeded();
  await page.screenshot({
    path: info.outputPath("geometry-max-scales-320.png"),
  });
});
