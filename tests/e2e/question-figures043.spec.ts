import { expect, test, type Locator, type Page } from "@playwright/test";
import { openCourse, prepare, storage } from "./helpers/revisedCourse";
import { examDraftSchema } from "../../src/domain/examModel";
import { lineAnglesPractice042 } from "../../src/learning/geometryConditions042Practice";

test("dik üçgenin özeti, ÖSYM kaynak bağı ve görselli çözümü gerçek girişte açılır", async ({ page, context }, info) => {
  test.setTimeout(105_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  await context.setOffline(true);
  const lesson = "tyt-geo-dik-ucgen-031";
  const topic = `topic-${lesson}`;
  const source = "https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=31";
  await openCourse(page, { lesson, search: "Dik üçgen" });
  const past = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const expand = past.getByRole("button", { name: /Tümünü göster/ });
  if (await expand.isVisible()) await expand.click();
  await expect(past.locator(`a[href="${source}"]`)).toBeVisible();
  await page.goto(`/#/topic?id=${topic}&mode=questions`);
  if (await expand.isVisible()) await expand.click();
  await expect(past.locator(`a[href="${source}"]`)).toBeVisible();
  await page.goto(`/#/cheatsheets?topic=${topic}`);
  await expect(page.getByText("Hipotenüs ve Pisagor", { exact: true })).toBeVisible();
  const sheetModel = page.locator('[data-section-figure="Dik yolda eğim ve uzunluk"]');
  await expect(sheetModel).toContainText("= 13 m");
  await sheetModel.getByRole("slider", { name: /Dikey yükselme/ }).press("End");
  const ratioExample = page.locator(".cheat-examples > details").filter({
    has: page.getByText("Aynı karşı kenarla iki farklı oran", { exact: true }),
  });
  await ratioExample.getByText("Aynı karşı kenarla iki farklı oran", { exact: true }).click();
  await ratioExample.getByText("Çözümü adım adım gör", { exact: true }).click();
  const ratioGiven = page.locator('figure[data-section-figure="5–12–13 üçgeninin üç kenarı"]');
  await expect(ratioGiven.getByRole("img")).toHaveAccessibleName(/komşu dik kenar 12.*hipotenüs 13/);
  await expect(ratioGiven.getByRole("slider")).toHaveCount(0);
  await expect(sheetModel).toContainText("= 15 m");

  await page.goto(`/#/lesson?id=${lesson}`);
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const stem = page.getByRole("figure", { name: "ABC dik üçgeni", exact: true });
  const hint = page.getByRole("figure", { name: "Dik açının karşısındaki kenarı bul", exact: true });
  const squareSum = page.getByRole("figure", { name: "Dik kenarların karelerini topla", exact: true });
  const root = page.getByRole("figure", { name: "Pozitif karekökü al", exact: true });
  await expect(stem.locator("svg text")).toHaveText(["A", "B", "C", "7 cm", "24 cm"]);
  await checkFigureBounds(stem);
  await expect(stem.getByRole("img")).toHaveAccessibleDescription(/Dik açı A köşesinde.*BC uzunluğu soruluyor/);
  await expect(hint).toHaveCount(0);
  await expect(root).toHaveCount(0);
  const before = await storage(page);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(hint.getByRole("img")).toHaveAccessibleDescription(/BC kenarı vurgulanıyor/);
  await expect(hint).not.toContainText(/25|625/);
  await expect(root).toHaveCount(0);
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  await advanceSavedHelp(page, 2);
  await expect(squareSum.getByRole("math")).toHaveAccessibleName(/7’nin karesi ile 24’ün karesi/);
  await expect(root).toHaveCount(0);
  await advanceSavedHelp(page, 3);
  await expect(page.getByRole("math", { name: /49 ile 576 toplamı 625/ })).toBeVisible();
  await advanceSavedHelp(page, 4);
  await expect(root.getByRole("math")).toHaveAccessibleName(/Sonuç 25 santimetre/);
  await stem.screenshot({ path: info.outputPath("dik-ucgen-soru-320.png") });
  const saved = await storage(page);
  expect(saved.sessions).toEqual(before.sessions);
  expect(saved.reviews).toEqual(before.reviews);
  expect(saved.draft?.helpLevel).toBe(5);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(stem).toBeVisible();
  expect((await storage(page)).draft).toEqual(saved.draft);
  await page.locator(".answer-options .answer").getByText("25", { exact: true }).click();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await expect.poll(async () => (await storage(page)).draft?.responses[0]).toMatchObject({ correct: true, assisted: true });
});

test("yansıma figürü iki aynada bağıntıyı ve sabit noktayı çevrimdışı gösterir", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const lesson = "donusum-yansima-simetri";
  await page.goto(`/#/lesson?id=${lesson}`);
  const model = page.locator('[data-section-figure="y=x ve y=−x aynalarını koordinatla denetle"]');
  const slider = model.getByRole("slider", { name: /P’nin yatay koordinatı/ });
  await expect(model).toContainText("P(-2; 5) → P′(5; -2) · H(1,5; 1,5)");
  const before = await storage(page);
  await expect(model.getByRole("button", { name: "Oynat", exact: true })).toHaveCount(0);
  await slider.press("End");
  await expect(model).toContainText("P(5; 5) → P′(5; 5) · H(5; 5)");
  await expect(model).toContainText("Görüntü aynı nokta");
  await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(model).toContainText("P(5; 5) → P′(-5; -5) · H(0; 0)");
  await checkFigureBounds(model);
  await model.screenshot({ path: info.outputPath("iki-ayna-320.png") });
  await slider.press("Home");
  await expect(model).toContainText("P(-5; 5) → P′(-5; 5) · H(-5; 5)");
  const after = await storage(page);
  expect(after.sessions).toEqual(before.sessions);
  expect(after.reviews).toEqual(before.reviews);
  expect(after.topicProgress).toEqual(before.topicProgress);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test("kuvvet–ivme grafiğini, hücreleri ve eğim hesabını çevrimdışı okur", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, { lesson: "newton", search: "Kuvvet ve Newton" });
  await page.getByText("İçindekiler", { exact: true }).click();
  await page.getByRole("button", { name: "Kuvvet–ivme grafiğinden kütleyi oku", exact: true }).click();
  const model = page.locator('.section-figure[data-section-figure="Kuvvet–ivme grafiğinden kütleyi oku"]');
  const initial = await storage(page);
  await expect(model).toContainText("= 4 kg");
  const slider = model.getByRole("slider", { name: /Kütle/ });
  await slider.press("End");
  await expect(model).toContainText("(24 − 12) N");
  await expect(model).toContainText("= 6 kg");
  await checkFigureBounds(model);
  expect((await storage(page)).sessions).toEqual(initial.sessions);
  expect((await storage(page)).reviews).toEqual(initial.reviews);
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  for (let i = 0; i < 5; i++) {
    await page.locator(".answer-options .answer").last().click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }

  const graph = page.getByRole("figure", { name: "Net kuvvet–ivme grafiği", exact: true });
  const table = page.getByRole("table", { name: /Soru grafiğinde işaretli iki noktanın/ });
  const delta = page.getByRole("figure", { name: "Kuvvet ve ivme farklarını oku", exact: true });
  const mass = page.getByRole("figure", { name: "Grafiğin eğimi kütleyi verir", exact: true });
  await expect(graph.getByRole("img")).toHaveAccessibleDescription(/P noktasında 2 m\/s² ve 6 N, Q noktasında 4 m\/s² ve 12 N/);
  await checkFigureBounds(graph);
  await expect(table).toHaveCount(0);
  await expect(delta).toHaveCount(0);
  await expect(mass).toHaveCount(0);
  const before = await storage(page);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(table.getByRole("columnheader")).toHaveText(["Nokta", "İvme (m/s²)", "Net kuvvet (N)"]);
  await expect(table.getByRole("rowheader")).toHaveText(["P", "Q"]);
  await expect(table.getByRole("cell")).toHaveText(["2", "6", "4", "12"]);
  expect((await storage(page)).draft?.helpLevel).toBe(1);
  await expect(delta).toHaveCount(0);

  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  await advanceSavedHelp(page, 2);
  await expect(delta.getByRole("img")).toHaveAccessibleDescription(/yatay fark 2 m\/s², düşey fark 6 N/);
  await checkFigureBounds(delta);
  const deltaLabel = delta.locator("svg text").filter({ hasText: /^ΔF$/ });
  expect(await deltaLabel.evaluate((text: SVGTextElement) => {
    const guide = [...text.ownerSVGElement!.querySelectorAll<SVGLineElement>("line:not(.source-figure-guide)")].at(-1)!;
    return text.getBBox().x - guide.x1.baseVal.value;
  })).toBeGreaterThan(4);
  await expect(mass).toHaveCount(0);
  await advanceSavedHelp(page, 3);
  await expect(mass.getByRole("math")).toHaveAccessibleName(/Sonuç 3 kilogram/);
  const after = await storage(page);
  expect(after.sessions).toEqual(before.sessions);
  expect(after.reviews).toEqual(before.reviews);
  await graph.screenshot({ path: info.outputPath("kuvvet-ivme-320.png") });
  await delta.screenshot({ path: info.outputPath("kuvvet-ivme-farklari-320.png") });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test("kuvvet–ivme örneği ayrı kopya kağıdında çevrimdışı açılır", async ({ page, context }) => {
  await prepare(page);
  const initial = await storage(page);
  await context.setOffline(true);
  await page.getByRole("button", { name: "Menüyü aç", exact: true }).click();
  await page.locator(".sidebar").getByRole("button", { name: "Kopya Kağıtları", exact: true }).click();
  await page.getByRole("textbox", { name: "Ders veya konu ara", exact: true }).fill("Newton hareket");
  await page.getByRole("button", { name: "Newton hareket yasaları", exact: true }).click();
  const section = page.locator(".cheat-section").filter({
    has: page.getByRole("heading", { name: "Kuvvet–ivme grafiğinden kütleyi oku", exact: true }),
  });
  await expect(section).toContainText("8 / 2 = 4 kg");
  await expect(section.getByText("İvme (m/s²)", { exact: true })).toHaveCount(2);
  await expect(section.getByText("Net kuvvet (N)", { exact: true })).toHaveCount(2);
  await expect(section.getByText("16", { exact: true })).toBeVisible();
  expect((await storage(page)).sessions).toEqual(initial.sessions);
  expect((await storage(page)).reviews).toEqual(initial.reviews);
});

test.use({
  locale: "tr-TR",
  timezoneId: "Europe/Istanbul",
  viewport: { width: 320, height: 850 },
});

async function checkFigureBounds(figure: Locator) {
  const outside = await figure.locator("svg").evaluate((node: SVGSVGElement) => {
    const { x, y, width, height } = node.viewBox.baseVal;
    return Array.from(node.querySelectorAll("text")).flatMap((label) => {
      const box = label.getBBox();
      const fits = box.x >= x && box.y >= y && box.x + box.width <= x + width && box.y + box.height <= y + height;
      return fits ? [] : [{ label: label.textContent, x: box.x, y: box.y, width: box.width, height: box.height }];
    });
  });
  expect(outside).toEqual([]);
}

async function advanceSavedHelp(page: Page, step: number) {
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  await expect(page.locator(".help-rail button[aria-current='step']")).toHaveAccessibleName(`Adım ${step}`);
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(step);
  await expect(next).toBeEnabled();
  await next.press("Enter");
}

test("Mutlak değer soruları verilenleri, ipucunu ve iki çözüm noktasını çevrimdışı ayırır", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, { lesson: "tyt-mat-mutlak-deger-kaynak-038", search: "Mutlak değer: uzaklık" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const nextQuestion = page.getByRole("button", { name: "Sonraki soru", exact: true });
  const check = page.getByRole("button", { name: "Cevabı kontrol et", exact: true });
  for (let index = 0; index < 6; index++) {
    await page.locator(".answer-options .answer").first().click();
    await check.click();
    await nextQuestion.click();
  }
  const distance = page.getByRole("figure", { name: "Sayı doğrusunda 2 ve 7", exact: true });
  await expect(distance.locator("svg text")).toHaveText(["2", "7"]);
  await checkFigureBounds(distance);
  await page.locator(".answer-options .answer").getByText("5", { exact: true }).click();
  await check.click();
  await nextQuestion.click();

  const stem = page.getByRole("figure", { name: "Sayı doğrusunda merkez 2", exact: true });
  const hint = page.getByRole("figure", { name: "Merkezin iki yönünü düşün", exact: true });
  const steps = page.getByRole("figure", { name: "Merkeze eşit uzaklıktaki iki çözüm", exact: true });
  await expect(stem.locator("svg text")).toHaveText(["2"]);
  await expect(hint).toHaveCount(0);
  const before = await storage(page);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(hint.locator("svg text")).toHaveText(["?", "2", "?", "4", "4"]);
  await checkFigureBounds(hint);
  await expect(hint.getByRole("img")).toHaveAccessibleDescription(/Uçlardaki sayıları bul/);
  await expect(steps).toHaveCount(0);
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  await advanceSavedHelp(page, 2);
  const difference = page.getByRole("figure", { name: "İşaretli farkı iki yönde yaz" });
  await checkFigureBounds(difference);
  expect(await difference.locator("svg").evaluate((svg) => {
    const [left, right] = [...svg.querySelectorAll("text")].slice(-2).map((label) => label.getBBox());
    return right.x - (left.x + left.width);
  })).toBeGreaterThan(4);
  await advanceSavedHelp(page, 3);
  await expect(steps.locator("svg text")).toHaveText(["−2", "2", "6", "4", "4"]);
  await checkFigureBounds(steps);
  await steps.screenshot({ path: info.outputPath("mutlak-deger-cozum-320.png") });
  const revealed = await storage(page);
  expect(revealed.sessions).toEqual(before.sessions);
  expect(revealed.reviews).toEqual(before.reviews);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(stem).toBeVisible();
  expect((await storage(page)).draft).toEqual(revealed.draft);
  await page.locator(".answer-options .answer").getByText("{−2, 6}", { exact: true }).click();
  await check.click();
  await expect.poll(async () => (await storage(page)).draft?.responses[7]).toMatchObject({ correct: true, assisted: true });
});

test("kuvvet kartı yönleri, işaretli ipucunu ve iki çözüm çizimini çevrimdışı gösterir", async ({ page, context }, info) => {
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, { lesson: "newton", search: "Kuvvet ve Newton" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const stem = page.getByRole("figure", { name: "Cisme etki eden kuvvetler", exact: true });
  const hint = page.getByRole("figure", { name: "Sağı pozitif seç", exact: true });
  const net = page.getByRole("figure", { name: "Bileşke kuvvet", exact: true });
  const acceleration = page.getByRole("figure", { name: "Bileşkeyi kütleye böl", exact: true });
  await expect(stem.locator("svg text")).toHaveText(["2 kg", "4 N", "10 N"]);
  await checkFigureBounds(stem);
  expect(await stem.locator("svg text").first().evaluate((label: SVGTextElement) => label.getBBox().y)).toBeGreaterThan(85);
  await expect(hint).toHaveCount(0);
  await expect(net).toHaveCount(0);
  await expect(acceleration).toHaveCount(0);
  await stem.screenshot({ path: info.outputPath("kuvvetler-320.png") });
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(hint.locator("svg text")).toHaveText(["2 kg", "−4 N", "+10 N"]);
  await checkFigureBounds(hint);
  expect((await storage(page)).draft?.helpLevel).toBe(1);
  await expect(net).toHaveCount(0);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  await advanceSavedHelp(page, 2);
  await expect(net.locator("svg text")).toHaveText(["2 kg", "+6 N"]);
  await checkFigureBounds(net);
  await expect(acceleration).toHaveCount(0);
  await advanceSavedHelp(page, 3);
  await expect(acceleration.getByRole("math")).toHaveAccessibleName(/saniye karede 3 metre ve sağa doğru/);
  await net.screenshot({ path: info.outputPath("bileske-320.png") });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test("geometri sorusunun verilen, ipucu ve çözüm çizimleri yalnız ilgili adımda açılır", async ({ page, context }, info) => {
  test.setTimeout(105_000);
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, {
    lesson: "tyt-geo-acilar-kaynak-pekitirme-032",
    search: "Geometrinin dili",
  });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  for (let i = 0; i < 20; i++) {
    await page.locator(".answer-options .answer").first().click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }

  const drawing = (name: string) => page.locator(`.source-question-figure[aria-label="${name}"]`);
  const stem = drawing("Verilen kesişim").and(page.locator(".question-panel > figure"));
  const hint = drawing("Ortak kolu bul");
  const first = drawing("Komşu açıyı hesapla");
  const last = drawing("Ters açıyı hesapla");
  await expect(stem.locator("svg text")).toHaveText(["64°"]);
  await expect(stem.getByRole("img", { name: "Verilen kesişim", exact: true })).toHaveAccessibleDescription(/Diğer kesişimin ölçüsü verilmemiş/);
  await expect(stem.locator("svg path")).toHaveCount(1);
  await expect(hint).toHaveCount(0);
  await expect(first).toHaveCount(0);
  await expect(last).toHaveCount(0);
  const before = await storage(page);
  expect(before.draft?.helpLevel ?? 0).toBe(0);
  await stem.screenshot({ path: info.outputPath("verilen-kesisim-320.png") });

  await page.getByRole("button", { name: "İpucu al", exact: true }).click();
  await expect(hint.locator("svg path")).toHaveCount(2);
  expect((await storage(page)).draft?.helpLevel).toBe(1);
  await expect(hint.locator("svg text")).toHaveText(["64°"]);
  await expect(page.getByRole("complementary", { name: "İpucu", exact: true })).not.toContainText(/116°|ters açı eşit/i);
  await expect(first).toHaveCount(0);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).click();
  await page.getByRole("button", { name: "Sonraki adım", exact: true }).click();
  await expect(first.locator("svg text")).toHaveText(["64°", "116°"]);
  await expect(last).toHaveCount(0);
  expect((await storage(page)).draft?.helpLevel).toBe(3);
  await page.getByRole("button", { name: "Sonraki adım", exact: true }).click();
  await page.getByRole("button", { name: "Sonraki adım", exact: true }).click();
  await expect(last.locator("svg text")).toHaveText(["64°", "116°", "64°"]);
  await checkFigureBounds(last);
  await last.screenshot({ path: info.outputPath("ters-acilar-cozum-320.png") });
  await page.getByRole("button", { name: "Önceki adım", exact: true }).click();
  await expect(last).toHaveCount(0);
  expect((await storage(page)).draft?.helpLevel).toBe(5);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  const saved = await storage(page);
  expect(saved.sessions).toEqual(before.sessions);
  expect(saved.reviews).toEqual(before.reviews);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(stem).toBeVisible();
  expect((await storage(page)).draft).toEqual(saved.draft);
  await page.locator(".answer-options .answer").first().click();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)?.assisted).toBe(true);
});

test("kayıtlı deneme ve sonuç sayfası yalnız eşleşen soru sürümünün çizimini açar", async ({ page, context }) => {
  await prepare(page);
  const existing = await storage(page);
  const angle = lineAnglesPractice042[2];
  const now = new Date("2026-11-23T12:00:00Z").getTime();
  const fixture = examDraftSchema.parse({
    id: "exam:source-figures-revision-fixture",
    title: "Görsel sürüm denetimi",
    kind: "branch",
    exam: "TYT",
    items: [
      {
        id: "n1",
        lessonId: "newton",
        subjectId: "tyt-fizik",
        subjectName: "Fizik",
        lessonTitle: "Kuvvet ve Newton yasaları",
        prompt: "2 kg cisme sağa 10 N, sola 4 N uygulanıyor. İvme?",
        options: ["Sağa 3 m/s²", "Sağa 7 m/s²", "Sola 3 m/s²"],
        answer: 0,
        explanation: "Fnet=10−4=6 N sağa; a=6/2=3 m/s² sağa.",
        hint: "Önce net kuvveti bul, sonra kütleye böl.",
      },
      {
        id: angle.id,
        lessonId: "tyt-geo-acilar-kaynak-pekitirme-032",
        subjectId: "tyt-geometri",
        subjectName: "Geometri",
        lessonTitle: "Geometrinin dili: kaynakla pekiştir",
        prompt: angle.prompt.tr + " Yedekteki eski soru metni.",
        options: angle.options.map((option) => option.tr),
        answer: angle.answer,
        explanation: angle.explanation.tr,
      },
    ],
    answers: [null, null],
    flagged: [],
    index: 0,
    startedAt: now,
    deadline: now + 600_000,
    durationSeconds: 600,
    mode: "learning",
    helpEnabled: true,
    helpLevels: [0, 0],
  });
  // Represent an existing saved exam. All reopening, assistance and finish actions use the normal UI.
  await page.evaluate((state) => new Promise<void>((resolve, reject) => {
    const request = indexedDB.open("yksmania", 2);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction("state", "readwrite");
      tx.objectStore("state").put(state, "current");
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onabort = () => { db.close(); reject(tx.error); };
    };
  }), { ...existing, examDraft: fixture });
  await context.setOffline(true);
  await page.goto("/#/exams");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const exam = page.locator(".exam-question");
  await expect(exam.getByRole("figure", { name: "Cisme etki eden kuvvetler", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "İpucu al", exact: true }).click();
  await expect(exam.getByRole("figure", { name: "Sağı pozitif seç", exact: true })).toBeVisible();
  expect((await storage(page)).examDraft?.helpLevels?.[0]).toBe(1);
  await page.getByRole("button", { name: "Soru 2, boş", exact: true }).click();
  await expect(exam.getByRole("heading", { level: 2 })).toContainText("Yedekteki eski soru metni.");
  await expect(exam.locator(".source-question-figure")).toHaveCount(0);
  await page.getByRole("button", { name: "Denemeyi bitir", exact: true }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Bitir ve sonucu gör", exact: true }).click();
  const results = page.locator(".exam-solution");
  await expect(results).toHaveCount(2);
  await results.first().locator("summary").click();
  await expect(results.first().getByRole("figure", { name: "Cisme etki eden kuvvetler", exact: true })).toBeVisible();
  await results.last().locator("summary").click();
  await expect(results.last().locator(".source-question-figure")).toHaveCount(0);
  const finished = await storage(page);
  expect(finished.examSessions.at(-1)?.items).toEqual(fixture.items);
  expect(finished.sessions).toEqual(existing.sessions);
  expect(finished.reviews).toEqual(existing.reviews);
});

test("öğle Güneşi sorusunda verilen açıları ve açıklanan çözümü ayrı görür", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=dunya-sekli-hareket");
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const stem = page.getByRole("figure", { name: "Gözlemcinin enlemi ve Güneş deklinasyonu", exact: true });
  const hint = page.getByRole("figure", { name: "Verilen açıların işaretlerini oku", exact: true });
  const distance = page.getByRole("figure", { name: "İki enlem arasındaki açıyı bul", exact: true });
  const horizon = page.getByRole("figure", { name: "Yüksekliği yerel ufuktan ölç", exact: true });
  await expect(stem.locator("svg text")).toHaveText(["0°", "+35°", "−23,5°"]);
  await expect(stem.getByRole("img")).toHaveAccessibleDescription(/kuzeyinde \+35°.*güneyinde −23,5°/);
  await expect(stem.locator("figcaption")).toHaveText("0° ekvator. + kuzey, − güney.");
  await expect(hint).toHaveCount(0);
  await expect(distance).toHaveCount(0);
  await expect(horizon).toHaveCount(0);
  await checkFigureBounds(stem);
  await stem.screenshot({ path: info.outputPath("gunes-meridyeni-320.png") });
  const earlier = await storage(page);

  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(hint).toBeVisible();
  await expect(hint).not.toContainText(/58,5|31,5/);
  await expect(hint.getByRole("img")).not.toHaveAccessibleDescription(/58,5|31,5/);
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  await advanceSavedHelp(page, 2);
  await expect(distance).toHaveCount(0);
  await expect(horizon).toHaveCount(0);
  await advanceSavedHelp(page, 3);
  await expect(distance.locator("svg text").last()).toHaveText("58,5°");
  await checkFigureBounds(distance);
  await expect(horizon).toHaveCount(0);
  await advanceSavedHelp(page, 4);
  await expect(horizon.getByRole("img")).toHaveAccessibleDescription(/ufuktan yüksekliği 31,5°/);
  await checkFigureBounds(horizon);
  await horizon.screenshot({ path: info.outputPath("gunes-ufuk-acisi-320.png") });
  const saved = await storage(page);
  expect(saved.sessions).toEqual(earlier.sessions);
  expect(saved.reviews).toEqual(earlier.reviews);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(stem).toBeVisible();
  expect((await storage(page)).draft).toEqual(saved.draft);
});
