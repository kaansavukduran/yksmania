import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

// Each chapter opens a fresh profile, so the CI groups can split this file.
test.describe.configure({ mode: "parallel" });

test("Today opens, resumes and advances the same story journey offline", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await prepare(page);
  await page.goto("/#/today");
  const before = learning(await storage(page));
  const logo = page.locator(".brand-symbol");
  await expect(logo).toBeVisible();
  await expect.poll(() => logo.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);

  await context.setOffline(true);
  await page.getByRole("link", { name: "Aion’la hikâyeye başla", exact: true }).press("Enter");
  await expect(page.getByRole("heading", { name: "Parantez İsyanı", exact: true })).toBeVisible();
  const aion = page.locator(".academy-mascot .aion-sprite");
  await expect(aion).toHaveCSS("scale", "-1 1");
  const box = (await aion.boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.95, box.y + box.height * 0.35);
  await expect(aion).toHaveAttribute("data-frame", "11");
  await page.mouse.move(box.x - 10, box.y + box.height * 0.35);
  await expect(aion).toHaveAttribute("data-frame", "13");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  await expect(page.getByRole("heading", { name: "İnceleme", exact: true })).toBeFocused();
  await page.locator(".sidebar").getByRole("button", { name: "Bugün", exact: true }).click();
  await page.reload();
  await page.getByRole("link", { name: "Aion’la hikâyeye devam et", exact: true }).click();
  await expect(page.getByRole("heading", { name: "İnceleme", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Göreve geç", exact: true }).click();
  await page.getByRole("radio", { name: "7", exact: true }).check();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await page.getByRole("button", { name: "Bölümü bitir", exact: true }).click();
  await page.getByRole("link", { name: "Sıradaki hikâye · Bodrumun Eksi Katı", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Bodrumun Eksi Katı", exact: true })).toBeVisible();
  const after = await storage(page);
  expect(after.explorations["academy:parantez-isyani"]).toMatchObject({ completed: true });
  expect(learning(after)).toEqual(before);
});

test("Academy chapters share the classic save and finish offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(90_000);
  await prepare(page);
  const before = await storage(page);
  await page
    .locator(".sidebar")
    .getByRole("button", { name: "Hikâyeli çalışma", exact: true })
    .click();
  await expect(page.getByText("0 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  await page.getByRole("link", { name: "Kantin Tostunun Hücre Krizi" }).click();
  await page.getByRole("button", { name: "İncelemeye geç" }).click();
  await expect(
    page.getByRole("heading", { name: "İnceleme", exact: true }),
  ).toBeFocused();
  const osmose = page.locator(
    '[data-section-figure="Aynı su yönü, iki farklı hücre sonucu"]',
  );
  await expect(osmose.locator("svg")).toBeVisible();
  const controls = osmose.getByRole("button");
  await expect(controls.first()).toBeVisible();
  const diagramBefore = await osmose.locator("svg").innerHTML();
  await controls.last().click();
  await expect
    .poll(() => osmose.locator("svg").innerHTML())
    .not.toBe(diagramBefore);
  await page.getByText("Çözümlü örnek", { exact: true }).click();
  await expect(
    page.getByText("Hayvan hücresi su kaybederek büzülür.", { exact: false }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Göreve geç" }).click();
  await expect(
    page.getByRole("heading", { name: "Görev", exact: true }),
  ).toBeFocused();
  await page
    .getByRole("radio", { name: "Su hücreden çıkar ve hücre büzülür." })
    .check();
  await page.getByRole("button", { name: "Cevabı kontrol et" }).click();
  await expect(
    page.getByText("Net su hareketinin yönünü ters okudun.", { exact: false }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Bölümü bitir" })).toHaveCount(
    0,
  );
  await page.getByRole("button", { name: "Tekrar dene", exact: true }).click();
  await page
    .getByRole("radio", { name: "Su hücreye girer ve hücre şişer." })
    .check();
  await page.getByRole("button", { name: "Cevabı kontrol et" }).click();
  await page.getByRole("button", { name: "Bölümü bitir" }).click();
  await expect(
    page.getByText("Hikâye bölümü tamamlandı.", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Kopya Kağıtları", exact: true }),
  ).toHaveAttribute("href", /#\/cheatsheets\?topic=detail-/);
  const result = await storage(page);
  expect(result.explorations["academy:kantin-tostu"]).toMatchObject({
    stage: "done",
    completed: true,
  });
  expect(learning(result)).toEqual(learning(before));
  expect(result.notes).toEqual(before.notes);
  expect(result.settings).toEqual(before.settings);

  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(
    page.getByText("Hikâye bölümü tamamlandı.", { exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  await expect(page.getByText("1 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  await page.getByRole("link", { name: "Kalan Kaçakçısı" }).click();
  await page.getByRole("button", { name: "İncelemeye geç" }).click();
  await expect(page.getByRole("heading", { name: "İnceleme" })).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.getByRole("heading", { name: "İnceleme" })).toBeVisible();
  const remainder = page.locator(
    '[data-section-figure="İkinci derece bölenin iki köküyle kalanı kur"]',
  );
  await expect(remainder.locator("svg")).toBeVisible();
  const slider = remainder.getByRole("slider").first();
  const oldValue = await slider.inputValue();
  await slider.press(
    oldValue === (await slider.getAttribute("max"))
      ? "ArrowLeft"
      : "ArrowRight",
  );
  await expect.poll(() => slider.inputValue()).not.toBe(oldValue);
  await page.getByRole("button", { name: "Göreve geç" }).click();
  await page.getByRole("radio", { name: "4x − 2", exact: true }).check();
  await page.getByRole("button", { name: "Cevabı kontrol et" }).click();
  await page.getByRole("button", { name: "Bölümü bitir" }).click();
  await expect(
    page.getByText("Hikâye bölümü tamamlandı.", { exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Konu anlatımı ve videolar" }).click();
  await expect(
    page.getByRole("link", { name: "Hikâyeyle çalış · Kalan Kaçakçısı" }),
  ).toBeVisible();
  expect(learning(await storage(page))).toEqual(learning(before));
});

test("paragraph evidence and the independent prompt fit a narrow large-text viewport", async ({
  page,
  context,
}) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 320, height: 810 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/today");
  const todayMascot = page.locator(".hero-art").getByRole("img", { name: "Aion", exact: true });
  await expect(todayMascot).toBeVisible();
  await expect(todayMascot).toHaveCSS("scale", "1");
  await expect(todayMascot).toHaveAttribute("data-frame", "0");
  await page.goto("./#/academy");
  const mascot = page.locator(".academy-mascot").getByRole("img", { name: "Aion", exact: true });
  await expect(mascot).toBeVisible();
  await expect(mascot).toHaveCSS("scale", "-1 1");
  await expect(mascot).toHaveAttribute("data-frame", "0");
  await mascot.locator(".aion-texture").evaluate(async (texture) => {
    const src = getComputedStyle(texture).backgroundImage.match(/^url\("(.+)"\)$/)?.[1];
    if (!src) throw new Error("Aion’s atlas is missing");
    const image = new Image();
    image.src = src;
    await image.decode();
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page
    .getByRole("link", { name: "Fotokopi Faciası", exact: true })
    .press("Enter");
  await expect(mascot).toHaveCSS("scale", "-1 1");
  await expect(mascot).toHaveAttribute("data-frame", "0");
  await page.getByRole("button", { name: "İncelemeye geç" }).press("Enter");
  await expect(page.getByRole("heading", { name: "İnceleme" })).toBeFocused();
  await expect(page.locator(".academy-stage")).toHaveCSS(
    "animation-name",
    "none",
  );
  const evidence = page.getByRole("button", {
    name: /Kayıp sayfanın aslı dolaptaydı/,
  });
  await evidence.press("Enter");
  await expect(evidence).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByText("Bu cümle aslın nerede olduğunu", { exact: false }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Göreve geç" }).press("Enter");
  const right = page.getByRole("radio", {
    name: "Ziyaretçiler giremezken görevliler içeride çalıştı.",
  });
  await right.press("Space");
  await expect(right).toBeChecked();
  const overflows = await page.evaluate(
    () => document.documentElement.scrollWidth > innerWidth,
  );
  expect(overflows).toBe(false);
  await page.getByRole("button", { name: "Cevabı kontrol et" }).press("Enter");
  await page.getByRole("button", { name: "Bölümü bitir" }).press("Enter");
  await expect(
    page.getByText("Hikâye bölümü tamamlandı.", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Baştan izle" }).press("Enter");
  await expect(page.getByRole("heading", { name: "Olay yeri" })).toBeFocused();
  expect(
    (await storage(page)).explorations["academy:fotokopi-arsivi"],
  ).toMatchObject({ stage: "intro", completed: true });
  await page.getByRole("link", { name: "Konu anlatımı ve videolar" }).click();
  await expect(page).toHaveURL(/#\/lesson\?id=yardimci-dusunce$/);
  await expect(
    page.getByRole("link", { name: "Hikâyeyle çalış · Fotokopi Faciası" }),
  ).toBeVisible();
});

test("legacy backup preview and retry archive only known episode dates", async ({
  page,
}) => {
  await prepare(page);
  const before = await storage(page);
  await page.goto("./#/academy");
  await page
    .getByText("Eski Absürd Akademi yedeğini ekle", { exact: true })
    .click();
  const input = page.getByLabel("Absürd Akademi JSON yedeği");
  const backup = (date: string) => ({
    name: "osym-mania-absurd-yedek-2026-11-30.json",
    mimeType: "application/json",
    buffer: Buffer.from(
      JSON.stringify({
        schemaVersion: 1,
        completedEpisodes: {
          "tyt-biyoloji-05": {
            lastCompletedAt: date,
            stars: 3,
            completedReviews: [3, 7, 21],
          },
          "tyt-biyoloji-99": { lastCompletedAt: date },
        },
        xp: 90,
        theme: "comic",
      }),
    ),
  });
  await input.setInputFiles(backup("2026-11-29"));
  await expect(
    page.getByText(
      "1 yeni bölüm kaydı eklenecek. 1 bölüm kaydı doğrulanamadı.",
    ),
  ).toBeVisible();
  expect(await storage(page)).toEqual(before);
  await page.getByRole("button", { name: "Vazgeç", exact: true }).click();
  await expect(input).toBeFocused();
  expect(await storage(page)).toEqual(before);
  await input.setInputFiles(backup("2026-11-30"));
  await page.getByRole("button", { name: "Arşive ekle", exact: true }).click();
  await expect(
    page.getByText("1 eski bölüm arşivde", { exact: true }),
  ).toBeVisible();
  expect(await storage(page)).toEqual({
    ...before,
    explorations: {
      ...before.explorations,
      "academy-legacy:tyt-biyoloji-05": { completed: true, date: "2026-11-30" },
    },
  });
  await input.setInputFiles(backup("2026-11-28"));
  await expect(
    page.getByText("0 yeni bölüm kaydı eklenecek.", { exact: false }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Arşive ekle" }),
  ).toBeDisabled();
  await expect(page.getByText("0 / 535 hikâye bölümü tamamlandı")).toBeVisible();
});

test("the first three Foundations stories reuse the exact classic lesson models", async ({
  page,
  context,
}) => {
  test.setTimeout(60_000);
  await prepare(page);
  const before = await storage(page);
  await page.goto("./#/foundations?id=temel-mat-islem-onceligi");
  await page
    .getByRole("link", { name: "Hikâyeyle çalış · Parantez İsyanı" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Parantez İsyanı" }),
  ).toBeVisible();
  await context.setOffline(true);
  const chapters = [
    ["Parantez İsyanı", "Uzun işlemde sıra", "7", "temel-mat-islem-onceligi"],
    [
      "Bodrumun Eksi Katı",
      "Sayı doğrusu ve yön",
      "2",
      "temel-mat-negatif-sayilar",
    ],
    ["Kesir Terazisi", "Kesir ne anlatır?", "11/12", "temel-mat-kesirler"],
  ];
  for (const [title, figure, answer, lesson] of chapters) {
    if (title !== "Parantez İsyanı")
      await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(
      page.locator(`[data-section-figure="${figure}"] svg`),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Klasik ön ders" }),
    ).toHaveAttribute("href", `#/foundations?id=${lesson}`);
    await expect(
      page.getByRole("link", { name: "Kopya Kağıtları", exact: true }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page
      .getByRole("button", { name: "Cevabı kontrol et", exact: true })
      .click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(
      page.getByText("Hikâye bölümü tamamlandı.", { exact: true }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(learning(before));
});

test("four new Foundations experiments lead from the model to a different problem", async ({
  page,
  context,
}) => {
  test.setTimeout(90_000);
  await prepare(page);
  const before = await storage(page);
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Kaçan Virgüller", "Virgülden sonra ne var?", "0,36 ve %36"],
    ["Kuvvet Robotu ve Kök Kapısı", "Karekök: kareyi geri al", "9"],
    ["X’i Yalnız Bırak", "Denklem: terazi dengesi", "4"],
    [
      "Alanı Saklayan Korsan",
      "Çarpımı ve toplamı tutan çift",
      "(x + 4)(x + 5)",
    ],
  ];
  for (const [title, figureTitle, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    const figure = page.locator(`[data-section-figure="${figureTitle}"]`);
    await expect(figure.locator("svg")).toBeVisible();
    const beforeChange = await figure.locator("svg").innerHTML();
    const slider = figure.getByRole("slider").first();
    if (await slider.count()) {
      await slider.press("ArrowLeft");
    } else {
      await figure.getByRole("button").filter({ visible: true }).nth(1).click();
    }
    await expect
      .poll(() => figure.locator("svg").innerHTML())
      .not.toBe(beforeChange);
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page
      .getByRole("button", { name: "Cevabı kontrol et", exact: true })
      .click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(
      page.getByText("Hikâye bölümü tamamlandı.", { exact: true }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(learning(before));
});

test("geometry stories put the given geometry inside the offline challenge", async ({
  page,
  context,
}) => {
  test.setTimeout(90_000);
  await prepare(page);
  const before = await storage(page);
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    [
      "Açı Dedektifi",
      "Açı çiftleri",
      "Müfettişin Dosyası",
      "Üstte 124 derece",
      "124° ve 56°",
    ],
    [
      "Fayans Deposunda Birim Krizi",
      "Uzunluk, alan, hacim",
      "Depo Etiketi",
      "0,6 metre",
      "3600 cm²",
    ],
    [
      "181 Derecelik Çatı",
      "İç açılar toplamı 180°",
      "Yeni Çatı Planı",
      "C iç açısı soru işareti",
      "61°",
    ],
  ];
  for (const [title, instruction, challenge, given, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(
      page.locator(`[data-section-figure="${instruction}"] svg`),
    ).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    const figure = page.locator(`[data-section-figure="${challenge}"]`);
    const image = figure.getByRole("img");
    await expect(image).toBeVisible();
    await expect(image).toHaveAccessibleName(new RegExp(given));
    await expect(image).not.toHaveAccessibleName(new RegExp(answer));
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page
      .getByRole("button", { name: "Cevabı kontrol et", exact: true })
      .click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(
      page.getByText("Hikâye bölümü tamamlandı.", { exact: true }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(learning(before));
});

test("physics dialogue is learner-controlled and the slope problem shows its own data", async ({
  page,
  context,
}) => {
  test.setTimeout(90_000);
  await prepare(page);
  const before = await storage(page);
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Uzay Servisi", "Birimler de sadeleşir", "15 m/s"],
    ["Tozun Bilimsel Etiketi", "Katsayı ve üs", "5,8 × 10⁻⁴ m"],
    ["Musluk Orkestrası", "Ters orantı: çarpım sabit", "8 dakika"],
    ["Grafik Kaçakçısı", "Eğim: ne kadar hızlı değişiyor?", "4 m/s"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    const back = page.getByRole("button", { name: "Önceki söz" });
    await expect(back).toBeDisabled();
    const forward = page.getByRole("button", { name: "Sonraki söz" });
    await forward.press("Enter");
    await expect(page.getByText("2 / 3", { exact: true })).toBeVisible();
    await back.press("Enter");
    await expect(page.getByText("1 / 3", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(
      page.locator(`[data-section-figure="${figure}"] svg`),
    ).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Grafik Kaçakçısı") {
      const graph = page
        .locator('[data-section-figure="Radar Çizgisi"]')
        .getByRole("img");
      await expect(graph).toHaveAccessibleName(
        /2 saniyede 6 metreden, 5 saniyede 18 metreye/,
      );
      await expect(graph).not.toHaveAccessibleName(/4 m\/s/);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page
      .getByRole("button", { name: "Cevabı kontrol et", exact: true })
      .click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(
      page.getByText("Hikâye bölümü tamamlandı.", { exact: true }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(learning(before));
});

test("chemistry and biology stories distinguish related quantities and preserve their givens", async ({
  page,
  context,
}) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 375, height: 820 });
  await prepare(page, true);
  const before = await storage(page);
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Şişelerin Kimlik Kontrolü", "Tanecik resmini oku", "Saf bileşik"],
    ["Buzun Mola Dakikaları", "Isınma eğrisi", "Erime"],
    ["Alaşım Fişi", "Yüzde: parça ÷ bütün", "Cu ve %25"],
    [
      "Kalbin Kadro Listesi",
      "Hücreden organizmaya",
      "Kalp kası dokusu → kalp → dolaşım sistemi",
    ],
    ["Mikrometre Sahnesi", "Önce birimi eşitle", "80"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(
      page.locator(`[data-section-figure="${figure}"] svg`),
    ).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Şişelerin Kimlik Kontrolü") {
      await expect(
        page.locator('[data-section-figure="Yeni Şişe"]').getByRole("img"),
      ).toHaveAccessibleName(/ortada bir C, iki yanında birer O/);
    }
    if (title === "Buzun Mola Dakikaları") {
      await expect(
        page
          .locator('[data-section-figure="Sabit Bölgenin Raporu"]')
          .getByRole("img"),
      ).toHaveAccessibleName(/2 ve 4 dakikada 0 derece/);
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page
      .getByRole("button", { name: "Cevabı kontrol et", exact: true })
      .click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(
      page.getByText("Hikâye bölümü tamamlandı.", { exact: true }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(learning(before));
});

test("all Foundations are findable and the six verbal stories work offline", async ({
  page,
  context,
}) => {
  test.setTimeout(90_000);
  await prepare(page);
  const before = await storage(page);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/academy");
  const filters = page.getByLabel("Bölümleri göster");
  await filters.selectOption("AYT");
  await expect(
    page.getByRole("link", { name: "Kalan Kaçakçısı", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Ek Bavulu", exact: true }),
  ).toHaveCount(0);
  await page
    .getByRole("link", { name: "Kalan Kaçakçısı", exact: true })
    .click();
  await page.getByRole("button", { name: "İncelemeye geç" }).click();
  await expect(
    page.locator(
      '[data-section-figure="İkinci derece bölenin iki köküyle kalanı kur"] svg',
    ),
  ).toBeVisible();
  await page
    .getByRole("main")
    .getByRole("link", { name: "Hikâye haritası", exact: true })
    .click();
  await filters.selectOption("foundation");
  await expect(
    page.getByRole("list", { name: "Bölüm haritası" }).getByRole("listitem"),
  ).toHaveCount(25);
  const chapters = [
    [
      "Manşet Canavarı",
      "Paragraf bir düşüncedir",
      "Ölçümleri karşılaştırmak için koşulları aynı tutmak gerekir.",
    ],
    ["Ek Bavulu", "Kök ve ekler", "Yol"],
    ["Pusula Arızası", "Ölçek", "1,5 km"],
    ["Yüzyıl Ayarcısı", "Yılı yüzyıla çevir", "19. ve 20. yüzyıl"],
    [
      "Öncül Tamircisi",
      "Argümanın haritası",
      "Pati rozetli ama robot olmayan bir öğrenci olabilir.",
    ],
    ["Kavram Fişleri", "Kavramlar arası ilişki", "Ahlak"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(
      page.locator(`[data-section-figure="${figure}"] svg`),
    ).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Pusula Arızası") {
      await expect(
        page
          .locator('[data-section-figure="İki İşaret Arası"]')
          .getByRole("img"),
      ).toHaveAccessibleName(/3 santimetre, ölçek 1 bölü 50 000/);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page
      .getByRole("button", { name: "Cevabı kontrol et", exact: true })
      .click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(
      page.getByText("Hikâye bölümü tamamlandı.", { exact: true }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(learning(before));
});

test("the first eight TYT mathematics and geometry chapters use their classic topic models", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = await storage(page);
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    [
      "Sıfıra Bölen Gişe",
      "Tanım koşulunu sadeleştirerek silemezsin",
      "0 ve tanımsız",
    ],
    [
      "Tek Turnike",
      "Çarpımda bir çift yeter; işarette sıfır önce gelir",
      "n(n + 1)",
    ],
    ["Merdiven Numaracısı", "Uçlar dahilken kaç terim var?", "9"],
    [
      "Sahte Asallar Çadırı",
      "Bölen denemesi neden karekökte biter?",
      "Bileşik. Çünkü 7 × 17 = 119.",
    ],
    [
      "Boş Raf Bekçisi",
      "Büyük sayıları hesaplamadan ortak çarpımı sadeleştir",
      "36",
    ],
    ["Rakam Turnikesi", "Rakam yer değiştirirse değer de değişebilir", "30"],
    ["Zikzaklı Paralel Korsanı", "Paralellik açıları birbirine bağlar", "116°"],
    ["Açının Adresi", "Açı adından köşeye ve kollara git", "O"],
  ];
  const filters = page.getByLabel("Bölümleri göster");
  await filters.selectOption("TYT");
  await expect(
    page.getByRole("list", { name: "Bölüm haritası" }).getByRole("listitem"),
  ).toHaveCount(313);
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(
      page.locator(`[data-section-figure="${figure}"] svg`),
    ).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Zikzaklı Paralel Korsanı") {
      await expect(
        page
          .locator('[data-section-figure="Korsanın Çizdiği Paraleller"]')
          .getByRole("img"),
      ).toHaveAccessibleName(
        /üst kesişimde.*116 derece.*alt kesişimde.*x var/i,
      );
    }
    if (title === "Açının Adresi") {
      await expect(
        page.locator('[data-section-figure="Postacının Yeni Adresi"] svg'),
      ).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page
      .getByRole("button", { name: "Cevabı kontrol et", exact: true })
      .click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(
      page.getByText("Hikâye bölümü tamamlandı.", { exact: true }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await expect(page.getByText("8 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(learning(before));
});

test("the divisibility and second triangle package follows each exact lesson binding", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = await storage(page);
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    [
      "Karekök Kontrol Kulesi",
      "Asallık denemesini neden karekökte bitirirsin?",
      "13 ile bölünmeyi denemek",
    ],
    ["Sıfır Basma Sırası", "Asal çarpan sayacı bir kopya sayımıdır", "6"],
    ["Kalan Treni", "Eşitlik tek başına bölme işlemi değildir", "14 ve 2"],
    ["İki Zilin Buluşması", "Eş parça ile ortak buluşmayı ayır", "36 dk"],
    [
      "Kare Fayans Zanaatı",
      "Kareyle kaplama: kenarın bölen olması gerekir",
      "42 cm",
    ],
    ["Dış Açının Kapısı", "Dış açı uzak iki iç açıyı toplar", "73°"],
    [
      "Çubuk Kapanma Krizi",
      "Bilinmeyen kenarı iki açık sınır arasında tut",
      "5 cm",
    ],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(
      page.locator(`[data-section-figure="${figure}"] svg`),
    ).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Dış Açının Kapısı") {
      const diagram = page
        .locator('[data-section-figure="Uzantıdaki İşaret"]')
        .getByRole("img");
      await expect(diagram).toHaveAccessibleName(
        /A iç açısı 49 derece. B dış açısı 122 derece ve C iç açısı x/,
      );
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page
      .getByRole("button", { name: "Cevabı kontrol et", exact: true })
      .click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(
      page.getByText("Hikâye bölümü tamamlandı.", { exact: true }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await expect(page.getByText("7 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(learning(before));
});

test("rational and right-triangle chapters use exact diagrams and save offline", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = await storage(page);
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    [
      "Kesir Pasta Tezgâhı",
      "Toplama ve çıkarma neden ortak payda ister?",
      "5/8",
    ],
    ["Devreden Etiket", "Önce tekrarlayan kuyrukları hizala", "14/99"],
    [
      "Eksi Ayna Geçidi",
      "Yön yalnız negatifle çarpma ve bölmede neden döner?",
      "x ≥ −4",
    ],
    ["İki Kapılı Sayı Yolu", "Ve: ortak bölgeyi al", "−2 < x ≤ 4"],
    ["Hipotenüs Ekspresi", "Pisagor: karelerin alanından uzunluğa", "13"],
    ["Sinüsün Bakım Katı", "sin, cos, tan ve cot birer orandır", "24/25"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(
      page.locator(`[data-section-figure="${figure}"] svg`),
    ).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Hipotenüs Ekspresi") {
      const diagram = page
        .locator('[data-section-figure="Ekspres Halat"]')
        .getByRole("img");
      await expect(diagram).toHaveAccessibleName(
        /yatay dik kenarı 5, düşey dik kenarı 12/,
      );
      await expect(diagram).not.toHaveAccessibleName(/13/);
    }
    if (title === "Sinüsün Bakım Katı") {
      await expect(
        page.locator('[data-section-figure="Oran Kilidi"] svg'),
      ).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page
      .getByRole("button", { name: "Cevabı kontrol et", exact: true })
      .click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(
      page.getByText("Hikâye bölümü tamamlandı.", { exact: true }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(learning(before));
});

test("distance and centroid activities connect to their offline challenge without awarding mastery", async ({
  page,
  context,
}) => {
  test.setTimeout(90_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);

  const chapters = [
    ["Eksi Yutan Ayna Evi", "Eşitlik iki simetrik uzaklık noktası verir", "−5 ve 3"],
    ["İki Posta Kutusu", "İki noktaya uzaklık toplamı neden arada sabit?", "7 ve −2 ≤ x ≤ 5"],
    ["Kenarortay Golemi", "Kenarortay ve ağırlık merkezi G", "15 cm"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Kenarortay Golemi") {
      const diagram = page.locator('[data-section-figure="Golemin Denge Kolu"]').getByRole("img");
      await expect(diagram).toHaveAccessibleName(/BM ve MC eşit.*GM 5 santimetre/);
      await expect(diagram).not.toHaveAccessibleName(/15/);
      await expect(diagram.getByText("5 cm", { exact: true })).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }

  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("powers and similarity use exact measurements in the offline Academy", async ({
  page,
  context,
}) => {
  test.setTimeout(90_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Parantez Roketi", "Negatif taban ve negatif üs: işaret tablosu", "9 ve −9"],
    ["Virgül Kargosu", "Virgülün yeri ile üs birlikte hareket eder", "7,2 × 10⁻⁴"],
    ["Ters Yakıt Musluğu", "Negatif üs: karşılık, eksi sonuç değil", "−1/8"],
    ["Kelebek Klonlayıcı", "Benzerlik oranı k: uzunluklar k ile, alan k² ile değişir", "37,5 cm²"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Kelebek Klonlayıcı") {
      const drawing = page.locator('[data-section-figure="Klonun Kumaşı"]').getByRole("img");
      await expect(drawing).toHaveAccessibleName(/10 ve 7,5 santimetre/);
      await expect(drawing).not.toHaveAccessibleName(/37,5/);
      await expect(drawing.getByText("10 cm", { exact: true })).toBeVisible();
      await expect(drawing.getByText("7,5 cm", { exact: true })).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("radicals, sliding triangles and distances work from the real offline map", async ({
  page,
  context,
}) => {
  test.setTimeout(90_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);

  const chapters = [
    ["Kök Ayıran Golem", "Tam kare çarpanı dışarı çıkar", "5√3"],
    ["Kayan Çatı, Sabit Alan", "Parçaları taşırken hangi işlemler alanı korur?", "12 cm² ve 12 cm²"],
    ["Koordinat Tapucusu", "İki nokta arası uzaklığı kur", "10"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Kayan Çatı, Sabit Alan") {
      const drawing = page.locator('[data-section-figure="İki Çatının Kumaşı"]').getByRole("img");
      await expect(drawing).toHaveAccessibleName(/sekiz santimetre.*üç santimetre/);
      await expect(drawing).not.toHaveAccessibleName(/12/);
      await expect(drawing.getByText("8 cm", { exact: true })).toBeVisible();
      await expect(drawing.getByText("3 cm", { exact: true })).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("number problems and polygon chapters keep scales and givens in offline tasks", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters: [string, string, string, [string, RegExp, string?]?][] = [
    ["Ters Orantı Cambazı", "Pompa sayısını değiştir, sabit işi koru", "8"],
    ["Arı Kralının Sekizgeni", "Kenar sayısından açıları ve köşegenleri tabloyla oku", "135°", ["Yeni Salon", /sekizgen/]],
    ["Dörtgen Soy Ağacı Davası", "Sınıfları birbiri içinde oku", "Kare"],
    ["Payda Freni", "Kesirli denklemde her terimi ve yasak değeri koru", "15"],
    ["Sıra Tutan Parantez", "İşlemin cümledeki sırasını parantezle koru", "10"],
    ["Kesir Devinin İkinci Tabağı", "Kalanın kesri yeni bir taban kullanır", "1/2"],
    ["Köşegen Mimarbaşısı", "Köşegenlerin kesişimi ile orta noktayı ayır", "9 ve 8", ["Kirişlerin Boyu", /on sekiz santimetre.*dört santimetre/, "4 cm"]],
    ["Yamuk İskelenin Orta Katı", "Orta tabanı ortalama olarak kur", "11 cm", ["Orta Kat Tahtası", /on dört santimetre.*sekiz santimetre/, "14 cm"]],
  ];
  for (const [title, figure, answer, problemDrawing] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    if (title === "Ters Orantı Cambazı") {
      await expect(page.getByText(/2026 TTKB.*havuz problemlerini/)).toBeVisible();
    }
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (problemDrawing) {
      const [caption, described, given] = problemDrawing;
      const drawing = page.locator(`[data-section-figure="${caption}"]`).getByRole("img");
      await expect(drawing).toHaveAccessibleName(described);
      await expect(drawing).not.toHaveAccessibleName(answer);
      if (given) await expect(drawing.getByText(given, { exact: true })).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("8 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("time problems and exact circle diagrams remain usable offline", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Yaş Farkı Saatçisi", "Aynı anda herkes aynı süre yaşlanır", "50"],
    ["Ustaların Hız Takımı", "Birlikte hızlar toplanır, süreler değil", "24/5 saat"],
    ["Kaçaklı Havuz Nöbeti", "Giriş ekler, çıkış azaltır", "6"],
    ["İki Trenin Randevusu", "Birbirine gelenler aralığı birlikte kapatır", "3"],
    ["Çapın Kalkanı", "Çapı gören çevre açı dik açıdır", "38°"],
    ["Dairenin Dilimci Ustası", "Daire dilimi alanı da aynı oranla bulunur", "12π"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Çapın Kalkanı") {
      const drawing = page.locator('[data-section-figure="Gezgin Kalkan"]').getByRole("img");
      await expect(drawing).toHaveAccessibleName(/Çemberin çapı AB/);
      await expect(drawing).not.toHaveAccessibleName(/38/);
      await expect(drawing.getByText("52°", { exact: true })).toBeVisible();
    }
    if (title === "Dairenin Dilimci Ustası") {
      const drawing = page.locator('[data-section-figure="Fırının Boyalı Dilimi"]').getByRole("img");
      await expect(drawing).toHaveAccessibleName(/yarıçapı altı santimetre.*yüz yirmi/);
      await expect(drawing).not.toHaveAccessibleName(/12π/);
      await expect(drawing.getByText("120°", { exact: true })).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("markets, bar charts and solid figures teach through the normal offline journey", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters: [string, string, string, [string, RegExp, string]?][] = [
    ["Eski Etikete Dönmeyen Pazar", "Art arda yüzdelerde her aşama yeni taban alır", "198"],
    ["Çifte Etiket Defteri", "İndirim etiket üzerinde yapılır", "%20"],
    ["Basit Faiz Kum Saati", "Ayı ve günü oranla aynı döneme çevir", "60"],
    ["Şerbetin Şeker Sayacı", "Karışırken şeker ve su kütlesini ayrı topla", "%25"],
    ["Bilet Kulübesinin Sütunları", "Sütunlar kategorileri aynı ölçekle karşılaştırır", "35", ["İki Günün Toplamı", /Pazartesi 18.*Çarşamba 17/, "Çarşamba"]],
    ["Prizma Kargo Laboratuvarı", "Hacmi taban alanından kur", "60", ["Kargonun Hacmi", /dört ve beş santimetre.*üç santimetre/, "5 cm"]],
    ["Firavunun Üç Kabı", "Hacimde üçte bir neden vardır?", "48", ["Kare Tabanlı Kap", /altı santimetre.*dört santimetre/, "4 cm"]],
    ["Konik Roket Kabini", "Koni: hacim silindirin üçte biri", "12π", ["İkinci Koni", /yarıçapı üç santimetre.*yükseklik dört santimetre/, "3 cm"]],
  ];
  for (const [title, figure, answer, problemDrawing] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    if (title === "Basit Faiz Kum Saati") {
      await expect(page.getByText(/2026 TTKB.*faiz problemlerini/)).toBeVisible();
    }
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (problemDrawing) {
      const [caption, described, given] = problemDrawing;
      const drawing = page.locator(`[data-section-figure="${caption}"]`).getByRole("img");
      await expect(drawing).toHaveAccessibleName(described);
      await expect(drawing).not.toHaveAccessibleName(answer);
      await expect(drawing.getByText(given, { exact: true })).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("8 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("sets and linear models finish offline with their own data", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Venn Labirentindeki İki Kulüp", "Sözel problemde önce dört ayrık bölgeyi doldur", "17"],
    ["Sıralı Bilet Tamircisi", "Her ilk seçimi her ikinci seçimle eşleştir", "(4, 3)"],
    ["Mantık Kapısının Şalteri", "İse yalnız doğru öncül ve yanlış sonuçta yanlıştır", "Kart okutuldu, kapı kapalı kaldı."],
    ["Jeton Doğrusunun Başlangıcı", "Bir doğruyu iki noktadan çiz", "11"],
    ["Özdeşlik Kazanının Kapağı", "İki kare farkı: toplam ile farkın çarpımı", "(3y − 5)(3y + 5)"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Venn Labirentindeki İki Kulüp") {
      const drawing = page.locator('[data-section-figure="İki Kulübün Birleşimi"]').getByRole("img");
      await expect(drawing).toHaveAccessibleName(/yalnız harita kulübünde sekiz, her iki kulüpte dört/);
      await expect(drawing).not.toHaveAccessibleName(/17/);
      await expect(drawing.getByText("4", { exact: true })).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("the last six mathematics topics teach and save offline from their real links", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Sıralı Sahne Biletleri", "Her dolan yuva bir seçeneği eksiltir", "60"],
    ["Etiketsiz İkiz Maskeler", "Etiketleri silince aynı kalan dizileri bir say", "10"],
    ["Kulübün Zorunlu Üyesi", "Zorunlu kişiyi sabitle, yasak kişiyi listeden çıkar", "10"],
    ["Pascal Çadırının Katsayısı", "Pascal satırını üstteki iki komşudan kur", "10"],
    ["Olasılık Çarkının Yazıları", "En az biri ve tam biri ayır", "3/8"],
    ["Ortanca Bilet Kuyruğu", "Ortancayı yazılış sırası belirlemez", "6"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Ortanca Bilet Kuyruğu") {
      const drawing = page.locator('[data-section-figure="Yedi Bekleme Süresi"]').getByRole("img");
      await expect(drawing).toHaveAccessibleName(/12, 4, 9, 4, 6, 24, 5/);
      await expect(drawing.getByText("4", { exact: true })).toHaveCount(2);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("the first physics chapters preserve measured data and direction in offline tasks", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Sıfırı Kayıp Cetvel", "Kalibrasyon ve sıfır sapması", "8,5"],
    ["Dev Karıncanın Özkütle Krizi", "Özkütle oranı neden miktara bağlı değildir?", "A"],
    ["Koridor Sörfünün Hız Kaydı", "Grafik okurken önce eksenlere bak", "3"],
    ["İki Ekibin Çekiş Arabası", "İkinci yasa: önce yönlü toplamı bul", "Sağa 4 m/s²"],
    ["Çanta Taşıyan Kaykaycı", "Yorulmak ile fiziksel iş aynı değildir", "0"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "İki Ekibin Çekiş Arabası") {
      const drawing = page.locator('[data-section-figure="Arabanın İvmesi"]').getByRole("img");
      await expect(drawing).toHaveAccessibleName(/Sağa doğru on sekiz newton, sola doğru altı newton/);
      await expect(drawing).not.toHaveAccessibleName(/ivme/);
      await expect(drawing.getByText("18 N", { exact: true })).toBeVisible();
    }
    if (title === "Koridor Sörfünün Hız Kaydı") {
      const drawing = page.locator('[data-section-figure="Dört Saniyelik Deneme"]').getByRole("img");
      await expect(drawing.getByText("Hız (m/s)", { exact: true })).toBeVisible();
      await expect(drawing.getByText("Zaman (s)", { exact: true })).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("thermal and electrical chapters use a real circuit and graph offline", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Çay Bardaklarının Ateşkesi", "Isı nereye akar, denge ne zaman oluşur?", "Küçükten büyüğe"],
    ["Rayın Bir Milimetresi", "Boyca değişimde önce ilk uzunluğu seç", "1,5"],
    ["Buzun Sabit Sıcaklık Satırı", "Enerji varken sıcaklık neden sabit kalabilir?", "Buz erir"],
    ["Yüklü Kürelerin Tokalaşması", "Dokunmada eşitlik için geometrik koşul gerekir", "+3q"],
    ["Tek Yoldaki İki Direnç", "Seri bağda aynı akım, paylaşılan gerilim", "2"],
    ["İkiye Ayrılan Mıknatıs", "Kutupları ayırmak, kutbu tek başına üretmek değildir", "3"],
    ["Su Cetvelinin Derinlik Ölçümü", "Aynı derinlikte kapları karşılaştır", "2"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Buzun Sabit Sıcaklık Satırı") {
      const drawing = page.locator('[data-section-figure="B–C Arası"]').getByRole("img");
      await expect(drawing).toHaveAccessibleName(/B ve C aynı sıcaklıkta/);
      await expect(drawing).not.toHaveAccessibleName(/erir/);
    }
    if (title === "Tek Yoldaki İki Direnç") {
      const drawing = page.locator('[data-section-figure="Dönüş Akımı"]').getByRole("img");
      await expect(drawing).toHaveAccessibleName(/on iki volt.*iki ohm.*dört ohm/);
      await expect(drawing.getByText("12 V", { exact: true })).toBeVisible();
      await expect(drawing.getByText("4 Ω", { exact: true })).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("7 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("physics search finds a classic topic and lets the student return to the same filter", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 870 });
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  await page.getByLabel("Bölümleri göster").selectOption("TYT");
  await page.getByLabel("Ders", { exact: true }).selectOption({ label: "Fizik" });
  const search = page.getByRole("searchbox", { name: "Hikâye veya konu ara" });
  await search.fill("sivi");
  await expect(page.getByRole("link", { name: "Taşırma Kabının Bileti" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Fotokopi Faciası" })).toHaveCount(0);
  await search.fill("sonuç olmamalı");
  await expect(page.getByText("Bu aramaya uyan bölüm bulunamadı.")).toBeVisible();
  await search.fill("yankinin donus");
  await expect(page.getByRole("list", { name: "Bölüm haritası" }).getByRole("listitem")).toHaveCount(1);
  await page.getByRole("link", { name: "Yankının Dönüş Bileti", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Yankının Dönüş Bileti" })).toBeVisible();
  await page.getByRole("link", { name: "Hikâye haritası", exact: true }).click();
  await expect(page.getByLabel("Ders", { exact: true })).toHaveValue(/fizik/);
  await expect(search).toHaveValue("yankinin donus");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
  expect(learning(await storage(page))).toEqual(before);
});

test("buoyancy and wave episodes preserve values through offline play", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Taşırma Kabının Bileti", "Arşimet: yer değiştiren sıvının ağırlığı", "30"],
    ["Dalga Mikserinin Tepeleri", "Genlik ile tepeden çukura uzaklık farklıdır", "4"],
    ["Sabit Ucun Ters Cevabı", "Sabit uç neden ters yansıtır?", "Sağa giden tepe"],
    ["Sığ Leğenin Dalga Aralığı", "Kırılma açısını normalden denetle", "3"],
    ["Yankının Dönüş Bileti", "Yankıda mesafeyi iki kez say", "68"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Dalga Mikserinin Tepeleri") {
      const drawing = page.locator('[data-section-figure="İki Tepe Arası"]').getByRole("img");
      await expect(drawing).toHaveAccessibleName(/iki metre ve x eşittir altı metre/);
      await expect(drawing.getByText("Konum (m)")).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("the last seven TYT physics topics teach optics with labelled diagrams offline", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Lüks Lambasının Uzaklığı", "Ters kareyi geometriden türet", "10"],
    ["Gölge Dekorunun Boyu", "Tek noktasal kaynakta sınırlar", "6"],
    ["Aynanın Normal Bekçisi", "Yansıma normalle başlar", "65°"],
    ["Çukur Aynanın Değişen Gösterisi", "Çukur ayna her zaman büyütmez", "Sanal, düz ve büyük"],
    ["Cam Kapısında Yön Değişimi", "Normal çizmeden açı seçme", "Açı küçülür, frekans korunur."],
    ["Gözlükçünün İki Odağı", "Yakınsak mercekte cismi odakla karşılaştır", "Sanal, düz ve büyük"],
    ["Filtrenin Renk Defteri", "Filtre bir bileşen yokken onu üretemez", "Işık geçmez"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Gölge Dekorunun Boyu") {
      const drawing = page.locator('[data-section-figure="İkinci Perde"]').getByRole("img");
      await expect(drawing).toHaveAccessibleName(/2 metre boyunda engel.*6 metre uzakta perde/);
      await expect(drawing.getByText("6 m", { exact: true })).toBeVisible();
    }
    if (title === "Aynanın Normal Bekçisi") {
      const drawing = page.locator('[data-section-figure="İkinci Ayna"]').getByRole("img");
      await expect(drawing).toHaveAccessibleName(/25 derece/);
      await expect(drawing).not.toHaveAccessibleName(/65/);
      await expect(drawing.getByText("Normal", { exact: true })).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("7 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("the Chemistry Workshop teaches measurements and atom identity without a network", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Simyacının Kapalı Terazisi", "Kütleyi hangi sistemde ölçtüğünü belirle", "64"],
    ["Bileşim Dedektifinin İki Sorusu", "Analitik kimya: ne var, ne kadar var?", "Nicel analiz"],
    ["Harf Etiketinin Kapısı", "Sembolü harf harf doğru oku", "Cl"],
    ["Etiket Bekçisinin Tehlike İşareti", "Tehlike ve risk aynı bilgi değildir", "Tehlike aynı, maruziyet riski azalabilir."],
    ["Folyodaki Az Sapan Yolcular", "Rutherford: çoğu geçer, azı güçlü sapar", "Pozitif yük küçük bir çekirdekte yoğunlaşır."],
    ["Atom Kartındaki Üç Köşe", "Gösterimde dört konumu doğru oku", "13, 14 ve 10"],
    ["İzotop İkizlerinin Kimliği", "Z–n grafiğinde çizgilerin anlamını kur", "İzotop"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Atom Kartındaki Üç Köşe") {
      const drawing = page.locator('[data-section-figure="Alüminyum İyon Kartı"]').getByRole("img");
      await expect(drawing).toHaveAccessibleName(/sol üstünde 27, sol altında 13, sağ üstünde 3 artı/);
      await expect(drawing).not.toHaveAccessibleName(/14 ve 10/);
      await expect(drawing.getByText("3⁺", { exact: true })).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("7 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("periodic trend stories teach from the exact chart and save offline", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Periyodik Tablonun Adres Kartı", "İlk 20 atomda periyot ve ana grup nasıl bulunur?", "4"],
    ["Elektron Katlarının Asansörü", "Önce taneciğin elektron sayısını bul", "2, 8"],
    ["Soy Gaz Locasının İki Koltuğu", "Soy gazlarda grup ile elektron sayısını ayır", "İkisi de 18. grupta, dış elektron sayıları farklı."],
    ["Atom Balonunun Yeni Katmanı", "Aynı grupta yeni katman eklenir", "Cl > F"],
    ["İyonlaşma Merdiveninin Büyük Basamağı", "Büyük sıçramanın öncesini say", "2"],
    ["Bağ Elektronunun Halat Oyunu", "Elektronegatiflik bağ içindeki çekimdir", "Elektronegatiflik"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "İyonlaşma Merdiveninin Büyük Basamağı") {
      const drawing = page.locator('[data-section-figure="Dört Enerji Ölçümü"]').getByRole("img");
      await expect(drawing).toHaveAccessibleName(/600, 1200, 4800 ve 6500/);
      await expect(drawing.getByText("4800", { exact: true })).toBeVisible();
      await expect(drawing.getByText("kJ/mol", { exact: true })).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("bond and naming stories preserve the molecule and learner records offline", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Lewis Çiftlerinin Gişesi", "Bağ çifti ile yalnız çifti ayır", "1"],
    ["Zıt Yüklerin Çekim Salonunda", "Elektron alışverişi iyonu oluşturur; bağ çekimdir", "İyonlar arasındaki elektrostatik çekim"],
    ["Tuz Etiketinin Nötr Hesabı", "Formülü en küçük nötr oranla kur", "Al₂O₃"],
    ["Paylaşılan Elektronların Halesi", "Dipol okunu hangi uca yönelttiğini açıkla", "Apolar, polar"],
    ["Molekül Oklarının Yarışı", "CO₂ ile H₂O: eş bağların farklı yönleri", "Sıfır olur"],
    ["Ön Ek Yazıcısının Oyunu", "Atom sayısından ön eki, ön ekten adı üret", "Kükürt dioksit"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Molekül Oklarının Yarışı") {
      const drawing = page.locator('[data-section-figure="Doğrusal İki Ok"]').getByRole("img");
      await expect(drawing).toHaveAccessibleName(/bir ok merkezden sola, öteki merkezden sağa/);
      await expect(drawing).not.toHaveAccessibleName(/sıfır/);
      await expect(drawing.getByText("O", { exact: true })).toHaveCount(2);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("phase and interaction stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Kutupları Olmayan Komşular", "London eğilimini koşullarıyla karşılaştır", "London"],
    ["Hidrojen Telefonunun İki Ucu", "İki çizgiyi iki farklı anlamla oku", "İki NH₃"],
    ["Kar Tanesinin Kimlik Kartı", "Kimlik ile görünüşü iki ayrı sütunda tut", "Fiziksel, kimyasal"],
    ["Kırağı Kapısının Asansörü", "Faz geçişleri ve enerji yönleri", "Kırağılaşma, enerji verir"],
    ["Bal Yarışının Kronometresi", "Viskoziteyi kontrollü deneyle gör", "Y daha viskoz"],
    ["Buhar Kabında İki Yön", "Kapalı kapta ters olay birikir", "Buharlaşma ve yoğuşma aynı hızda sürer."],
    ["Zirvenin Kaynama Derecesi", "Alçak basınç ve düdüklü tencere", "B"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("7 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("mass and measurement stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Plazma Sahnesinin Yük Sayacı", "Plazmanın yük taşıyıcıları", "Serbest elektronlar ve iyonlar"],
    ["Gölün Oksijen Nöbeti", "Suya besin fazlası ve oksijen dengesi", "Ölü alg parçalarının oksijen tüketen ayrışması"],
    ["Musluğun Su Bütçesi", "Su bütçesi: hacmi debiden kur", "6"],
    ["Kapalı Kutunun Artanı", "Ürün toplamı ile son karışım farklıdır", "40 g ve 48 g"],
    ["Kurabiye Modelinin Sınırı", "Mümkün ürün miktarını iki yoldan bul", "3 C, 2 A"],
    ["Oran Terazisinin Sabit Kefesi", "Kütle verilerinden oran bul", "4 : 3"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("stoichiometry stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Avogadro’nun Sayım Bileti", "Kütle, mol ve tanecik arasında birim köprüsü kur", "3,01 × 10²³"],
    ["Sayım Gişesinin Atom Listesi", "Mol saymadan önce neyi saydığını söyle", "0,75 mol"],
    ["Terazinin Mol Etiketi", "Eşit kütle ile eşit tanecik farklıdır", "NH₃"],
    ["Normal Koşulun Balon Kapısı", "Normal koşul etiketi hangi veriyi saklar", "1,50 mol"],
    ["Atom Deposunun Mühürleri", "Katsayı değişir, kimlik değişmez", "2, 1, 2"],
    ["Çözeltinin Çöken Dilekçesi", "Tam iyon ve net iyon denklemi", "Na⁺ ve Cl⁻"],
    ["Katsayı Köprüsünün Geçişi", "Geçişin merkezi moldür", "68 g"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("7 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("yield and mixture stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Az Görünen Malzemelerin Düellosu", "Küçük mol tek başına sınırlayıcı değildir", "6 mol"],
    ["Katının Kayıp Kütlesi", "Terazinin kapsamı ilk denklemindir", "8 g"],
    ["Fırının Verim Fişi", "Yüzdeyi doğru yönde kur", "%75"],
    ["Kireç Torbasının Saf Payı", "Numune bütün, saf kısım paydır", "%75"],
    ["İzotop Kefelerinin Oylaması", "Atom bolluğu ağırlığı belirler", "10,8 u"],
    ["İki Gazın Bilet Denetimi", "İki bilinmeyene iki bağımsız bilgi", "1 mol"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("solutions and acids stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Korsan Süspansiyon’un Lambası", "Dağılan ve dağıtıcı fazı adlandır", "Süspansiyon"],
    ["Tuz Kulesinin Yüzde Defteri", "Kütlece yüzde çözeltinin payıdır", "%20"],
    ["Damıtma Kulesinin Seçimi", "Ayırma hedefini önce seç", "Basit damıtma"],
    ["Turnusol Kontesi’nin Üç Kabı", "İndikatör bir aralık okur", "Çözelti asidiktir"],
    ["Nötrleşme Masasının Seyircileri", "Seyirci iyon yok olmaz", "K⁺ ve NO₃⁻"],
    ["Metal Kapısının Elektron Fişi", "Elektronu metal verir", "Yalnız Mg"],
    ["Kireç Arşivinin Üç Kimliği", "Kirecin üç ayrı adı", "Sönmüş kireç"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("7 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("everyday chemistry stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Yağlı Tabağın Kaçış Tüneli", "Kirin çevrelenmesinden durulamaya", "Kuyruklar yağa, başlar suya", "Aşama", "1", "2 · Kuyruklar yağa girer"],
    ["Polimer Ustasının Tekrar Kalıbı", "Etilendeki çift bağ zincirde ne olur?", "−CH₂−CH₂−", "Monomer (n)", "4", "4 etilen → 8 karbonlu zincir parçası"],
    ["Kantin Etiketinin Gizli Paydası", "Porsiyon hesabında önce referansı işaretle", "4,8 g", "Porsiyon", "50", "50 g → 9,0 g yağ"],
  ];
  for (const [title, figure, answer, control, value, readout] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    const model = page.locator(`[data-section-figure="${figure}"]`);
    await expect(model.getByRole("img")).toBeVisible();
    await model.getByRole("slider", { name: control }).fill(value);
    await expect(model.getByText(readout, { exact: false })).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS living systems stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Tostun Canlılık İfadesi", "Denge, hiç değişmemek değildir", "Homeostazi"],
    ["Fasulye Dedektifinin İkinci Saksısı", "Neyi değiştirdin, neyi ölçtün?", "Fide uzunluğu"],
    ["Mineral Deposunun Kayıp Anahtarı", "Enzim deneyinde eksiltme ve geri ekleme", "Mg²⁺ bu enzimin etkinliğine katkı sağlayabilir"],
    ["Şefin Isıyı Saklayan Suyu", "Eşit enerjide iki sıvının sıcaklık artışını karşılaştır", "A"],
    ["Şeker Vagonlarının Gizli Bağlantısı", "Bağ sayısında zincir sayısını unutma", "6"],
    ["Yağ Limanının İki Yönlü Kapısı", "Fosfolipitte iki farklı uç", "Her iki sulu ortama"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS biomolecule stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Baronun Kıvrımlı Yemeği", "Denatürasyon, tüm bağların kesilmesi değildir", "Katlanmanın bozulması"],
    ["Enzim Fırınının Sıcaklık Grafiği", "Sıcaklık grafiğinde ölçümü tahminden ayır", "40 °C"],
    ["İki Vitamin Çekmecesi", "İki çözünürlük grubunu ayrı tut", "A ve K"],
    ["Kütüphanenin Üç Parçalı Kartı", "Üç parçayı birleştir: baz, şeker, fosfat", "Urasil, riboz, fosfat"],
    ["Golgi’nin Kayıp Kargo Sırası", "Salgı yolu: ribozom, granüllü ER, Golgi, vezikül", "ER’deki ribozom → Golgi → salgı vezikülü"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    const model = page.locator(`figure[data-section-figure="${figure}"]`);
    await expect(model.getByRole("img")).toBeVisible();
    if (title === "Enzim Fırınının Sıcaklık Grafiği") {
      await expect(model).toContainText("20 °C’de göreli hız 4 birim.");
      await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(model).toContainText("30 °C’de göreli hız 7 birim.");
    }
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Enzim Fırınının Sıcaklık Grafiği") {
      const graph = page.locator('[data-section-figure="İkinci Hız Grafiği"]').getByRole("img");
      await expect(graph).toHaveAccessibleName(/30 derecede 7 birim, 40 derecede 8 birim, 50 derecede 3 birim/);
      await expect(graph).not.toHaveAccessibleName(/en yüksek/);
      await expect(graph.getByText("Göreli hız", { exact: true })).toBeVisible();
      await expect(graph.getByText("Sıcaklık (°C)", { exact: true })).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS classification stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Yarasanın Uçuş Dosyasında Kök", "Soy ağacını merdiven gibi okuma", "A ve C daha yakın"],
    ["Hücre Kapısında Kapsit Kartı", "Genom, kapsid ve zarfı katman katman oku", "Kapsit"],
    ["Üç Üst Âlemin Gişe Kartı", "Arke çeşitliliği: metanojen, halofil ve termofil", "Bakteri ve arke olasılıkları açık"],
    ["Tatlı Su Otobüsünün Kofulu", "Tatlı suda kontraktil koful neden çalışır?", "Fazla suyu uzaklaştırmak"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Yarasanın Uçuş Dosyasında Kök") {
      const tree = page.locator('[data-section-figure="İkinci Akrabalık Dosyası"]').getByRole("img");
      await expect(tree).toHaveAccessibleName(/kök B dalına ve ikinci bir düğüme ayrılır/);
      await expect(tree).not.toHaveAccessibleName(/daha yakın/);
      for (const label of ["A", "B", "C"]) {
        await expect(tree.getByText(label, { exact: true })).toBeVisible();
      }
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS life group stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Tohum Pasaportunun Yumurtalık Mührü", "Açık ve kapalı tohumlunun kanıtı", "Kapalı tohumlular"],
    ["Mantar Şefinin Dış Mutfağı", "Önce dışarıda parçala, sonra küçük ürünü al", "Enzim salgısı → dışarıda parçalanma → küçük ürünlerin emilimi"],
    ["Altı Bacaklı Bilet Kontrolü", "Böcek mi, başka eklembacaklı mı?", "Böcekler"],
    ["Balığın Tek Turlu Kalbi", "Balık: solungaç ve tek dolaşım", "Kalp → solungaç → vücut → kalp"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS cell division stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Okul Kedisinin Kromozom Yoklaması", "Anafazda ayrılan yapı artık kromozomdur", "8"],
    ["Tomurcuğun Tek Kişilik Bileti", "İkiye bölünme her canlıda mitoz değildir", "Tomurcuklanma"],
    ["Kromozom Dansında İlk Ayrılış", "Anafaz I: homolog gider, kardeş kalır", "6 iki kromatitli kromozom"],
    ["Zigot Gişesinin Takım Defteri", "n bir hücre sayısı değildir", "18 ve 18"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS inheritance stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Lokusun Kütüphane Numarası", "Lokus yer, alel sürümdür", "Heterozigot"],
    ["Bezelyenin Dört Kutulu Daveti", "Punnett karesini ebeveynlerden kur", "%25"],
    ["Çiçeğin Üç Renkli Kuralı", "Eksik baskınlıkta ara fenotip", "%50"],
    ["Kan Labının Üç Anahtarı", "AB0 bir lokus, üç yaygın alel", "%25"],
    ["X ve Y Postasının Ayrı Rotaları", "Yumurta ile sperm kromozomları", "Sperm"],
    ["Soy Ağacının Boş İşaretleri", "Otozomal çekinikte dolu aa", "Aa ve Aa"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    if (title === "Çiçeğin Üç Renkli Kuralı") {
      await expect(page.getByText("Ek pratik. TTKB 2026 YKS listesinin 10.2.1.1 maddesi eksik baskınlığı kapsam dışında bırakır.", { exact: true })).toBeVisible();
    }
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Soy Ağacının Boş İşaretleri") {
      const tree = page.locator('[data-section-figure="İkinci Aile Kaydı"]').getByRole("img");
      await expect(tree).toHaveAccessibleName(/boş kare ve boş daire ebeveynler/);
      await expect(tree).toHaveAccessibleName(/dolu kare çocuğa/);
      await expect(tree).not.toHaveAccessibleName(/taşıyıcı|Aa/);
      for (const label of ["Anne", "Baba", "Çocuk"]) {
        await expect(tree.getByText(label, { exact: true })).toBeVisible();
      }
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS ecosystem stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Göl Sayacının Dört Çerçevesi", "Önce araştırılan birimi seç", "Ekosistem"],
    ["Enerji Merdiveninin Eksik Jetonları", "Yüzde on bir modeldir; verilen verimi kullan", "30"],
    ["Besin Ağının Ters Levhası", "Ağ, kesişen zincirleri bir arada gösterir", "Yosun → su piresi → balık"],
    ["Su Döngüsünün Bulut Makbuzu", "Su döngüsünde fiziksel hâl ve güzergâhı ayır", "Buharlaşma → yoğuşma"],
    ["Yeşil Jöle Gölünün Oksijen Alarmı", "Ötrofikasyonu tek sıçramayla değil basamak basamak açıkla", "Çözünmüş oksijenin belirgin düşmesi"],
    ["Göl Bütçesinin Sızıntı Defteri", "Kaynak bütçesini giriş ve çıkışla kur", "10 birim azalır"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Besin Ağının Ters Levhası") {
      const web = page.locator('[data-section-figure="İkinci Göl Haritası"]').getByRole("img");
      await expect(web).toHaveAccessibleName(/yosundan su piresine.*su piresinden balığa.*yosundan salyangoza/);
      for (const label of ["Yosun", "Su piresi", "Balık", "Salyangoz"]) {
        await expect(web.getByText(label, { exact: true })).toBeVisible();
      }
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Turkish word and sound stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Şahap Gümrüğünde Sesin Yeri", "Yumuşama kökte, benzeşme ek başında aranır", "Ekin başında ünsüz benzeşmesi"],
    ["Ek Fabrikasının İki Mührü", "Kök, gövde ve ek: sözcüğün kuruluş hikâyesi", "Yapım ve çekim"],
    ["Tamlamanın İskele Zinciri", "Belirtisiz tamlama ve sıfat tamlaması", "Defterin kapağı"],
    ["Kırmızı Fenerin Adresi", "Sıfatı bulmak için önce adı bul", "Sessiz"],
    ["‘O’ Davasının Kayıp Adı", "İşaret zamirleri: gösterme ve açık adı düşürme", "Bunu"],
    ["Zarfın Bağlandığı Kapı", "İlk iş: sözcüğün bağlandığı yeri bul", "Çocuk hızlı koştu."],
    ["İle Ajanı İki Görevde", "İle: eş görevli iki ad mı, araç veya birliktelik mi?", "Araç bildirir"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("7 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Turkish verb and sentence stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Kip Saatinin Beş Kolu", "Haber kipleri: beş temel biçim", "Gelecek zaman"],
    ["Çatıdaki Görünmeyen Boyacı", "Edilgen: etkilenen öğe özne konumuna gelir", "İşten etkilenen özne"],
    ["Ek Fiilin İki Turnikesi", "Önce yargıyı ve tabanı bul", "İsim soylu tabanı yüklem yapmak"],
    ["Fiilimsi Atölyesinin Üç Kalıbı", "Fiilden doğan üç görev", "Zarf-fiil"],
    ["Cümle Vincinin Tam Yükü", "Merkez önce: tam yüklemi bul", "Kalın kitabı"],
    ["Cümlenin Dört Yönlü Bileti", "Dört soru, tek etiket değil", "İsim cümlesi ve devrik"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Turkish spelling and meaning stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["De ve Da İsyancılarının Kapı Kontrolü", "Da/de: yer eki mi, ekleme bağlacı mı?", "Evde kediler de bekledi."],
    ["Soru İşaretinin Tek Mektubu", "Doğrudan soru, dolaylı soru ve mı’nın diğer işi", "Nokta"],
    ["Cümle Doktorunun Çift Ölçüsü", "Gereksiz bilgi ile bilinçli vurguyu ayır", "Kadar"],
    ["Ağır Sözün Terazi Kaydı", "Nitel ve nicel: ölçülen ne?", "Eleştirisinde ağır sözler kullandı."],
    ["Atasözü ve Deyimin İskele Kaydı", "Tam cümle olmak atasözü ölçütü değildir", "Damlaya damlaya göl olur."],
    ["Amaç İşaretinin Basılmayan Mührü", "Amaç niyettir, başarı haberi değildir", "Kursa kaydolma amacı sınavı kazanmaktı."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Turkish paragraph core stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Paragraf Gemisine İlk Binilen Yer", "Gönderme sözü öncülünü arar", "Bu yüzden toplantı erkene alındı."],
    ["Konu Defterinin Daralan Çerçevesi", "Geniş alan ve özel yön", "Mahalle kütüphanesinin hafta sonu hizmeti"],
    ["Ana Düşüncenin Kayıp Kargosu", "Savını hem kapsam hem kanıtla denetle", "Basit düzenlemeler, kitaba erişimi kolaylaştırabilir."],
    ["İki Paragraflı İskele Bölmesi", "İki bloğa ayrı birer soru sor", "III. cümle"],
    ["Kaçak Cümlenin İki Komşusu", "Adayı çıkarıp bağı yeniden kur", "III. cümle"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Turkish paragraph construction stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Gemi Günlüğünün Karışan Sayfaları", "Zorunlu çiftlerden küçük bloklar kur", "II, III, I"],
    ["Metin Köprüsünün Eksik Tahtası", "İki bağı aynı anda sınayan üçlü kur", "Sonra ölçtükleri konumları bir haritada işaretlediler."],
    ["Boşluğun İki Anahtarı", "Ortadaki boşluk iki yana aynı anda bağlanır", "Bardağı masada bir süre bekletti."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Turkish reading and media stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Anlatım Kürsüsünün İki Feneri", "Ne anlatılıyor, nasıl anlatılıyor?", "Öyküleme"],
    ["Cevabın Kilitli Çekmecesi", "Cevabı olmayan soru için kanıt çizelgesi", "Tabelalar hangi malzemeden yapıldı?"],
    ["Röportaj Mikrofonunun İkinci Sorusu", "Takip sorusu önceki söze dayanır", "Sesin hangi mesafede kaybolduğunu nasıl belirlediniz?"],
    ["Tek Metnin İki İşaretçisi", "Önce soru hedefini adlandır", "Gece güvenliğini artırmak ve reflektör dağıtmak"],
    ["İnfografiğin Kayıp Ölçeği", "Eksen başlangıcı ve görsel uzunluk", "12"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "İnfografiğin Kayıp Ölçeği") {
      await page.setViewportSize({ width: 320, height: 780 });
      const figure = page.locator('[data-section-figure="İkinci Katılım Grafiği"]');
      await expect(figure.getByRole("img", {
        name: /Katılımcı sayısı grafiği\. Salı: 24, Çarşamba: 36, Perşembe: 30\./,
      })).toBeVisible();
      const barLabels = figure.locator("svg text.sf-strong");
      await expect(barLabels).toHaveCount(3);
      await Promise.all([/^24$/, /^36$/, /^30$/].map((value) =>
        expect(barLabels.filter({ hasText: value })).toBeVisible(),
      ));
      await expect(figure.getByText("Salı 24 kişi · Çarşamba 36 kişi · Perşembe 30 kişi")).toBeVisible();
      const dayLabels = await figure.locator("svg text").filter({
        hasText: /^(Salı|Çarşamba|Perşembe)$/,
      }).evaluateAll((labels) => labels.map((label) => {
        const { left, right } = label.getBoundingClientRect();
        return { left, right };
      }).sort((a, b) => a.left - b.left));
      expect(dayLabels).toHaveLength(3);
      expect(dayLabels[0].right).toBeLessThan(dayLabels[1].left);
      expect(dayLabels[1].right).toBeLessThan(dayLabels[2].left);
      await expect(figure.locator("svg text").filter({ hasText: /^12$/ })).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Early history archive stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Takvim Gözcüsünün Dördüncü Kapısı", "Yarı ve çeyrek için kronolojik konumu kullan", "Birinci çeyrek"],
    ["Kazı Çadırının Üç Ayrı İzi", "Tarım, evcilleştirme ve yerleşiklik aynı kavram değildir", "Aynı yerin uzun süre kullanıldığını"],
    ["Roma’nın İki Ayrı Damgası", "Roma’nın bölünmesi ile siyasi sonu ayır", "Batı Roma İmparatorluğu’nun geleneksel sonu"],
    ["Ötüken Arşivinin Taş Mektubu", "Devletleri tarih ve belgeyle ayır", "II. Göktürk Devleti"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Islamic and early Ottoman archive stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Hicret Defterinin İki Şehri", "Savaş kadar diplomasiye de bak", "Hicret"],
    ["Talas Ekspresinin Çoklu Bileti", "Bir tarih değil, uzun bir süreç", "Farklı topluluklarda farklı zaman ve etkenlerle gelişti."],
    ["Selçuklu Çizelgesinin Üç Durağı", "Üç baskı hattını karıştırma", "Kösedağ"],
    ["Söğüt Arşivinin İki Kayıtçısı", "Anadolu’da birliği yalnız savaşla arama", "Evlilik bağıyla siyasi edinim"],
    ["Ocak ve Tımarın Ayrı Defterleri", "Kapıkulu ile tımarlı sipahiyi üç eksende ayır", "Tımar düzeni"],
    ["İlmiyenin Üç İmza Köşesi", "İlmiye: ders, hüküm ve görüşü ayır", "Kadı"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Ottoman institutions and diplomacy stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["İstanbul Defterinin İki Sonucu", "Olay listesinden gerekçeli yoruma geç", "Doğu Roma İmparatorluğu’nun siyasi varlığının sona ermesi"],
    ["Divan Evrakının Yanlış Masası", "Merkez teşkilatını bir iş akışı olarak kur", "Defterdar"],
    ["Vakıf Değirmeninin Gelir Oku", "Vakıf: maldan gelire, gelirden hizmete", "Değirmen gelirinin bir toplumsal hizmete bağlanması"],
    ["Antlaşma Masasının Kaymayan Tarihleri", "1595–1774: tek yönlü bir gerileme çizgisi değil", "Karlofça ve Pasarofça"],
    ["Matbaanın Denetimli Haberi", "Lâle Devri: seçici bilgi aktarımı ve kültür", "Dönemde kitap basımı ve bilgi aktarımında bir girişim vardır."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Reform and national congress stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Anayasa Dosyasının Kayıp Yılı", "1876 Kanun-ı Esasi: anayasa ve meclis", "1839, 1856, 1876"],
    ["Denge Masasının Dönen Desteği", "Denge: tehdidi, desteği ve bedeli birlikte oku", "Denge siyaseti kapsamında ortaklıkların koşullara göre değişebildiğini"],
    ["Borç Defterinin İkinci Sayfası", "1854 borçlanma: gelir değil yükümlülük", "Kısa vadeli kaynak sağlarken geri ödeme yükümlülüğü doğurdu."],
    ["İki Balkan Belgesinin Kilidi", "1912–1913 Balkan savaşları: iki farklı çatışma", "Önceki Balkan müttefikleri arasında paylaşım anlaşmazlığı çıkması"],
    ["Kongre Pusulasının İki Odağı", "Erzurum ve Sivas: toplanış ile karar kapsamı", "Bölgesel toplanış, millî nitelikte kararlar"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Republic and global history stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["İnkılap Atölyesinin Eğitim Panosu", "Kronolojiyi bir karşılaştırma aracı yap", "Eğitim"],
    ["Boğaz Defterinin Montrö Mührü", "Montrö: güvenlik ile geçişi birlikte oku", "Montrö Boğazlar Sözleşmesi"],
    ["Kriz Sayacının İki Göstergesi", "1929 bunalımı: görünür tetikleyici ve yapı", "Üretim düşüşü ve işsizlik artışı"],
    ["Barış Arşivinin İkinci Kapısı", "Birleşmiş Milletler:1941’den 1945’e", "Uluslararası barış ve güvenliğin korunmasına katkı sağlamak"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Geography orientation stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Üç Cetvelli Akarsu Müfettişi", "Aynı akarsuyu üç farklı soruyla incele", "Yerleşme dağılışı ile taşkın riski arasındaki ilişki"],
    ["Pusulanın Karışan Müze Etiketi", "Tarih şeridini kanıtla oku", "Dünya çevresinin gölge ve mesafe yardımıyla tahmin edilmesi"],
    ["Eğik Masanın Gölgesi", "Öğle yüksekliğini ve gölgeyi hesapla", "40°"],
    ["Bir Derecelik Çift Bilet", "Bir derecenin iki farklı mesafesi", "A yaklaşık 111 km, B yaklaşık 55,5 km’dir."],
    ["Meridyen Vapurunun Kaçırdığı Gece", "Dakikayı taşı; günü kaybetme", "Önceki gün 23.36"],
    ["Harita Fotokopisinin Küçük Dağları", "Boyut değişirse hangi ölçek geçerli?", "4,8 km"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Eğik Masanın Gölgesi") {
      const given = page.locator('[data-section-figure="Gölge Nöbetinin İkinci Ölçümü"]');
      await expect(given.getByRole("img", { name: /enlemi \+40°, Güneş deklinasyonu −10°/ })).toBeVisible();
      await expect(given.locator("svg text").filter({ hasText: /^\?$/ })).toBeVisible();
      await expect(given.locator("svg text").filter({ hasText: /^40°$/ })).toHaveCount(0);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Weather and measured climate stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Gökyüzü Asansörünün Kırık Termometresi", "Ekzosfer ve şema sınırları", "Yükselti arttıkça genel olarak artar."],
    ["Eğik Fenerin Yayılan Işığı", "Işının açısı ve yayılma alanı", "A’da 2 kat"],
    ["Barometre Lordu’nun Kısa Koridoru", "Basınç farkını uzaklıkla birlikte oku", "X daha güçlüdür çünkü 0,12 > 0,10 hPa/km."],
    ["Bulut Çaycısının Doygunluk Fişi", "Soğuma ve yoğuşmayı miktarla izle", "%75"],
    ["İklim Jürisinin İki Ekseni", "Klimografın iki eksenini ayrı oku", "258,9 mm"],
    ["Dağın Yağmur Şemsiyesi", "Dağların uzanışı ve yağış gölgesi", "A yamacında yükselme ve soğuma yağışı destekler."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "İklim Jürisinin İki Ekseni") {
      await page.setViewportSize({ width: 320, height: 780 });
      const chart = page.locator('[data-section-figure="Jürinin İkinci Aylık Kaydı"]');
      await expect(chart.getByRole("img", { name: /Ağustos 29,0 °C ve 2,3 mm/ })).toBeVisible();
      await expect(chart.getByText("Aralık, 11,4 °C ve 261,2 mm", { exact: true })).toBeVisible();
      await expect(chart.locator("svg text").filter({ hasText: /^2,3$/ })).toBeVisible();
      await expect(chart.locator("svg text").filter({ hasText: /^261,2$/ })).toBeVisible();
      const rainfallTitle = chart.locator("svg text").filter({ hasText: /^Yağış \(mm\)$/ });
      const decemberLabel = chart.locator("svg text").filter({ hasText: /^261,2$/ });
      const titleBottom = await rainfallTitle.evaluate((label) => label.getBoundingClientRect().bottom);
      const valueTop = await decemberLabel.evaluate((label) => label.getBoundingClientRect().top);
      expect(titleBottom).toBeLessThan(valueTop);
      await expect(chart.getByText("258,9 mm", { exact: true })).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Tectonics and rock evidence stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Okyanus Sırtının Çift Damgası", "Uzaklaşan sınır ve tabanın göreli yaşı", "X ve Y benzer yaşta, Z daha yaşlı."],
    ["Sarsıntı Postasının Dik İzi", "Depremde odak ile dış merkezi yerleştir", "K odak, L dış merkezdir."],
    ["Kaya Fırınının Erimeyen Fişi", "Başkalaşma erime değildir", "Katı halde başkalaşma"],
    ["Fayın Yan Kayan Kaldırımları", "Kuzey ve doğuda yanal hareket", "Baskın hareket yatay doğrultu atımıdır."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Sarsıntı Postasının Dik İzi") {
      const section = page.locator('[data-section-figure="İkinci Kesitin İşaretleri"]');
      await expect(section.getByRole("img", { name: /L yüzeyde K’nın tam üstünde/ })).toBeVisible();
      await expect(section.locator("svg text").filter({ hasText: /^(K|L|M)$/ })).toHaveCount(3);
    }
    if (title === "Fayın Yan Kayan Kaldırımları") {
      const road = page.locator('[data-section-figure="İkinci Yol Kaydı"]');
      await expect(road.getByRole("img", { name: /kuzeyindeki ok doğuya, güneyindeki ok batıya/ })).toBeVisible();
      await expect(road.locator("svg text").filter({ hasText: /^Fay$/ })).toBeVisible();
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Coastal, cave and landform stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Menderes Fırınının İki Kıyısı", "Menderesin iki kıyısı iki işi yapar", "Dış kıyıda aşınma, iç kıyıda birikme baskın."],
    ["Mağara Avizesinin Taban İkizi", "Sarkıt tavandan, dikit tabandan", "Sarkıt ve dikit"],
    ["Moren Kuryesinin Kayıp Taşıyıcısı", "Moren ile sanderin taşıyıcısı farklı", "Moren"],
    ["Kıyı Bağının İki Ucu", "Biriken tortunun bağlandığı yer", "Tombolo"],
    ["Peri Bacasının Dayanıklı Şapkası", "Kapadokya’da kayaç ile şekli ayır", "A’daki tüf kısmen korunur, B daha hızlı aşınabilir."],
    ["Platonun Kesik Kenarlı Tabağı", "Plato yalnız yüksek düz tabla değildir", "Plato"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Mağara Avizesinin Taban İkizi") {
      const cave = page.locator('[data-section-figure="İkinci Damlama Kaydı"]');
      await expect(cave.getByRole("img", { name: /X mağara tavanından aşağı uzanıyor/ })).toBeVisible();
      await expect(cave.locator("svg text").filter({ hasText: /^(X|Y)$/ })).toHaveCount(2);
    }
    if (title === "Kıyı Bağının İki Ucu") {
      const coast = page.locator('[data-section-figure="İkinci Kum Şeridi"]');
      await expect(coast.getByRole("img", { name: /dar tortu şeridinin iki ucu da karaya ulaşır/ })).toBeVisible();
      await expect(coast.locator("svg text").filter({ hasText: /^(Ana kara|Ada|Tortu)$/ })).toHaveCount(3);
      await expect(coast.getByText("Tombolo", { exact: true })).toHaveCount(0);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Water, soil and natural vegetation stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Göllerin Ortak Su Defteri", "Çıkış ile buharlaşmayı bütçede izle", "5 birim azalır."],
    ["Nehir Pasaportunun Açık Kapısı", "Sınır aşmak ile açık havza aynı karar değildir", "Kapalı havza ve sınır aşan akarsu"],
    ["Toprak Dolabının Katmanları", "Profili yukarıdan aşağı oku", "Üstte organik katkı, altta malzeme birikimi görülüyor."],
    ["Yolcunun İki Tortu Çantası", "Akarsuyun tabanı ve yamacın eteği ayrı taşıyıcılardır", "Alüvyal ve kolüvyal"],
    ["Bitki Takviminin Kuru Boşluğu", "Yağışın miktarı kadar zamanı önemlidir", "A’da yaz su açığı daha belirgin olabilir."],
    ["Tohumcunun Sınır Çizgisi", "Kasnak meşesi ile sığlanın alan sınırını doğru kur", "Doğal yayılış verilen verilere göre X ile sınırlı."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Population and settlement stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Posta Kutularının İki Köyü", "Toplu ve dağınık doku", "Toplu ve dağınık"],
    ["Yayla Anahtarının İki Mevsimi", "Yayla ve başka mevsimlik kullanımlarda takvim", "Mevsimlik kullanılan yayla yerleşmesi"],
    ["Kalabalık Sayacının Yanlış Paydası", "Pay ile kişi sayısını ayrı hesapla", "L, çünkü 10.000 kişi 6.000 kişiden büyük."],
    ["Haritanın Kilometrekare Tartısı", "Yoğunluğun pay ve paydasını kur", "B, 300 kişi/km²"],
    ["Piramidin Ayna Kutuları", "İçe çökük ve düzgün üçgen tipleri", "%12"],
    ["Ortanca Sırasının Kayıp Bileti", "Yaş yapısı ve ortanca yaş", "Her iki grubun ortanca yaşı da 0,5 yıl arttı."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Piramidin Ayna Kutuları") {
      await page.setViewportSize({ width: 320, height: 780 });
      const pyramid = page.locator('[data-section-figure="İkinci Yaş Grafiği"]');
      await expect(pyramid.getByRole("img", { name: /65\+ yaşta 5 ve 7/ })).toBeVisible();
      await expect(pyramid.getByText("65+ yaş, erkek %5, kadın %7", { exact: true })).toBeVisible();
      await expect(pyramid.locator("svg text").filter({ hasText: /^5$/ })).toBeVisible();
      await expect(pyramid.locator("svg text").filter({ hasText: /^7$/ })).toBeVisible();
      await expect(pyramid.getByText("%12", { exact: true })).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Migration, economy and geography risk stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Göç Biletinin Net Hesabı", "Net göç toplam değişim değildir", "−40 kişi"],
    ["Peynir Zincirinin Yanlış Etiketi", "Kurum adı değil yapılan iş", "Birincil, ikincil, üçüncül"],
    ["Hastane Haritasının Yürüyen Sınırı", "İşlevsel bölgede merkez ve bağlantıyı izle", "İşlevsel sağlık hizmeti bölgesi sınırı"],
    ["Aktarma Minibüsünün Kısa Uzun Yolu", "Rota süresini bileşenlerine ayır", "B, 5 dakika daha hızlı."],
    ["Dere Raporunun Alıcı Noktası", "Kaynak, taşınma yolu ve alıcı", "Alıcı ortam"],
    ["Risk Kutusunun İki Tablosu", "Maruziyet ve kırılganlık farklıdır", "Kırılganlık"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    const activity = page.locator(`[data-section-figure="${figure}"]`);
    await expect(activity.locator("svg")).toBeVisible();
    if (title === "Göç Biletinin Net Hesabı") {
      await expect(activity.getByText(/nüfus artar/)).toBeVisible();
      const slider = activity.getByRole("slider", { name: /^Net göç/ });
      await slider.focus();
      await slider.press("ArrowLeft");
      await slider.press("ArrowLeft");
      await expect(activity.getByText(/Toplam = 20 .*-20.* = 0: nüfus değişmez/)).toBeVisible();
    }
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Philosophy reasoning and knowledge stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Soru Makinesinin İki Çekmecesi", "Felsefi soru ile olgu sorusunu ayır", "Karara uymayı hangi koşullarda adil sayabiliriz?"],
    ["Mantık Köprüsünün Yanlış Tuğlası", "Geçerlilik ile doğruluğu ayır", "Biçim geçerli, ilk öncül yanlıştır."],
    ["Gizli Öncülün Kayıp Pulu", "Örtük öncülü görünür kıl", "Adaleti değerlendirmek için daha çok etkilenenlerin gerekçeleri de önemlidir."],
    ["Varlık Dolabının Temel Rafı", "Nitelik sorusu: temel olan nedir?", "Materyalist açıklama"],
    ["Bilgi Dedektifinin Üç Damgası", "Dört temel soruyu aynı örnekte ayır", "Doğru çıkan tahminin gerekçesi ayrıca aranır."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Philosophy fields and judgement stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Siyah Kuğunun Karşı Raporu", "Yanlışlanabilirlik ve riskli sınama", "Parkta turuncu ayaklı olmayan bir ördeğin güvenilir biçimde görülmesi"],
    ["İki Çemberin Taşan Kenarı", "Panteizm ve panenteizmde ilişkiyi çiz", "Panenteizm"],
    ["Gerekçe Mutfağının İki Menüsü", "Betimleyici yargı ile normatif yargı", "Sıra kuralı bütün öğrencilere eşit uygulanmalıdır."],
    ["Kural Kapısının Üç Mührü", "Meşruiyet, yasallık ve kabulü farklı oku", "Normatif meşruiyeti"],
    ["Resmin İki Ayrı Gözü", "Öznel ve nesnel güzellik ölçütleri", "Eserin biçimsel özelliğini"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Early and early modern philosophy stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Arkhe Torbasının İlk Maddesi", "Arkhe: çokluğun ortak ilkesi", "Değişimi birden çok temel unsurla açıklar."],
    ["Tümelin Sandalyeler Listesi", "Tümel nedir?", "Tümellerin varlık statüsünü"],
    ["Çeviri Masasının Açılan Penceresi", "Çeviri metne erişimi değiştirir", "Metin erişimi karşılaştırmalı incelemeyi destekliyor."],
    ["Sözleşme Salonunun Haritasız Ülkesi", "Hobbes: doğal durum bir düşünsel model", "Siyasal otorite için gerekçe kuran bir düşünce deneyi oluyor."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Enlightenment and contemporary philosophy stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Akıl Fenerinin Kendi Prizi", "Özerklik ve keyfîlik", "Görüşün dayanaklarını inceleyip kabul veya itiraz gerekçesini açıklamak"],
    ["Üç Anahtarın Ayrı Kapısı", "Montesquieu: üç işlev", "Yasama, yürütme, yargı"],
    ["Boş Kartın İlk Kararı", "Çağdaş felsefe tek bir görüş değildir", "Varoluşçu seçim ve sorumluluk anlayışı"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Religious culture knowledge and belief stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Üç Damgalı Haber", "Üç kaynak birlikte iş görebilir", "Güvenilir haber"],
    ["İki Çekmeceli İbadet Defteri", "İslam’ın beş şartı", "Meleklere iman"],
    ["Yankısız Mikrofon", "Alîm, Basîr ve Semî: fiilleri ayrı tanı", "Semî"],
    ["Kararsız Pusulanın İki Sorusu", "Agnostisizm: bilmenin sınırı", "Bu konuda kesin bilgiye erişilemeyeceği"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Worship and religious concepts stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Niyet Kutusu ve Alkış Sayacı", "Niyet, ihlas ve riya", "İhlas"],
    ["Takva Etiketinin Kayıp Eylemi", "Takva: sorumluluk ve sakınma", "Takva"],
    ["Toplanma Salonunun Yanlış Adı", "Haşir ve mahşer", "Haşir"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Religious culture values and reasoning stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["İki Cetvelli Adalet Masası", "Adalet ve eşitlik arasındaki bağ", "Bilgiyi büyük yazılı bir kopyayla da yayımlamak"],
    ["Gelenek Sandığının Üçüncü Anahtarı", "Gelenekleri ölçütle değerlendir", "Uygulamanın eşit katılım hakkını nasıl etkilediğini incelemek"],
    ["Nakkaşın Cebinden Çıkan Sayfa", "Sanat alanlarını amaç ve malzemeyle ayır", "Minyatür"],
    ["Kıyas Köprüsünün Benzeyen Korkuluğu", "Kıyas ve etkili ortak neden", "Hükümle ilgili ortak nedenin ayrıca aranması gerektiğini"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Religious consultation and institutions stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Üç Sandalyeli Danışma Odası", "Âl-i İmrân 159: istişare adımları", "İstişare"],
    ["Fiil Damgasının Dört Gözü", "Temsil: ilkeyi yaşayarak gösterme", "Tebyin"],
    ["Müdavim Defterinin Kurum Tabelası", "Mektep ve medrese", "Medrese"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    if (title === "Üç Sandalyeli Danışma Odası") {
      const diagram = page.locator(`[data-section-figure="${figure}"]`);
      await expect(diagram.getByRole("img", { name: /yumuşak davranma.*danışma/i })).toBeVisible();
      const next = diagram.getByRole("button", { name: "İleri", exact: true });
      await next.click();
      await expect(diagram.getByText(/başkalarının görüş ve gerekçelerini değerlendirme/)).toBeVisible();
      await next.click();
      await expect(diagram.getByText(/karar vermek, sorumluluk almayı/i)).toBeVisible();
    }
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Religious culture and interpretation stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Ters Duran Endülüs Kartı", "Endülüs: İber Yarımadası", "Endülüs"],
    ["İki Eksenli Yorum Çekmecesi", "Birden çok etiket çelişki olmak zorunda değil", "Amelî-fıkhi yorum"],
    ["Tezgâh ve Dayanışma Defteri", "Ahilik: meslek ve dayanışma", "Ahilik"],
    ["Dönen Dosyanın İki Etiketi", "Semahın bağlamı", "Semah"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Comparative religious cultures stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Kitaplığın Dört İnce Çekmecesi", "Kitab-ı Mukaddesin kapsamı", "Yeni Ahit dört İncilin yanında başka metinler de içerir."],
    ["Dört Gelenekli Harita Dolabı", "Dört geleneğin çerçevesi", "Budizm"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("2 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT algebra and function stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Çift Kapı Sensörü", "Parçalı fonksiyonda açık ve dolu ucu ayır", "2"],
    ["Dokunmadan Dönen Kök Radarı", "Diskriminant kök sayısını belirler", "Hiç"],
    ["Sanal Bileşen Kargo Ayırıcı", "Toplama ve çıkarma bileşen bileşendir", "5 − 5i"],
    ["İşaret Rayında Çift Teker", "Tek ve çift katlı kök davranışları farklıdır", "x < −1"],
    ["Parabol Köprüsünde Ortak Nokta", "Bir doğruyla ortak çözüm farklı bir Δ kullanır", "Bir noktada"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Çift Kapı Sensörü") {
      await page.setViewportSize({ width: 320, height: 780 });
      const graph = page.locator('[data-section-figure="Sensörün İkinci Grafiği"]');
      await expect(graph.getByRole("img")).toHaveAccessibleName(/x = 1.*açık nokta y = 4.*dolu nokta y = 2/);
      await expect(graph.locator("svg circle")).toHaveCount(2);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT trigonometry stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Birim Çemberde Yanlış İşaret", "Birim çember koordinatları sinüs ve kosinüstür", "Pozitif, negatif"],
    ["İki Dönüşü Toplayan Kapı", "Dönme, iki koordinatı birlikte değiştirir", "(√6 − √2)/4"],
    ["Ayna Bileti ve İki Tur", "Sinüste iki simetrik aileyi kur", "210°, 330°, 570°, 690°"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT logarithm and sequence stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Logaritma Aynasında Yanlış Adres", "Grafik tersliğin koordinat değişimidir", "(1/25, −2)"],
    ["Ayna Sırasında Kayıp Paket", "Aritmetik toplamı eşleştirerek türet", "140"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("2 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT limit derivative and tangent stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Delikli Köprüde Limit Tutanağı", "Ortak çarpanı silerken deliği koru", "f(4) tanımsız, limit 8"],
    ["Zincirli Hız Matkabının İki Kolu", "Türev küçük aralıktaki değişimi ölçer", "12"],
    ["Teğet Ustasının İkinci Çivisi", "Yerel doğrusal tahmin ile kesin değeri karşılaştır", "y = −2x"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT integral and area stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["İntegral Ailesinin Asma Kilidi", "Tek bir eğri yerine bir aile bulunur", "x³ + 2"],
    ["Geri Giden Vagonun Birikim Fişi", "Hızdan yer değiştirme ile yolu ayır", "1,5 m ve 2,5 m"],
    ["Dikdörtgen İşçisinin Sol Ucu", "Sol, sağ ve orta örnek farklı seçimlerdir", "24"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Geri Giden Vagonun Birikim Fişi") {
      const graph = page.locator('[data-section-figure="İkinci Vagon Fişi"]');
      await expect(graph.getByRole("img")).toHaveAccessibleName(/\(0; −1\).*\(1; 0\).*\(3; 2\)/);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT geometry with figures stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Eğim Terazisinin Ters Oranı", "Eğim, yönlü iki değişimin oranıdır", "1/2"],
    ["Dönüp Taşınan Kargo Pulu", "Öteleme ve dönmede sıra genellikle önemlidir", "(1; 1)"],
    ["Ayna Çizgisinin Değişen Yerleri", "y=x ve y=−x aynalarını koordinatla denetle", "(3; −2)"],
    ["Çemberde Tek Temas Fişi", "Doğru ile çemberi önce merkez uzaklığıyla karşılaştır", "(5; −1)"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    const descriptions = {
      "Eğim Terazisinin Ters Oranı": ["İkinci Koordinat Rayı", /A\(−2; 1\).*B\(2; 3\)/],
      "Dönüp Taşınan Kargo Pulu": ["İkinci Kargo Pulu", /P\(−1; 3\)/],
      "Ayna Çizgisinin Değişen Yerleri": ["İkinci Ayna Kaydı", /P\(−2; 3\).*y = x/],
      "Çemberde Tek Temas Fişi": ["İkinci Teğet Fişi", /M\(2; −1\).*yarıçapı 3/],
    } as const;
    const [label, description] = descriptions[title as keyof typeof descriptions];
    const graph = page.locator(`[data-section-figure="${label}"]`);
    await expect(graph.getByRole("img")).toHaveAccessibleName(description);
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT motion and force stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Vektör Postasının İki İzi", "Toplamı uçlarla ve sayılarla kur", "(−2; 2)"],
    ["Hareketli Peronun Sıfır Kamerası", "Gözlenen eksi gözlemci", "Batıya 4 m/s"],
    ["Nehir Biletinin İki Rotası", "Sürüklenme ve alınan yollar", "6 s ve doğuya 12 m"],
    ["Makara Bekçisinin Tek Denklemi", "Sabit ideal makara: gerilmeyi alt cisimden doğrula", "8 N"],
    ["Yön Defterinin Kare Mührü", "Zamansız bağıntı yön bilgisini kareler", "−6 m/s"],
    ["Hız Grafiğinin Geri Bileti", "Hız grafiğinin altında kalan alan işaretlidir", "−6 m"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    const diagrams = {
      "Vektör Postasının İki İzi": ["İkinci Teslimat Oku", /A oku.*3; −2.*B oku.*−5; 4/],
      "Makara Bekçisinin Tek Denklemi": ["İkinci İp Fişi", /4 kg blok.*1 kg blok/],
      "Hız Grafiğinin Geri Bileti": ["İkinci Hız Kaydı", /0; 3.*2; 0.*4; −3.*4–6 saniye/],
    } as const;
    const evidence = diagrams[title as keyof typeof diagrams];
    if (evidence) {
      const [label, description] = evidence;
      await expect(page.locator(`[data-section-figure="${label}"]`).getByRole("img")).toHaveAccessibleName(description);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT falling and two dimensional motion stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Rüzgâr Kutusunun Sabit İbresi", "Net kuvvet küçülürken sürat yine artabilir", "Net kuvvet sıfır, aşağı yönlü hız sabit."],
    ["Tepede Duran Saatin Hatası", "Yukarı atışın tepesinde ne sıfır?", "Hız sıfır, ivme aşağı yönlü."],
    ["İki Misketin Aynı Zili", "Yatay hız düşey süreyi değiştirmez mi?", "Süreler aynı, A'nın yatay uzaklığı iki kat."],
    ["Birbirini Tamamlayan Top İzleri", "45° ve tamamlayıcı açılar nerede geçerli?", "Yatay uzaklıklar eşit, 70° olanın uçuşu daha uzun."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT energy momentum and balance stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Yay Bankasının Dört Kat Fişi", "Doğal boydan yay enerjisi", "Dört katı"],
    ["Geri Seken Kutunun Eksi Fişi", "Geri sıçramada son eksi ilk", "−8 N·s"],
    ["Simetrik Askının Kalan Oku", "Simetrik askıda açı büyürken hangi açı?", "20 N"],
    ["Kapı Kolunun Boş Uzantısı", "Moment kolu çubuğun boyu değildir", "3 N·m"],
    ["Ağır Kutunun Kendi Merkezi", "İki kütlede uzaklıklar ters kütle oranında", "x = 6 m"],
    ["Makaranın Yarı Kuvvet Sayacı", "Tek hareketli makarada gerçek taşıyıcı kollar", "40 N ve 4 m"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT electrostatics stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Coulomb Cetvelinin Kare Çiziği", "Mikro öneki ve uzaklığın karesi", "Çekme sürer, büyüklük 1/9 olur."],
    ["Eksi Parçacığın Ters Oku", "Alan-kuvvet ivme zincirini negatif yükle tamamla", "Doğuya 2 µN"],
    ["Ayrılan Yüklerin Sıfır Tabelası", "İşaret ve uzaklık birlikte ne anlatır?", "−4 J ve +4 J"],
    ["Potansiyel Gişesinin Eksik Ödeme Belgesi", "Sıfır V ile sıfır E aynı durum değildir", "Potansiyel sıfır, alan sağa."],
    ["Levha Asansörünün Değişmeyen Gerilimi", "Gerilimle uzaklık alanı birlikte belirler", "Güçlenir, yönü korunur."],
    ["Sığaç Rafında Örtüşen Sayfalar", "Geometri sığayı nasıl belirler?", "B'nin"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT magnetism and alternating current stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Tel Çevresinin Ters Saati", "Düz tel çevresindeki alan sağ elle bulunur", "Saat yönünde"],
    ["Kavis Alan Topun Sürat Fişi", "Dik girişte çemberin yarıçapını kur", "Hız vektörünün yönü"],
    ["Bobinin İnatçı Yankısı", "Lenz yasası alanı değil değişimi karşılar", "Sayfanın içine"],
    ["Akım Grafiğinin Ortalama Tostu", "Etkin değer aynı ısıl etkiyi karşılaştırır", "Ortalama akım sıfır, ısıl etki pozitiftir."],
    ["Trafonun Değişmeyen Nöbeti", "Aynı akı değişimi, sarım başına aynı emk", "Sürekli indüksiyon emk'si oluşmaz."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT rotation gravitation and oscillation stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Dönme Saatinin İki Oku", "İvme içe bakar, büyüklüğü sabit olabilir", "Hız yukarı, ivme sola."],
    ["Boyalı Tekerin Yere Sıfır İzi", "Üst, alt ve yan noktaları karşılaştır", "Sıfır"],
    ["Buz Patencisinin Kol Fişi", "Kollar kapanınca hız neden artar", "Eylemsizlik momenti azalır, açısal hız artar."],
    ["İki Uydunun Uzaklık Pulu", "Ters kare ilişkisini oranla oku", "Kuvvet azalır, yön gezegene doğrudur."],
    ["Yörünge Bıçağının Eşit Dilimleri", "İkinci yasa eşit zamanda eşit alan söyler", "Taranan alanlar eşit, yakın bölgede sürat daha büyüktür."],
    ["Sarkacın Ortadaki En Hızlı Kartı", "Çembersel hareketin izdüşümü", "Sürat en büyük, ivme sıfır."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT diffraction interference and wave stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Kırınım Kapısının Geniş Omuzları", "Ana oran: dalga boyu bölü açıklık", "Dar yarıkta"],
    ["İki Tepenin Aynı Randevusu", "Dalga boyu yol farkını faza çevirir", "Sıfır"],
    ["Saçak Terzisinin Dar Çifti", "Saçak aralığını geometriyle üret", "Artar"],
    ["Hareketli Zilin Sıklaşan Halkası", "Hareket eden kaynağın izini çiz", "Daha düşük"],
    ["Spektrum Taksi Durağının Eşit Hızı", "Spektrumu ezber sırası yerine ilişkiyle kur", "Hızları eşit, morötesinin dalga boyu daha kısa."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT modern physics stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Altın Varağın Sekme Defteri", "Rutherford saçılmasını iki gözlemle yorumla", "Küçük yoğun pozitif çekirdek ve geniş boşluklu bölge"],
    ["Kırmızıya Kayan Çizginin Eski Kaydı", "Kırmızıya kayma bir oran ölçümüdür", "Kırmızıya kayma"],
    ["Yarılanan Sayacın Kalan Mührü", "Yarı ömür topluluk davranışıdır", "Yaklaşık yarısı kalabilir, hangilerinin kalacağı önceden kesin değildir."],
    ["Işık Saatinin Uzun Çizgisi", "Işık saati düşüncesi", "Dış gözlemci tik süresini daha uzun ölçer."],
    ["Isınan Tayfın Sol Tepesi", "Sıcaklık artınca tayf değişimi", "Daha kısa dalga boyuna kayar."],
    ["Foton Kapısının Eşik Sonrası", "Kmax-f grafiği", "1,5 eV"],
    ["Saçılan Fotonun Uzayan İzi", "Enerji bütçesi", "Daha uzun"],
    ["Yankı Postasının Gidiş Dönüşü", "Ultrason: sesin yankısı", "B daha uzaktadır, süre gidiş ve dönüşü içerir."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("8 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT atomic structure and period stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Orbital Pansiyonunun İlk Odası", "2p kutularında önce tek elektronları yerleştir", "2"],
    ["Kuantum Arşivinin Yanlış Katı", "l: katmanın içindeki alt kabuk", "n = 3, l = 2, mₗ = −2"],
    ["On Elektronlu Çekmecenin Yarıçapı", "Önce elektron sayısını eşitle", "O²⁻"],
    ["Enerji Merdiveninin Üçüncü Basamağı", "Büyük sıçramayı gerekçeyle oku", "2"],
    ["Sülfat Defterinin Dört Eksisi", "Yük toplamı denklemi", "+5"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT gas and phase diagram stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Kelvin Termometresinin Ters Makası", "Sıcaklıkta mutlak ölçek", "4/3"],
    ["Pistonun Sıkışan Basıncı", "Boyle: sabit n ve T", "0,6 atm"],
    ["Gaz Terazisinin Aynı Hacmi", "Yoğunluk: denklemden yeni bir okuma", "8"],
    ["Islak Gaz Fişinin Su Payı", "Islak gaz ile kuru hedef gaz", "730 mmHg"],
    ["Faz Haritasının Biten Yolu", "Kritik nokta eğrinin sonudur", "Ayrı bir sıvı-gaz denge sınırından geçilmez."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT solution and concentration stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Su Oklarının İyon Yönü", "İyon çevresinde su nasıl yönelir?", "Kısmi pozitif hidrojen uçları"],
    ["Mol Gişesinin Son Hacmi", "Bir litre çözeltinin payı", "0,40 mol/L"],
    ["İyon Rafına İki Anahtar", "Tuz M’si ile toplam iyon M’si", "0,60 M"],
    ["Molalite Terazisinin Kilogramı", "Aynı çözeltiyi iki farklı payda ile ölç", "0,40 mol/kg"],
    ["Doymuş Kabın Taban Fişi", "Doymamış ve doymuş sıvıyı tanı", "7 g"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT chemical energy and reaction rate stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Entalpi Asansörünün Alt Katı", "Ekzotermik ve endotermik hangi tarafa göre?", "+40 kJ, sistem çevreden ısı alır."],
    ["Hess Haritasının Ters Otobüsü", "Hess: farklı yol, aynı başlangıç ve son", "+50 kJ"],
    ["Hız Tablosunun Kapalı Sütunu", "Deney tablosundan üsleri bul", "2 ve 0"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Hız Tablosunun Kapalı Sütunu") {
      await page.setViewportSize({ width: 320, height: 780 });
      const name = "Başlangıç derişimleri ve hız";
      const region = page.getByRole("region", { name, exact: true });
      const table = region.getByRole("table", { name, exact: true });
      await expect(table.getByRole("columnheader", { name: "Hız (mol/(L·s))" })).toBeVisible();
      const row = table.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "D3" }) });
      await expect(row.getByRole("cell")).toHaveText(["0,20", "0,20", "0,08"]);
      await expect(table.getByText("2 ve 0", { exact: true })).toHaveCount(0);
      await region.focus();
      await expect(region).toBeFocused();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT chemical equilibrium stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Denge Turnikesinin İki Sayacı", "Derişim grafiğinde önce etki anını bul", "İleri ve geri hızlar eşittir."],
    ["Denge Sabitinin Kareli Kartı", "Tabloyu K bağıntısına yerleştir", "1,8"],
    ["Denge Büfesinin Eklenen Girdisi", "Tek tür eklendiğinde ilk değişim", "Ürün yönüne ilerler, K değişmez."],
    ["Denge Kutusunun Yeni Sabiti", "İki hız artarken oran azalabilir", "K büyür, denge ürün yönüne kayar."],
    ["Pistonun Az Mollü Odası", "Sıkıştırmada sayıların izini sür", "Ürün yönü"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT aqueous equilibrium stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["pH Cetvelinin Tamamlayıcı Parçası", "pH ile pOH aynı dengeyi paylaşır", "pH 9, bazik"],
    ["Tamponun Tepki Çekmecesi", "Tampon çiftinin asit ve baz ilavesine yanıtı", "HA proton verir, A⁻ ve su oluşur."],
    ["Asetat Rafına Gelen Proton", "Asetat sudan proton alır", "OH⁻"],
    ["Nötralleşme Gişesinin Artan Fişi", "Sınırlayıcı eşdeğer ve artan tür", "0,001 mol H₃O⁺"],
    ["Titrasyon Fişinin Dik Geçişi", "Eğrinin eksenlerini oku", "0,10 M"],
    ["Çözünürlük Çarpımının Çift İyonu", "Farklı formüllerde bağıntı değişir", "4s³"],
    ["Sıcak Kristalin İkinci Fişi", "Isı alan çözünmeyi dengeyle yorumla", "Çözünen tuz miktarı artabilir."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Titrasyon Fişinin Dik Geçişi") {
      await page.setViewportSize({ width: 320, height: 780 });
      const name = "Eklenen baz hacmi ve pH";
      const table = page.getByRole("table", { name, exact: true });
      await expect(table.getByRole("columnheader", { name: "NaOH hacmi" })).toBeVisible();
      await expect(table.getByRole("rowheader")).toHaveText(["0 mL", "5 mL", "10 mL", "15 mL"]);
      await expect(table.getByRole("cell")).toHaveText(["1,00", "1,40", "7,00", "12,46"]);
      await expect(table.getByText("0,10 M", { exact: true })).toHaveCount(0);
      const region = page.getByRole("region", { name, exact: true });
      await region.focus();
      await expect(region).toBeFocused();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("7 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT electrochemistry stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Oksit Fırınının Kayıp Elektronları", "Moleküler denklemi aşamalı kur", "3"],
    ["Metal Kapıcısının Ters Listesi", "Verilen iki indirgenme değerini çıkar", "Mg, +1,61 V"],
    ["Pilin İki Ayrı Koridoru", "Galvanik pilde kutuplar ve dış devre", "NO₃⁻"],
    ["Bakır İkizlerinin Derişim Kavgası", "Aynı metalden de pil kurulabilir", "Sağdan sola"],
    ["Elektrolizde Yer Değiştiren İşaret", "Su modelinde iki gaz ve iki elektrot", "Negatif uca, katot olarak"],
    ["Faraday Turnikesinin İki Bileti", "Elektron molünden ürün molüne geç", "32 g"],
    ["İskelenin Fedakâr Yaması", "Aynı yüzeyde küçük anot ve katot alanları", "Mg. Elektron vererek öncelikle kendisi yükseltgenir."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("7 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT carbon foundation stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Karbonun Şehir Planları", "Grafitte bağlar ve tabakalar farklı roller taşır", "Elmas, güçlü üç boyutlu ağla sertlik"],
    ["Basit Formülün Küçük Fişi", "Molekül formülüne geçişin ortak katı", "C₃H₆O₃"],
    ["p Orbitalinin Yan Koltuğu", "sp²: üç düzlemsel yön ve bir p", "5 σ, 1 π"],
    ["Amonyak Fotoğrafına Girmeyen Çift", "Ortaklanmamış çiftler görünür şekle dahil edilmez", "Dört bölge, açısal"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT hydrocarbon stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Hidrojen Sayacının Dallı Yolu", "Genel formülü bir ağaçtan çıkar", "C₇H₁₆"],
    ["Karbon Halkasının Eksik Durağı", "Halka kapatırken ne değişir?", "C₆H₁₂. Bir açık zincirli alken de aynı formüle sahip olabilir."],
    ["Çift Bağ Kapıcısının İki Listesi", "Cis–trans için önce iki karbonu incele", "Yalnız I"],
    ["Asetilenin Yük Asansörü", "Brom katılmasının iki basamağı", "1,00 mol"],
    ["Benzenin İki Sahte Fotoğrafı", "Kekulé gösterimleri neyi anlatır?", "π elektronları halka boyunca delokalizedir."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT functional group stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Alkol Adresinin Yanlış Kapısı", "Birinci, ikinci ve üçüncü derece", "Üç komşu, üçüncül"],
    ["İkincil Alkolün Kimlik Muayenesi", "Sekonder alkolün yükseltgenmesi", "CH₃–CO–CH₂–CH₃, keton"],
    ["Eterin İki Kapılı Kulübesi", "Alıcı ile verici ayrımı", "Aynı molekül formüllü fonksiyonel grup izomerleridir."],
    ["Karbonil Bekçisinin Uç Kontrolü", "Karışım ve çökelek hesabı", "Propanal"],
    ["Karboksil Gişesinin Gaz Fişi", "Karbonat ve hidrojen karbonat", "0,30 mol"],
    ["Ester Arşivinin İki Kök Kartı", "Asit ve alkol parçalarını ayırmak", "Etanoik asit ve etanol"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("AYT energy sustainability and nanotechnology stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Güç İstasyonunun İki Sayacı", "Isıl değer ile verim farklıdır", "B, A’dan 10 kWh fazla yararlı enerji verir."],
    ["Bardak Hesabının Kayıp Paydası", "Karşılaştırmanın işlevsel birimi", "Tekrar kullanım 34, tek kullanım 40 birim"],
    ["Nanoküpün Yeni Komşuları", "Kesmeyle toplam yüzey artışı", "Yüzey üç katına çıkar, hacim aynı kalır."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT nervous system stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Nöronun Üç Duraklı Kargosu", "Dendrit, soma ve akson aynı parça değildir", "Akson ve miyelin"],
    ["Sinir-Hackörün İki Eşik Bileti", "Depolarizasyon, repolarizasyon ve hiperpolarizasyon", "B’de impuls sayısı artmış, genlik aynı kalmış."],
    ["Ön Beyindeki Yanlış Gişe", "Ön beyin bir tek kutu değildir", "Ara beyin"],
    ["Beyinciğin Sarsılan Kamerası", "Beyincik komutu kopyalamakla kalmaz, karşılaştırmaya katılır", "Beyincik ve omurilik soğanı"],
    ["Refleks Otobüsünün Kısa Durağı", "Tek sinapslı örnekte sayılanları açıkça tanımla", "Reseptör → duyu nöronu → omurilik → motor nöron → kas"],
    ["Sinir Ağının İki Haber Servisi", "Somatik yolun hedefi iskelet kasıdır; her yanıt istemli değildir", "Somatik ve otonom"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Sinir-Hackörün İki Eşik Bileti") {
      await page.setViewportSize({ width: 320, height: 780 });
      const name = "Bir saniyede akson ölçümleri";
      const region = page.getByRole("region", { name, exact: true });
      const table = region.getByRole("table", { name, exact: true });
      await expect(table.getByRole("columnheader", { name: "Bir impulsun genliği" })).toBeVisible();
      await expect(table.getByRole("rowheader")).toHaveText(["A", "B"]);
      await expect(table.getByRole("cell")).toHaveText(["1 birim", "100 mV", "6", "2 birim", "100 mV", "12"]);
      await expect(table.getByText(answer, { exact: true })).toHaveCount(0);
      await region.focus();
      await expect(region).toBeFocused();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT endocrine stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Hormon DJ’inin Yanlış Stüdyo Kaydı", "Arka hipofize giden yol: akson ve sinir ucu", "Hipotalamus, arka hipofiz"],
    ["Hipofizin Yan Sahne Mikrofonu", "Tropik hormon, doğrudan etki ve geri dönüş", "Böbreküstü bezinin kabuğunu"],
    ["Tiroit Hoparlörünün Geri Sesi", "Üç merkezli HPT ekseni", "Azalma eğilimi"],
    ["Paratiroidin Kalsiyum Terazisi", "Kanda azalma, PTH’de artış ve geri dönüş", "PTH salgısını artıran uyarı zayıflar."],
    ["Böbreküstünün Çatı Konseri", "Böbreğin üstünde ama böbrekle aynı organ değil", "Böbreküstü kabuğu, böbreküstü özü"],
    ["Glikoz Mikserinin Karşıt Sürgüleri", "Karşıt hormonlar ve negatif geri bildirim", "Glukagon"],
    ["Epifizin Gece Anonsu", "Işık bilgisi doğrudan gözden epifize atlamaz", "Melatonin"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("7 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT sense organs stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Derinin Dört Ayrı Haber Zili", "Dokunma reseptörlerini görevle eşleştir", "Mekanoreseptör ve termoreseptör"],
    ["Aromanın İki Biletli Seferi", "Aroma ile temel tat birleşince", "Koku bilgisi"],
    ["Mercek Projektörünün Erken Odağı", "Kırılma kusurunda odak ile retinayı karşılaştır", "Iraksak, kalın kenarlı"],
    ["Kulağın İki Ayrı Mikseri", "Yarım daire kanalları dönmedeki değişimi bildirir", "Salyangoz ve yarım daire kanalları"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT support and motion stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Kemik İskelesinin İki Malzeme Fişi", "Organik ve mineral bileşenler birlikte", "Sertliği korunabilir ama daha kırılgan olabilir."],
    ["Eklem Köprüsünün Karışan Uçları", "Ligament ve tendonun uçlarını takip et", "Tendon ve ligament"],
    ["Kas Rafına Sığan Kayan İpler", "Kayan filamentte ne değişir, ne sabit kalır?", "Z çizgileri yaklaşır, filament boyları korunur."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT digestion stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Lokmanın Ters Yürüyen Bandı", "Peristaltik dalgada arka daralır, ön açılır", "Arkası daralır, önü gevşer."],
    ["Midenin Çift Kilitli Enzim Kutusu", "Zimojenin aktifleşmesiyle proteinin parçalanması ayrı oklar", "Pepsinojenin pepsine dönüşmesi"],
    ["Villus Bankasının İki Kasası", "Yağ yolunda yeniden paketleme ve önemli istisna", "Kan kılcalı ve lenf kılcalı"],
    ["Sekretinin Asit Telegramı", "Sekretin: asit girdisinden bikarbonat desteğine", "Bikarbonatça zengin olması"],
    ["Safra Kesesinin Üstlenmediği İş", "Kese üretmez; depolar ve yoğunlaştırır", "Karaciğer ve yağın emülsifiye edilmesi"],
    ["Pankreasın İki Sevk Etiketi", "Endokrin adacığın yolu kanaldan ayrıdır", "Pankreas kanalı ve kan"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("6 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT circulation stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Kalbin Tek Seri Bileti", "İki dolaşım, tek seri akış", "Sol kulakçık, sol karıncık"],
    ["Damar Tabelasının Oksijen Hatası", "Damarın adı yönü anlatır", "Toplardamar"],
    ["Kan Tüpünün Yanlış Toplamı", "Plazma, serum ve hematokrit", "%45"],
    ["Lenf Kapısının Tek Yönlü Fişi", "Başlangıç damarı ve tek yönlü kapılar", "Sıvı birikebilir."],
    ["Bağışıklık Arşivinin Tanıdık Kartı", "İlk karşılaşma ve antijene özgü bellek", "Yeniden karşılaşılan X için"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT respiratory system stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Alveolün İnce Gümrük Kapısı", "Hava ile kan arasında ince ama gerçek bir sınır var", "Gaz geçişi yavaşlayabilir."],
    ["Diyaframın Ters Basınçlı Kubbesi", "Kas hareketinden hava akışına nedensel sıra", "Diyafram kasılır, göğüs hacmi artar, hava içeri girer."],
    ["Karbondioksitin Üç Bavulu", "CO₂ üç temel biçimde taşınır", "Bikarbonat iyonu"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT urinary system stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["İdrar Yolunun İki Benzer Tabelası", "Kan yolu ile idrar yolu farklıdır", "Üretra"],
    ["Nefronun Üç İşlemli Faturası", "Atılan miktar için üç işlem bilançosu", "8"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("2 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT reproduction and development stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Spermin İki Ayrı Adresi", "Seminifer tüpçükte hücrelerin düzeni", "Testis ve epididimis"],
    ["Yumurtalık ve Rahmin Ayrı İşleri", "Önce görevleri yerlerine yerleştir", "Yumurta kanalı ve rahim"],
    ["Mayoz Sayacının Bir Bölümü", "Sperm yolunda çoğalma ve mayoz basamakları", "8 haploit spermatit"],
    ["Döngünün Takvim Karşıtı", "LH tepesi ve ovulasyon", "Ovulasyon"],
    ["Embriyo Arşivinin Küçük Odaları", "Segmentasyon: daha çok hücre, başlangıçta daha büyük olmayan bütün", "Yarıya düşer."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT community and population ecology stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Komünitenin İki Ölçüm Defteri", "Yarar ve zararı kontrol grubuna göre tanımla", "Mutualizm"],
    ["Popülasyon Gişesinin Dört Kapısı", "Birey bilançosunu dört akışla kur", "127"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("2 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT DNA stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Nükleotidin Eksik Kutusu", "Bir nükleotidi üç parçayla kur", "Azotlu baz, deoksiriboz ve fosfat"],
    ["Bileşim Arşivinin Ters Okuması", "Chargaff bileşimi ölçer, diziyi doğrudan çözmez", "%32"],
    ["DNA Fermuarının İki Yeni Kopyası", "Neden biri kesintisiz, öteki parçalı?", "İki ürün de birer eski ve birer yeni zincir taşır."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT gene expression stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Üç Harfin Kayıp Sırası", "Okuma çerçevesi üçlüleri belirler", "Silinmeden sonraki okuma çerçevesi kayabilir."],
    ["Ribozomun Kopya Masası", "RNA polimerazın yönlü çalışması", "Translasyon"],
    ["Profillerin Eksik İzin Kartı", "Elektroforez ve DNA profili", "Örneklerin ölçülen üç işareti eşleşiyor."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT photosynthesis and energy stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["ATP Cebinin Üç Fosfatı", "ATP’nin parçalarını say, besinle rolünü karıştırma", "ADP ve inorganik fosfat"],
    ["Kloroplastın Karbon Giriş Fişi", "Brüt ve net denklemi oku", "CO₂ ve su"],
    ["İki Evrenin Gidiş Dönüş Fişi", "İki evre birbiriyle bağlantılıdır", "Gerekli enerji ve indirgeme taşıyıcıları yenilenmez."],
    ["Işığın Durmayan Platosu", "Işık artışı ve doygunluk platosu", "Işığı ve sıcaklığı sabit tutup CO₂ düzeyini değiştir."],
    ["Kemosentezin İki Ayrı Girdisi", "Üç ayrı soruyu sırayla sor", "Kemosentez"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT cell respiration stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Mitokondrinin Kayıp Giriş Katı", "Hangi evre hangi bölmede?", "Sitoplazma ve mitokondri iç zarı"],
    ["Elektron Zincirinin Son Durak Etiketi", "Verici, zincir ve son alıcıyı sırala", "Oksijensiz solunum"],
    ["Fermantasyonun Geri Dönen Kuponu", "NAD⁺ neden yeniden kazanılır?", "Bir aşamasında gereken NAD⁺ giderek eksilir."],
    ["Yapraktaki İki Sayacın Sıfırı", "Brüt ve net: ölçülen fark", "Fotosentezle üretilen oksijen, solunumla tüketilene yakın."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("4 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT plant structure stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Meristemin Uzayan ve Kalınlaşan Cetveli", "Damar kambiyumunun iki yanı", "Gövdenin çapının artması"],
    ["Yaprak Desteğinin Esnek Direği", "Kollenkima: büyüyen bölgeye esnek destek", "Kollenkima"],
    ["İletim İstasyonunun İki Borusu", "İletim sistemini oluşturan hücreleri karşılaştır", "Ksilem ve floem"],
    ["Stoma Kapısının İki Bekçisi", "Stoma: iki hücre ve aralarındaki açıklık", "CO₂ girişi ve su buharı çıkışı azalabilir."],
    ["Kök Ucunun Ön Tamponu", "Kök ucunu kaliptra korur", "Kaliptra ve kök tüyü"],
    ["Gövde Haritasının Dağılan Demeti", "Tipik tek çenekli kesitte demetleri izle", "Y"],
    ["Yaprağın Üç Katlı İş Yeri", "Enine kesitte üç doku sistemini yerleştir", "Mezofil ve fotosentez"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("7 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT plant transport and regulation stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Ksilemin Yukarıdan Çeken İpi", "Terleme çekimini buharlaşma yüzeyinde başlat", "Çekimin su sütunuyla köke iletilmesini"],
    ["Üç Bitki İşaretinin Karmaşası", "Üç yapıyı yer ve görevden ayır", "Mikoriza ilişkisinin mineral alımına katkısı"],
    ["Sürgü Başkanının Yan Dalları", "Apikal baskınlıkta yeri ve uygulamayı izle", "Yan tomurcukların gelişimi artabilir."],
    ["Sürgünün Kayıp Yön Oku", "Uyaranı değiştirerek sınıflamayı sınayabilirsin", "Pozitif fototropizma"],
    ["Bitkinin Bölünen Gece Fişi", "Toplam karanlık ile kesintisiz karanlığı ayır", "Yalnız A"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("5 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT flowering and germination stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Çiçeğin Kayıp Organ Takımı", "Tamlık dört organ takımının varlığıdır", "Çanak yaprak eksik olduğundan tam çiçek değildir."],
    ["Polenin Varış ve Birleşme Fişi", "Önce taşınma olayının sınırını çiz", "Tozlaşma gerçekleşmiş olabilir. Döllenme için ek kanıt gerekir."],
    ["Çift Döllenmenin İki Ayrı Odası", "Çift döllenmede ne çift?", "Triploit besi dokusunun başlangıcı"],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("3 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("BİYO-KAOS AYT variation and selection stories use the classic models offline without learning credit", async ({
  page,
  context,
}) => {
  test.setTimeout(120_000);
  await prepare(page);
  const before = learning(await storage(page));
  await page.goto("./#/academy");
  await context.setOffline(true);
  const chapters = [
    ["Çeşitliliğin Yeni Kutusu ve Eski Parçaları", "Rekombinasyon mevcut bilgiyi yeniden bir araya getirir", "Var olan alellerin yeniden birleşimi"],
    ["Kalenin Çeşitlilik Kapısı", "Sayı ile sıklığı ayrı tutmak", "Sayı azalmış, sıklık artmış."],
  ];
  for (const [title, figure, answer] of chapters) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await expect(page.locator(`[data-section-figure="${figure}"] svg`)).toBeVisible();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    if (title === "Kalenin Çeşitlilik Kapısı") {
      await page.setViewportSize({ width: 320, height: 780 });
      const name = "İki nesildeki birey sayımları";
      const region = page.getByRole("region", { name, exact: true });
      const table = region.getByRole("table", { name, exact: true });
      await expect(table.getByRole("columnheader", { name: "Desenli birey" })).toBeVisible();
      await expect(table.getByRole("rowheader")).toHaveText(["İlk", "Sonraki"]);
      await expect(table.getByRole("cell")).toHaveText(["100", "20", "50", "15"]);
      await expect(table.getByText(answer, { exact: true })).toHaveCount(0);
      await region.focus();
      await expect(region).toBeFocused();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
    await page.getByRole("radio", { name: answer, exact: true }).check();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Bölümü bitir" }).click();
    await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
  }
  await page.reload();
  await expect(page.getByText("2 / 535 hikâye bölümü tamamlandı")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("Academy measurement tables keep words and values intact at 320px with large text", async ({
  page,
  context,
}) => {
  test.setTimeout(90_000);
  await prepare(page);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/settings");
  await page.getByLabel("Arayüz ölçeği %", { exact: true }).fill("200");
  await page.getByLabel("Yalnızca yazı boyutu %", { exact: true }).fill("150");
  await expect(page.locator(".save-status")).toContainText("Bu cihazda kaydedildi");
  await context.setOffline(true);

  await page.goto("./#/academy");
  const title = "Sinir-Hackörün İki Eşik Bileti";
  await page.getByRole("searchbox", { name: "Hikâye veya konu ara" }).fill(title);
  await page.getByRole("link", { name: title, exact: true }).click();
  await page.getByRole("button", { name: "İncelemeye geç" }).click();
  await page.getByRole("button", { name: "Göreve geç" }).click();

  const name = "Bir saniyede akson ölçümleri";
  const region = page.getByRole("region", { name, exact: true });
  const table = region.getByRole("table", { name, exact: true });
  await expect(table.getByRole("columnheader")).toHaveText([
    "Ölçüm", "Uyaran düzeyi", "Bir impulsun genliği", "İmpuls sayısı",
  ]);
  const geometry = await region.evaluate((wrapper) => {
    const brokenWords = [...wrapper.querySelectorAll("th, td")].flatMap((cell) => {
      const text = cell.firstChild;
      if (!text || text.nodeType !== Node.TEXT_NODE) return [];
      return [...(text.textContent ?? "").matchAll(/\S+/g)].filter((word) => {
        const start = word.index;
        const range = document.createRange();
        range.setStart(text, start);
        range.setEnd(text, start + word[0].length);
        return range.getClientRects().length > 1;
      }).map(([word]) => word);
    });
    return { brokenWords, viewport: window.innerWidth, documentWidth: document.documentElement.scrollWidth };
  });
  expect(geometry.brokenWords).toEqual([]);
  expect(geometry.documentWidth).toBe(geometry.viewport);
  await region.focus();
  await expect(region).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => region.evaluate((wrapper) => wrapper.scrollLeft)).toBeGreaterThan(0);
  const lastValue = table.getByRole("cell", { name: "12", exact: true });
  await lastValue.scrollIntoViewIfNeeded();
  await expect(lastValue).toBeInViewport({ ratio: 1 });
});

test("the first Academy figure can open from its cached module in a fresh offline session", async ({
  page,
  context,
}) => {
  await prepare(page);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/academy?id=kalan-kacakcisi");
  await page.getByRole("button", { name: "İncelemeye geç" }).click();
  await expect(
    page.locator(
      '[data-section-figure="İkinci derece bölenin iki köküyle kalanı kur"] svg',
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("slider", { name: /Karşılaştırılan x/ }),
  ).toBeVisible();
});

test("Academy solution positions vary by story and stay stable after offline reload", async ({
  page,
  context,
}) => {
  test.setTimeout(90_000);
  await prepare(page);
  await page.goto("./#/academy");
  await context.setOffline(true);
  const examples = [
    ["Sinir-Hackörün İki Eşik Bileti", "B’de impuls sayısı artmış, genlik aynı kalmış."],
    ["Kalenin Çeşitlilik Kapısı", "Sayı azalmış, sıklık artmış."],
    ["pH Cetvelinin Tamamlayıcı Parçası", "pH 9, bazik"],
  ];
  const positions = new Set<number>();
  for (const [title, correctLabel] of examples) {
    await page.getByRole("searchbox", { name: "Hikâye veya konu ara" }).fill(title);
    await page.getByRole("link", { name: title, exact: true }).click();
    await page.getByRole("button", { name: "İncelemeye geç" }).click();
    await page.getByRole("button", { name: "Göreve geç" }).click();
    const choices = page.locator(".academy-answers label");
    await expect(choices).toHaveCount(3);
    const position = (await choices.allTextContents()).map((choice) => choice.trim()).indexOf(correctLabel);
    expect(position).toBeGreaterThanOrEqual(0);
    positions.add(position);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(choices.nth(position).getByRole("radio", { name: correctLabel, exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Hikâye haritası", exact: true }).click();
  }
  expect(positions.size).toBe(3);
});
