import { counting040SmokeCases } from "./counting040-smoke-cases.mjs";
import { probabilityStatistics041SmokeCases } from "./probability-statistics041-smoke-cases.mjs";
import { runSource024OriginalSmoke } from "./source024-original-smoke.mjs";
import { forge038039SmokeCases, runForge038039SmokeCase } from "./forge038039-smoke-cases.mjs";
import { forge036037SmokeCases, runForge036037SmokeCase } from "./forge036037-smoke-cases.mjs";
import {
  forge034035SmokeCases,
  runForge034035SmokeCase,
} from "./forge034035-smoke-cases.mjs";
import {
  forge033SmokeCases,
  runForge033SmokeCase,
} from "./forge033-smoke-cases.mjs";
import {
  forge032SmokeCases,
  runForge032SmokeCase,
} from "./forge032-smoke-cases.mjs";
import {
  forge031SmokeCases,
  runForge031SmokeCase,
} from "./forge031-smoke-cases.mjs";
import {
  forge026SmokeCases,
  runForge026SmokeCase,
} from "./forge026-smoke-cases.mjs";
import {
  forge025SmokeCases,
  runForge025SmokeCase,
} from "./forge025-smoke-cases.mjs";
import {
  forge024SmokeCases,
  runForge024SmokeCase,
} from "./forge024-smoke-cases.mjs";
import {
  forge023SmokeCases,
  runForge023SmokeCase,
} from "./forge023-smoke-cases.mjs";
import {
  forge022SmokeCases,
  runForge022SmokeCase,
} from "./forge022-smoke-cases.mjs";
import {
  forge021SmokeCases,
  runForge021SmokeCase,
} from "./forge021-smoke-cases.mjs";
import {
  forge020SmokeCases,
  runForge020SmokeCase,
} from "./forge020-smoke-cases.mjs";
import {
  forge019SmokeCases,
  runForge019SmokeCase,
} from "./forge019-smoke-cases.mjs";
import {
  forge018SmokeCases,
  runForge018SmokeCase,
} from "./forge018-smoke-cases.mjs";
import {
  forge017SmokeCases,
  runForge017SmokeCase,
} from "./forge017-smoke-cases.mjs";
import {
  forge016SmokeCases,
  runForge016SmokeCase,
} from "./forge016-smoke-cases.mjs";
import { createServer } from "node:http";
import { writeFileSync, appendFileSync } from "node:fs";
import { withinDeadline } from "./pages-deadline.mjs";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium, expect } from "@playwright/test";
import {
  forge014SmokeCases,
  runForge014SmokeCase,
} from "./forge014-smoke-cases.mjs";

import {
  forge015SmokeCases,
  runForge015SmokeCase,
} from "./forge015-smoke-cases.mjs";

const expectedVersion = JSON.parse(
  await fs.readFile(new URL("../package.json", import.meta.url), "utf8"),
).version;
const prefix = "/yksmania/";
const evidence = path.resolve(
  process.env.YKSMANIA_EVIDENCE_DIR || "/tmp/yksmania-pages-evidence",
);
await fs.mkdir(evidence, { recursive: true });
let lastStage = "initialization";
let acceptanceClosed = false;
const completedCases = [];
let result = { status: "INCOMPLETE" };
const progress = (stage, details = {}) => {
  lastStage = stage;
  const entry = {
    type: "pages-stage",
    at: new Date().toISOString(),
    stage,
    ...details,
  };
  appendFileSync(
    path.join(evidence, "pages-progress.ndjson"),
    JSON.stringify(entry) + "\n",
  );
  console.log(JSON.stringify(entry));
};
// Soft acceptance deadline leaves a full minute for bounded failure evidence/cleanup.
// This is the last fail-closed backstop, including pre-test setup and cleanup.
const hardStop = setTimeout(() => {
  result = {
    ...result,
    status: "FAIL",
    error: "PAGES_HARD_DEADLINE: 720000 ms",
    lastStage,
    cases: completedCases,
  };
  try {
    writeFileSync(
      path.join(evidence, "pages-result.json"),
      JSON.stringify(result, null, 2),
    );
  } catch (error) {
    console.error(String(error));
  }
  console.error(JSON.stringify(result));
  process.exit(1);
}, 12 * 60_000);
progress("server-setup");
let server;
const missing = [];
if (!process.env.YKSMANIA_PAGES_URL) {
  const root = path.resolve(process.env.YKSMANIA_WEB_DIR || "dist");
  const mime = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".json": "application/json",
    ".webmanifest": "application/manifest+json",
    ".css": "text/css",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".woff2": "font/woff2",
  };
  server = createServer(async (req, res) => {
    const url = new URL(req.url, "http://127.0.0.1:4197");
    try {
      if (!url.pathname.startsWith(prefix)) throw Error("OUTSIDE_PROJECT");
      const relative =
        decodeURIComponent(url.pathname.slice(prefix.length)) || "index.html";
      const file = path.resolve(root, relative);
      if (!file.startsWith(root + path.sep)) throw Error("OUTSIDE_BUILD");
      const data = await fs.readFile(file);
      res
        .writeHead(200, {
          "Content-Type":
            mime[path.extname(file)] || "application/octet-stream",
          "Cache-Control": "no-store",
        })
        .end(data);
    } catch {
      missing.push(url.pathname);
      res.writeHead(404).end();
    }
  });
  await new Promise((resolve) => server.listen(4197, "127.0.0.1", resolve));
}
const origin =
  process.env.YKSMANIA_PAGES_URL || `http://127.0.0.1:4197${prefix}`;
progress("browser-launch");
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
});
progress("browser-context");
const context = await browser.newContext({
  locale: "tr-TR",
  hasTouch: true,
  viewport: { width: 1440, height: 1000 },
});
progress("browser-page");
const page = await context.newPage(),
  errors = [],
  cases = completedCases;
page.on("pageerror", (e) => errors.push(String(e)));
const pageDiagnostics = [];
const recordDiagnostic = (kind, data) => {
  pageDiagnostics.push({ kind, at: Date.now(), ...data });
  appendFileSync(
    path.join(evidence, "pages-diagnostics.ndjson"),
    JSON.stringify({ kind, at: Date.now(), stage: lastStage, ...data }) + "\n",
  );
  if (pageDiagnostics.length > 150) pageDiagnostics.shift();
};
context.on("response", (response) => {
  if (response.status() >= 400)
    recordDiagnostic("http-error", {
      path: new URL(response.url()).pathname,
      status: response.status(),
    });
});
context.on("requestfailed", (request) => {
  if (request.serviceWorker())
    recordDiagnostic("service-worker-request-failed", {
      path: new URL(request.url()).pathname,
      error: request.failure()?.errorText,
    });
});
page.on("requestfailed", (request) =>
  recordDiagnostic("request-failed", {
    path: new URL(request.url()).pathname,
    error: request.failure()?.errorText,
  }),
);
page.on("console", (message) => {
  if (message.type() === "error")
    recordDiagnostic("console-error", { text: message.text().slice(0, 1500) });
});
page.on("framenavigated", (frame) => {
  if (frame === page.mainFrame())
    recordDiagnostic("navigation", {
      path: new URL(frame.url()).pathname,
      hash: new URL(frame.url()).hash,
    });
});

const nav = async (name) => {
  const menu = page.getByRole("button", { name: "Menüyü aç", exact: true });
  if (await menu.isVisible()) await menu.click();
  await page
    .locator(".sidebar")
    .getByRole("button", { name, exact: true })
    .click();
};
const units = [
  {
    id: "sayi-problemleri",
    title: "Sayı problemleri: cümleden modele, modelden kontrole",
    text: "ikinci düzen 1 fazla",
    act: async (l) =>
      l
        .getByRole("slider", { name: "Toplam sıra sayısı", exact: true })
        .press("ArrowRight"),
  },
  {
    id: "basinc",
    title: "Basınç: kuvvetten akışkan dengesine",
    text: "Basınç: 60.000 Pa",
    act: async (l) =>
      l
        .getByRole("spinbutton", {
          name: "Dik kuvvet (N), sayıyla",
          exact: true,
        })
        .fill("120"),
  },
  {
    id: "zayif-etkilesimler",
    title: "Zayıf etkileşimler: doğru tanecik çiftini seç",
    text: "İyon–dipol",
    act: async (l) => {
      await l
        .getByRole("combobox", { name: "Birinci tanecik", exact: true })
        .selectOption("sodium");
      await l
        .getByRole("combobox", { name: "İkinci tanecik", exact: true })
        .selectOption("water");
    },
  },
  {
    id: "virusler",
    title: "Virüsler: yapı, konak ve çoğalma",
    text: "Çıkış gerçekleşti.",
    act: async (l) =>
      l
        .getByRole("combobox", { name: "Çoğalma basamağı", exact: true })
        .selectOption("4"),
  },
  {
    id: "mitoz",
    title: "Mitoz: kopyala, ayır ve say",
    text: "8 kromozom",
    act: async (l) =>
      l
        .getByRole("combobox", { name: "İncelenen evre", exact: true })
        .selectOption("4"),
  },
  {
    id: "zarflar",
    title: "Zarflar: sözcükten sözcüğe anlam bağlantıları",
    text: "Sıfat",
    act: async (l) =>
      l.getByRole("button", { name: "Cümleyi dönüştür", exact: true }).click(),
  },
  {
    id: "devrimler-caginda-devlet-toplum",
    title: "Devrimler Çağında Değişen Devlet ve Toplum",
    text: "1839 Tanzimat: hukuk güvenliği",
    act: async (l) => {
      await l
        .getByRole("group", { name: "İncelenecek olay", exact: true })
        .getByRole("button")
        .nth(1)
        .click();
      for (let i = 0; i < 2; i++)
        await l
          .getByRole("button", { name: "Sonraki bağlantı", exact: true })
          .click();
    },
  },
];
const additionalFamilies = [
  {
    id: "faiz-problemleri",
    selector: '[data-forge012="faiz-problemleri"]',
    title: "Faiz problemleri: parayı, oranı ve zamanı ayır",
    expected: "son tutar 6.050 TL",
    model: "svg",
    storedKey: "forge012-math-interest",
    persisted: { compound: true },
    async act(lab) {
      await lab
        .getByRole("combobox", { name: "Faiz kuralı", exact: true })
        .selectOption("compound");
      await expect(lab.locator("[data-interest-point]")).toHaveCount(1);
    },
  },
  {
    id: "su-dalgalari",
    selector: '[data-forge012="su-dalgalari"]',
    title: "Su dalgaları: dalga cephesinden kırılmaya",
    expected: "Birinci λ: 10 cm · İkinci λ: 15 cm",
    model: "svg",
    storedKey: "forge012-physics-su-dalgalari",
    persisted: { speed2: 45 },
    async act(lab) {
      const speed = lab.getByRole("slider", {
        name: "İkinci bölge sürati (cm/s)",
        exact: true,
      });
      await speed.press("End");
      for (let i = 0; i < 15; i++) await speed.press("ArrowLeft");
      await expect(speed).toHaveValue("45");
      await expect(
        lab.locator('[data-water-ray="transmitted"]'),
      ).toHaveAttribute("d", /^M300 170L393\.75 /);
    },
  },
  {
    id: "katilar-viskozite",
    selector: '[data-forge012="katilar-viskozite"]',
    title: "Katılar ve viskozite: yapıdan akışa",
    expected: "20 mL aktı",
    model: "svg",
    storedKey: "forge012:chemistry:katilar-viskozite",
    persisted: { solid: "graphite", temperature: 40, elapsed: 45 },
    async act(lab) {
      await lab
        .getByRole("combobox", { name: "Katı örneği", exact: true })
        .selectOption("graphite");
      await lab
        .getByRole("combobox", { name: "Deney sıcaklığı", exact: true })
        .selectOption("40");
      const time = lab.getByRole("slider", {
        name: "Geçen süre (s)",
        exact: true,
      });
      await time.press("Home");
      for (let i = 0; i < 9; i++) await time.press("ArrowRight");
      await expect(time).toHaveValue("45");
      await expect(lab.locator("[data-model-result]")).toContainText(
        "Grafit · Kovalent ağ",
      );
      await expect(lab.locator("[data-flow-volume]")).toHaveAttribute(
        "height",
        "85",
      );
    },
  },
  {
    id: "eseyli-ureme",
    selector: '[data-forge012="eseyli-ureme"]',
    title: "Eşeyli üreme: gametten zigota, zigottan gelişmeye",
    expected: "1 hücre; her hücrede 12 kromozom",
    model: "svg",
    storedKey: "forge012-bio-eseyli-ureme",
    persisted: { diploid: 12, stage: 2 },
    async act(lab) {
      const chromosomes = lab.getByRole("slider", {
        name: "Başlangıç kromozom sayısı (2n)",
        exact: true,
      });
      await chromosomes.press("Home");
      for (let i = 0; i < 4; i++) await chromosomes.press("ArrowRight");
      await expect(chromosomes).toHaveValue("12");
      await lab
        .getByRole("combobox", { name: "İzlenen olay", exact: true })
        .selectOption("2");
      await expect(lab.locator("[data-sexual-cell]")).toHaveCount(1);
      await expect(lab.locator("[data-chromosome]")).toHaveCount(12);
    },
  },
  {
    id: "edat-baglac-unlem",
    selector: '[data-forge012="edat-baglac-unlem"]',
    title: "Edat, bağlaç ve ünlem: cümlede görev ve anlam",
    expected: "Edat",
    model: ".grammar012-model",
    storedKey: "forge012-turkish:edat-baglac-unlem",
    persisted: { altered: true, show: true },
    async act(lab) {
      await lab
        .getByRole("button", { name: "Cümleyi dönüştür", exact: true })
        .click();
      await lab
        .getByRole("button", { name: "Kanıtı göster", exact: true })
        .click();
      await expect(lab.locator(".grammar012-sentence")).toHaveText(
        "Ada pense ile kabloyu kesti.",
      );
      await expect(lab.locator(".grammar012-evidence")).toContainText(
        "Neyle kesti? Pense ile.",
      );
    },
  },
  {
    id: "milli-mucadele",
    selector: '[data-forge012="milli-mucadele"]',
    title: "Millî Mücadele: yerel direnişten bağımsız devlete",
    expected: "Ortak yönetim millî hareketin bütününe yayılır.",
    model: "svg",
    storedKey: "forge012-history:milli-mucadele",
    persisted: { event: 1, step: 2 },
    async act(lab) {
      await lab
        .getByRole("group", { name: "İncelenecek olay", exact: true })
        .getByRole("button")
        .nth(1)
        .click();
      for (let i = 0; i < 2; i++)
        await lab
          .getByRole("button", { name: "Sonraki kanıt", exact: true })
          .click();
      await expect(
        lab.locator('[data-history012-selected="Sivas Kongresi"]'),
      ).toHaveCount(1);
      await expect(lab.locator("[data-history012-stage]")).toHaveCount(3);
      await expect(lab.locator("[data-history012-link]")).toHaveCount(2);
    },
  },
];

const storedExploration = (key) => {
  progress("persistence:stored-exploration", { key });
  return withinDeadline("read stored exploration", 15_000, () =>
    page.evaluate(
      (key) =>
        new Promise((resolve, reject) => {
          const request = indexedDB.open("yksmania");
          request.onsuccess = () => {
            const db = request.result;
            const read = db
              .transaction("state")
              .objectStore("state")
              .get("current");
            read.onsuccess = () => {
              resolve(read.result?.explorations?.[key] ?? null);
              db.close();
            };
            read.onerror = () => {
              db.close();
              reject(read.error);
            };
          };
          request.onerror = () => reject(request.error);
        }),
      key,
    ),
  );
};

async function runAcademyOffline() {
  const academyContext = await browser.newContext({
    locale: "tr-TR",
    hasTouch: true,
    viewport: { width: 1440, height: 1000 },
    // This full-catalog run tests persistence and learning with the
    // application's reduced-motion preference.
    reducedMotion: "reduce",
  });
  try {
    const page = await academyContext.newPage();
    page.on("pageerror", (error) => errors.push(String(error)));
    recordDiagnostic("academy-entry", { version: expectedVersion });
    await page.goto(origin);
    await expect(page.locator(".sidebar-version")).toContainText(expectedVersion);
    await page.waitForFunction(
      () => navigator.serviceWorker.controller?.state === "activated",
      undefined,
      { timeout: 120_000 },
    );
    await academyContext.setOffline(true);
    const sidebar = page.locator(".sidebar");
    await sidebar.getByRole("button", { name: "Ayarlar", exact: true }).click();
    await page.getByRole("group", { name: "Tema", exact: true })
      .getByRole("button", { name: "Matrix", exact: true }).click();
    await expect(page.locator(".save-status")).toContainText("Bu cihazda kaydedildi");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "matrix");
    await sidebar.getByRole("button", { name: "Hikâyeli çalışma", exact: true }).click();
    const readLearning = () => page.evaluate(() => new Promise((resolve, reject) => {
      const request = indexedDB.open("yksmania", 2);
      request.onupgradeneeded = () => request.transaction.abort();
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        const record = db.transaction("state", "readonly").objectStore("state").get("current");
        record.onerror = () => { db.close(); reject(record.error); };
        record.onsuccess = () => {
          db.close();
          if (!record.result) {
            reject(new Error("The settings change must persist before Academy starts"));
            return;
          }
          const { draft, sessions, reviews, theoryReviewCompletions, topicProgress, unlocked, settings } = record.result;
          resolve({ draft, sessions, reviews, theoryReviewCompletions, topicProgress, unlocked, theme: settings.theme });
        };
      };
    }));
    const before = await readLearning();
    const chapters = [
        ["Kantin Tostunun Hücre Krizi", "Su hücreye girer ve hücre şişer."],
        ["Fotokopi Faciası", "Ziyaretçiler giremezken görevliler içeride çalıştı."],
        ["Kalan Kaçakçısı", "4x − 2"],
        ["Parantez İsyanı", "7"],
        ["Bodrumun Eksi Katı", "2"],
        ["Kesir Terazisi", "11/12"],
        ["Kaçan Virgüller", "0,36 ve %36"],
        ["Kuvvet Robotu ve Kök Kapısı", "9"],
        ["X’i Yalnız Bırak", "4"],
        ["Alanı Saklayan Korsan", "(x + 4)(x + 5)"],
        ["Açı Dedektifi", "124° ve 56°"],
        ["Fayans Deposunda Birim Krizi", "3600 cm²"],
        ["181 Derecelik Çatı", "61°"],
        ["Uzay Servisi", "15 m/s"],
        ["Tozun Bilimsel Etiketi", "5,8 × 10⁻⁴ m"],
        ["Musluk Orkestrası", "8 dakika"],
        ["Grafik Kaçakçısı", "4 m/s"],
        ["Şişelerin Kimlik Kontrolü", "Saf bileşik"],
        ["Buzun Mola Dakikaları", "Erime"],
        ["Alaşım Fişi", "Cu ve %25"],
        ["Kalbin Kadro Listesi", "Kalp kası dokusu → kalp → dolaşım sistemi"],
        ["Mikrometre Sahnesi", "80"],
        ["Manşet Canavarı", "Ölçümleri karşılaştırmak için koşulları aynı tutmak gerekir."],
        ["Ek Bavulu", "Yol"],
        ["Pusula Arızası", "1,5 km"],
        ["Yüzyıl Ayarcısı", "19. ve 20. yüzyıl"],
        ["Öncül Tamircisi", "Pati rozetli ama robot olmayan bir öğrenci olabilir."],
        ["Kavram Fişleri", "Ahlak"],
        ["Sıfıra Bölen Gişe", "0 ve tanımsız"],
        ["Tek Turnike", "n(n + 1)"],
        ["Merdiven Numaracısı", "9"],
        ["Sahte Asallar Çadırı", "Bileşik. Çünkü 7 × 17 = 119."],
        ["Boş Raf Bekçisi", "36"],
        ["Rakam Turnikesi", "30"],
        ["Zikzaklı Paralel Korsanı", "116°"],
        ["Açının Adresi", "O"],
        ["Karekök Kontrol Kulesi", "13 ile bölünmeyi denemek"],
        ["Sıfır Basma Sırası", "6"],
        ["Kalan Treni", "14 ve 2"],
        ["İki Zilin Buluşması", "36 dk"],
        ["Kare Fayans Zanaatı", "42 cm"],
        ["Dış Açının Kapısı", "73°"],
        ["Çubuk Kapanma Krizi", "5 cm"],
        ["Kesir Pasta Tezgâhı", "5/8"],
        ["Devreden Etiket", "14/99"],
        ["Eksi Ayna Geçidi", "x ≥ −4"],
        ["İki Kapılı Sayı Yolu", "−2 < x ≤ 4"],
        ["Hipotenüs Ekspresi", "13"],
        ["Sinüsün Bakım Katı", "24/25"],
        ["Eksi Yutan Ayna Evi", "−5 ve 3"],
        ["İki Posta Kutusu", "7 ve −2 ≤ x ≤ 5"],
        ["Kenarortay Golemi", "15 cm"],
        ["Parantez Roketi", "9 ve −9"],
        ["Virgül Kargosu", "7,2 × 10⁻⁴"],
        ["Ters Yakıt Musluğu", "−1/8"],
        ["Kelebek Klonlayıcı", "37,5 cm²"],
        ["Kök Ayıran Golem", "5√3"],
        ["Kayan Çatı, Sabit Alan", "12 cm² ve 12 cm²"],
        ["Koordinat Tapucusu", "10"],
        ["Ters Orantı Cambazı", "8"],
        ["Arı Kralının Sekizgeni", "135°"],
        ["Dörtgen Soy Ağacı Davası", "Kare"],
        ["Payda Freni", "15"],
        ["Sıra Tutan Parantez", "10"],
        ["Kesir Devinin İkinci Tabağı", "1/2"],
        ["Köşegen Mimarbaşısı", "9 ve 8"],
        ["Yamuk İskelenin Orta Katı", "11 cm"],
        ["Yaş Farkı Saatçisi", "50"],
        ["Ustaların Hız Takımı", "24/5 saat"],
        ["Kaçaklı Havuz Nöbeti", "6"],
        ["İki Trenin Randevusu", "3"],
        ["Çapın Kalkanı", "38°"],
        ["Dairenin Dilimci Ustası", "12π"],
        ["Eski Etikete Dönmeyen Pazar", "198"],
        ["Çifte Etiket Defteri", "%20"],
        ["Basit Faiz Kum Saati", "60"],
        ["Şerbetin Şeker Sayacı", "%25"],
        ["Bilet Kulübesinin Sütunları", "35"],
        ["Prizma Kargo Laboratuvarı", "60"],
        ["Firavunun Üç Kabı", "48"],
        ["Konik Roket Kabini", "12π"],
        ["Venn Labirentindeki İki Kulüp", "17"],
        ["Sıralı Bilet Tamircisi", "(4, 3)"],
        ["Mantık Kapısının Şalteri", "Kart okutuldu, kapı kapalı kaldı."],
        ["Jeton Doğrusunun Başlangıcı", "11"],
        ["Özdeşlik Kazanının Kapağı", "(3y − 5)(3y + 5)"],
        ["Sıralı Sahne Biletleri", "60"],
        ["Etiketsiz İkiz Maskeler", "10"],
        ["Kulübün Zorunlu Üyesi", "10"],
        ["Pascal Çadırının Katsayısı", "10"],
        ["Olasılık Çarkının Yazıları", "3/8"],
        ["Ortanca Bilet Kuyruğu", "6"],
        ["Sıfırı Kayıp Cetvel", "8,5"],
        ["Dev Karıncanın Özkütle Krizi", "A"],
        ["Koridor Sörfünün Hız Kaydı", "3"],
        ["İki Ekibin Çekiş Arabası", "Sağa 4 m/s²"],
        ["Çanta Taşıyan Kaykaycı", "0"],
        ["Çay Bardaklarının Ateşkesi", "Küçükten büyüğe"],
        ["Rayın Bir Milimetresi", "1,5"],
        ["Buzun Sabit Sıcaklık Satırı", "Buz erir"],
        ["Yüklü Kürelerin Tokalaşması", "+3q"],
        ["Tek Yoldaki İki Direnç", "2"],
        ["İkiye Ayrılan Mıknatıs", "3"],
        ["Su Cetvelinin Derinlik Ölçümü", "2"],
        ["Taşırma Kabının Bileti", "30"],
        ["Dalga Mikserinin Tepeleri", "4"],
        ["Sabit Ucun Ters Cevabı", "Sağa giden tepe"],
        ["Sığ Leğenin Dalga Aralığı", "3"],
        ["Yankının Dönüş Bileti", "68"],
        ["Lüks Lambasının Uzaklığı", "10"],
        ["Gölge Dekorunun Boyu", "6"],
        ["Aynanın Normal Bekçisi", "65°"],
        ["Çukur Aynanın Değişen Gösterisi", "Sanal, düz ve büyük"],
        ["Cam Kapısında Yön Değişimi", "Açı küçülür, frekans korunur."],
        ["Gözlükçünün İki Odağı", "Sanal, düz ve büyük"],
        ["Filtrenin Renk Defteri", "Işık geçmez"],
        ["Simyacının Kapalı Terazisi", "64"],
        ["Bileşim Dedektifinin İki Sorusu", "Nicel analiz"],
        ["Harf Etiketinin Kapısı", "Cl"],
        ["Etiket Bekçisinin Tehlike İşareti", "Tehlike aynı, maruziyet riski azalabilir."],
        ["Folyodaki Az Sapan Yolcular", "Pozitif yük küçük bir çekirdekte yoğunlaşır."],
        ["Atom Kartındaki Üç Köşe", "13, 14 ve 10"],
        ["İzotop İkizlerinin Kimliği", "İzotop"],
        ["Periyodik Tablonun Adres Kartı", "4"],
        ["Elektron Katlarının Asansörü", "2, 8"],
        ["Soy Gaz Locasının İki Koltuğu", "İkisi de 18. grupta, dış elektron sayıları farklı."],
        ["Atom Balonunun Yeni Katmanı", "Cl > F"],
        ["İyonlaşma Merdiveninin Büyük Basamağı", "2"],
        ["Bağ Elektronunun Halat Oyunu", "Elektronegatiflik"],
        ["Lewis Çiftlerinin Gişesi", "1"],
        ["Zıt Yüklerin Çekim Salonunda", "İyonlar arasındaki elektrostatik çekim"],
        ["Tuz Etiketinin Nötr Hesabı", "Al₂O₃"],
        ["Paylaşılan Elektronların Halesi", "Apolar, polar"],
        ["Molekül Oklarının Yarışı", "Sıfır olur"],
        ["Ön Ek Yazıcısının Oyunu", "Kükürt dioksit"],
        ["Kutupları Olmayan Komşular", "London"],
        ["Hidrojen Telefonunun İki Ucu", "İki NH₃"],
        ["Kar Tanesinin Kimlik Kartı", "Fiziksel, kimyasal"],
        ["Kırağı Kapısının Asansörü", "Kırağılaşma, enerji verir"],
        ["Bal Yarışının Kronometresi", "Y daha viskoz"],
        ["Buhar Kabında İki Yön", "Buharlaşma ve yoğuşma aynı hızda sürer."],
        ["Zirvenin Kaynama Derecesi", "B"],
        ["Plazma Sahnesinin Yük Sayacı", "Serbest elektronlar ve iyonlar"],
        ["Gölün Oksijen Nöbeti", "Ölü alg parçalarının oksijen tüketen ayrışması"],
        ["Musluğun Su Bütçesi", "6"],
        ["Kapalı Kutunun Artanı", "40 g ve 48 g"],
        ["Kurabiye Modelinin Sınırı", "3 C, 2 A"],
        ["Oran Terazisinin Sabit Kefesi", "4 : 3"],
        ["Avogadro’nun Sayım Bileti", "3,01 × 10²³"],
        ["Sayım Gişesinin Atom Listesi", "0,75 mol"],
        ["Terazinin Mol Etiketi", "NH₃"],
        ["Normal Koşulun Balon Kapısı", "1,50 mol"],
        ["Atom Deposunun Mühürleri", "2, 1, 2"],
        ["Çözeltinin Çöken Dilekçesi", "Na⁺ ve Cl⁻"],
        ["Katsayı Köprüsünün Geçişi", "68 g"],
        ["Az Görünen Malzemelerin Düellosu", "6 mol"],
        ["Katının Kayıp Kütlesi", "8 g"],
        ["Fırının Verim Fişi", "%75"],
        ["Kireç Torbasının Saf Payı", "%75"],
        ["İzotop Kefelerinin Oylaması", "10,8 u"],
        ["İki Gazın Bilet Denetimi", "1 mol"],
        ["Korsan Süspansiyon’un Lambası", "Süspansiyon"],
        ["Tuz Kulesinin Yüzde Defteri", "%20"],
        ["Damıtma Kulesinin Seçimi", "Basit damıtma"],
        ["Turnusol Kontesi’nin Üç Kabı", "Çözelti asidiktir"],
        ["Nötrleşme Masasının Seyircileri", "K⁺ ve NO₃⁻"],
        ["Metal Kapısının Elektron Fişi", "Yalnız Mg"],
        ["Kireç Arşivinin Üç Kimliği", "Sönmüş kireç"],
        ["Yağlı Tabağın Kaçış Tüneli", "Kuyruklar yağa, başlar suya"],
        ["Polimer Ustasının Tekrar Kalıbı", "−CH₂−CH₂−"],
        ["Kantin Etiketinin Gizli Paydası", "4,8 g"],
        ["Tostun Canlılık İfadesi", "Homeostazi"],
        ["Fasulye Dedektifinin İkinci Saksısı", "Fide uzunluğu"],
        ["Mineral Deposunun Kayıp Anahtarı", "Mg²⁺ bu enzimin etkinliğine katkı sağlayabilir"],
        ["Şefin Isıyı Saklayan Suyu", "A"],
        ["Şeker Vagonlarının Gizli Bağlantısı", "6"],
        ["Yağ Limanının İki Yönlü Kapısı", "Her iki sulu ortama"],
        ["Baronun Kıvrımlı Yemeği", "Katlanmanın bozulması"],
        ["Enzim Fırınının Sıcaklık Grafiği", "40 °C"],
        ["İki Vitamin Çekmecesi", "A ve K"],
        ["Kütüphanenin Üç Parçalı Kartı", "Urasil, riboz, fosfat"],
        ["Golgi’nin Kayıp Kargo Sırası", "ER’deki ribozom → Golgi → salgı vezikülü"],
        ["Yarasanın Uçuş Dosyasında Kök", "A ve C daha yakın"],
        ["Hücre Kapısında Kapsit Kartı", "Kapsit"],
        ["Üç Üst Âlemin Gişe Kartı", "Bakteri ve arke olasılıkları açık"],
        ["Tatlı Su Otobüsünün Kofulu", "Fazla suyu uzaklaştırmak"],
        ["Tohum Pasaportunun Yumurtalık Mührü", "Kapalı tohumlular"],
        ["Mantar Şefinin Dış Mutfağı", "Enzim salgısı → dışarıda parçalanma → küçük ürünlerin emilimi"],
        ["Altı Bacaklı Bilet Kontrolü", "Böcekler"],
        ["Balığın Tek Turlu Kalbi", "Kalp → solungaç → vücut → kalp"],
        ["Okul Kedisinin Kromozom Yoklaması", "8"],
        ["Tomurcuğun Tek Kişilik Bileti", "Tomurcuklanma"],
        ["Kromozom Dansında İlk Ayrılış", "6 iki kromatitli kromozom"],
        ["Zigot Gişesinin Takım Defteri", "18 ve 18"],
        ["Lokusun Kütüphane Numarası", "Heterozigot"],
        ["Bezelyenin Dört Kutulu Daveti", "%25"],
        ["Çiçeğin Üç Renkli Kuralı", "%50"],
        ["Kan Labının Üç Anahtarı", "%25"],
        ["X ve Y Postasının Ayrı Rotaları", "Sperm"],
        ["Soy Ağacının Boş İşaretleri", "Aa ve Aa"],
        ["Göl Sayacının Dört Çerçevesi", "Ekosistem"],
        ["Enerji Merdiveninin Eksik Jetonları", "30"],
        ["Besin Ağının Ters Levhası", "Yosun → su piresi → balık"],
        ["Su Döngüsünün Bulut Makbuzu", "Buharlaşma → yoğuşma"],
        ["Yeşil Jöle Gölünün Oksijen Alarmı", "Çözünmüş oksijenin belirgin düşmesi"],
        ["Göl Bütçesinin Sızıntı Defteri", "10 birim azalır"],
        ["Şahap Gümrüğünde Sesin Yeri", "Ekin başında ünsüz benzeşmesi"],
        ["Ek Fabrikasının İki Mührü", "Yapım ve çekim"],
        ["Tamlamanın İskele Zinciri", "Defterin kapağı"],
        ["Kırmızı Fenerin Adresi", "Sessiz"],
        ["‘O’ Davasının Kayıp Adı", "Bunu"],
        ["Zarfın Bağlandığı Kapı", "Çocuk hızlı koştu."],
        ["İle Ajanı İki Görevde", "Araç bildirir"],
        ["Kip Saatinin Beş Kolu", "Gelecek zaman"],
        ["Çatıdaki Görünmeyen Boyacı", "İşten etkilenen özne"],
        ["Ek Fiilin İki Turnikesi", "İsim soylu tabanı yüklem yapmak"],
        ["Fiilimsi Atölyesinin Üç Kalıbı", "Zarf-fiil"],
        ["Cümle Vincinin Tam Yükü", "Kalın kitabı"],
        ["Cümlenin Dört Yönlü Bileti", "İsim cümlesi ve devrik"],
        ["De ve Da İsyancılarının Kapı Kontrolü", "Evde kediler de bekledi."],
        ["Soru İşaretinin Tek Mektubu", "Nokta"],
        ["Cümle Doktorunun Çift Ölçüsü", "Kadar"],
        ["Ağır Sözün Terazi Kaydı", "Eleştirisinde ağır sözler kullandı."],
        ["Atasözü ve Deyimin İskele Kaydı", "Damlaya damlaya göl olur."],
        ["Amaç İşaretinin Basılmayan Mührü", "Kursa kaydolma amacı sınavı kazanmaktı."],
        ["Paragraf Gemisine İlk Binilen Yer", "Bu yüzden toplantı erkene alındı."],
        ["Konu Defterinin Daralan Çerçevesi", "Mahalle kütüphanesinin hafta sonu hizmeti"],
        ["Ana Düşüncenin Kayıp Kargosu", "Basit düzenlemeler, kitaba erişimi kolaylaştırabilir."],
        ["İki Paragraflı İskele Bölmesi", "III. cümle"],
        ["Kaçak Cümlenin İki Komşusu", "III. cümle"],
        ["Gemi Günlüğünün Karışan Sayfaları", "II, III, I"],
        ["Metin Köprüsünün Eksik Tahtası", "Sonra ölçtükleri konumları bir haritada işaretlediler."],
        ["Boşluğun İki Anahtarı", "Bardağı masada bir süre bekletti."],
        ["Anlatım Kürsüsünün İki Feneri", "Öyküleme"],
        ["Cevabın Kilitli Çekmecesi", "Tabelalar hangi malzemeden yapıldı?"],
        ["Röportaj Mikrofonunun İkinci Sorusu", "Sesin hangi mesafede kaybolduğunu nasıl belirlediniz?"],
        ["Tek Metnin İki İşaretçisi", "Gece güvenliğini artırmak ve reflektör dağıtmak"],
        ["İnfografiğin Kayıp Ölçeği", "12"],
        ["Takvim Gözcüsünün Dördüncü Kapısı", "Birinci çeyrek"],
        ["Kazı Çadırının Üç Ayrı İzi", "Aynı yerin uzun süre kullanıldığını"],
        ["Roma’nın İki Ayrı Damgası", "Batı Roma İmparatorluğu’nun geleneksel sonu"],
        ["Ötüken Arşivinin Taş Mektubu", "II. Göktürk Devleti"],
        ["Hicret Defterinin İki Şehri", "Hicret"],
        ["Talas Ekspresinin Çoklu Bileti", "Farklı topluluklarda farklı zaman ve etkenlerle gelişti."],
        ["Selçuklu Çizelgesinin Üç Durağı", "Kösedağ"],
        ["Söğüt Arşivinin İki Kayıtçısı", "Evlilik bağıyla siyasi edinim"],
        ["Ocak ve Tımarın Ayrı Defterleri", "Tımar düzeni"],
        ["İlmiyenin Üç İmza Köşesi", "Kadı"],
        ["İstanbul Defterinin İki Sonucu", "Doğu Roma İmparatorluğu’nun siyasi varlığının sona ermesi"],
        ["Divan Evrakının Yanlış Masası", "Defterdar"],
        ["Vakıf Değirmeninin Gelir Oku", "Değirmen gelirinin bir toplumsal hizmete bağlanması"],
        ["Antlaşma Masasının Kaymayan Tarihleri", "Karlofça ve Pasarofça"],
        ["Matbaanın Denetimli Haberi", "Dönemde kitap basımı ve bilgi aktarımında bir girişim vardır."],
        ["Anayasa Dosyasının Kayıp Yılı", "1839, 1856, 1876"],
        ["Denge Masasının Dönen Desteği", "Denge siyaseti kapsamında ortaklıkların koşullara göre değişebildiğini"],
        ["Borç Defterinin İkinci Sayfası", "Kısa vadeli kaynak sağlarken geri ödeme yükümlülüğü doğurdu."],
        ["İki Balkan Belgesinin Kilidi", "Önceki Balkan müttefikleri arasında paylaşım anlaşmazlığı çıkması"],
        ["Kongre Pusulasının İki Odağı", "Bölgesel toplanış, millî nitelikte kararlar"],
        ["İnkılap Atölyesinin Eğitim Panosu", "Eğitim"],
        ["Boğaz Defterinin Montrö Mührü", "Montrö Boğazlar Sözleşmesi"],
        ["Kriz Sayacının İki Göstergesi", "Üretim düşüşü ve işsizlik artışı"],
        ["Barış Arşivinin İkinci Kapısı", "Uluslararası barış ve güvenliğin korunmasına katkı sağlamak"],
        ["Üç Cetvelli Akarsu Müfettişi", "Yerleşme dağılışı ile taşkın riski arasındaki ilişki"],
        ["Pusulanın Karışan Müze Etiketi", "Dünya çevresinin gölge ve mesafe yardımıyla tahmin edilmesi"],
        ["Eğik Masanın Gölgesi", "40°"],
        ["Bir Derecelik Çift Bilet", "A yaklaşık 111 km, B yaklaşık 55,5 km’dir."],
        ["Meridyen Vapurunun Kaçırdığı Gece", "Önceki gün 23.36"],
        ["Harita Fotokopisinin Küçük Dağları", "4,8 km"],
        ["Gökyüzü Asansörünün Kırık Termometresi", "Yükselti arttıkça genel olarak artar."],
        ["Eğik Fenerin Yayılan Işığı", "A’da 2 kat"],
        ["Barometre Lordu’nun Kısa Koridoru", "X daha güçlüdür çünkü 0,12 > 0,10 hPa/km."],
        ["Bulut Çaycısının Doygunluk Fişi", "%75"],
        ["İklim Jürisinin İki Ekseni", "258,9 mm"],
        ["Dağın Yağmur Şemsiyesi", "A yamacında yükselme ve soğuma yağışı destekler."],
        ["Okyanus Sırtının Çift Damgası", "X ve Y benzer yaşta, Z daha yaşlı."],
        ["Sarsıntı Postasının Dik İzi", "K odak, L dış merkezdir."],
        ["Kaya Fırınının Erimeyen Fişi", "Katı halde başkalaşma"],
        ["Fayın Yan Kayan Kaldırımları", "Baskın hareket yatay doğrultu atımıdır."],
        ["Menderes Fırınının İki Kıyısı", "Dış kıyıda aşınma, iç kıyıda birikme baskın."],
        ["Mağara Avizesinin Taban İkizi", "Sarkıt ve dikit"],
        ["Moren Kuryesinin Kayıp Taşıyıcısı", "Moren"],
        ["Kıyı Bağının İki Ucu", "Tombolo"],
        ["Peri Bacasının Dayanıklı Şapkası", "A’daki tüf kısmen korunur, B daha hızlı aşınabilir."],
        ["Platonun Kesik Kenarlı Tabağı", "Plato"],
        ["Göllerin Ortak Su Defteri", "5 birim azalır."],
        ["Nehir Pasaportunun Açık Kapısı", "Kapalı havza ve sınır aşan akarsu"],
        ["Toprak Dolabının Katmanları", "Üstte organik katkı, altta malzeme birikimi görülüyor."],
        ["Yolcunun İki Tortu Çantası", "Alüvyal ve kolüvyal"],
        ["Bitki Takviminin Kuru Boşluğu", "A’da yaz su açığı daha belirgin olabilir."],
        ["Tohumcunun Sınır Çizgisi", "Doğal yayılış verilen verilere göre X ile sınırlı."],
        ["Posta Kutularının İki Köyü", "Toplu ve dağınık"],
        ["Yayla Anahtarının İki Mevsimi", "Mevsimlik kullanılan yayla yerleşmesi"],
        ["Kalabalık Sayacının Yanlış Paydası", "L, çünkü 10.000 kişi 6.000 kişiden büyük."],
        ["Haritanın Kilometrekare Tartısı", "B, 300 kişi/km²"],
        ["Piramidin Ayna Kutuları", "%12"],
        ["Ortanca Sırasının Kayıp Bileti", "Her iki grubun ortanca yaşı da 0,5 yıl arttı."],
        ["Göç Biletinin Net Hesabı", "−40 kişi"],
        ["Peynir Zincirinin Yanlış Etiketi", "Birincil, ikincil, üçüncül"],
        ["Hastane Haritasının Yürüyen Sınırı", "İşlevsel sağlık hizmeti bölgesi sınırı"],
        ["Aktarma Minibüsünün Kısa Uzun Yolu", "B, 5 dakika daha hızlı."],
        ["Dere Raporunun Alıcı Noktası", "Alıcı ortam"],
        ["Risk Kutusunun İki Tablosu", "Kırılganlık"],
        ["Soru Makinesinin İki Çekmecesi", "Karara uymayı hangi koşullarda adil sayabiliriz?"],
        ["Mantık Köprüsünün Yanlış Tuğlası", "Biçim geçerli, ilk öncül yanlıştır."],
        ["Gizli Öncülün Kayıp Pulu", "Adaleti değerlendirmek için daha çok etkilenenlerin gerekçeleri de önemlidir."],
        ["Varlık Dolabının Temel Rafı", "Materyalist açıklama"],
        ["Bilgi Dedektifinin Üç Damgası", "Doğru çıkan tahminin gerekçesi ayrıca aranır."],
        ["Siyah Kuğunun Karşı Raporu", "Parkta turuncu ayaklı olmayan bir ördeğin güvenilir biçimde görülmesi"],
        ["İki Çemberin Taşan Kenarı", "Panenteizm"],
        ["Gerekçe Mutfağının İki Menüsü", "Sıra kuralı bütün öğrencilere eşit uygulanmalıdır."],
        ["Kural Kapısının Üç Mührü", "Normatif meşruiyeti"],
        ["Resmin İki Ayrı Gözü", "Eserin biçimsel özelliğini"],
        ["Arkhe Torbasının İlk Maddesi", "Değişimi birden çok temel unsurla açıklar."],
        ["Tümelin Sandalyeler Listesi", "Tümellerin varlık statüsünü"],
        ["Çeviri Masasının Açılan Penceresi", "Metin erişimi karşılaştırmalı incelemeyi destekliyor."],
        ["Sözleşme Salonunun Haritasız Ülkesi", "Siyasal otorite için gerekçe kuran bir düşünce deneyi oluyor."],
        ["Akıl Fenerinin Kendi Prizi", "Görüşün dayanaklarını inceleyip kabul veya itiraz gerekçesini açıklamak"],
        ["Üç Anahtarın Ayrı Kapısı", "Yasama, yürütme, yargı"],
        ["Boş Kartın İlk Kararı", "Varoluşçu seçim ve sorumluluk anlayışı"],
        ["Üç Damgalı Haber", "Güvenilir haber"],
        ["İki Çekmeceli İbadet Defteri", "Meleklere iman"],
        ["Yankısız Mikrofon", "Semî"],
        ["Kararsız Pusulanın İki Sorusu", "Bu konuda kesin bilgiye erişilemeyeceği"],
        ["Niyet Kutusu ve Alkış Sayacı", "İhlas"],
        ["Takva Etiketinin Kayıp Eylemi", "Takva"],
        ["Toplanma Salonunun Yanlış Adı", "Haşir"],
        ["İki Cetvelli Adalet Masası", "Bilgiyi büyük yazılı bir kopyayla da yayımlamak"],
        ["Gelenek Sandığının Üçüncü Anahtarı", "Uygulamanın eşit katılım hakkını nasıl etkilediğini incelemek"],
        ["Nakkaşın Cebinden Çıkan Sayfa", "Minyatür"],
        ["Kıyas Köprüsünün Benzeyen Korkuluğu", "Hükümle ilgili ortak nedenin ayrıca aranması gerektiğini"],
        ["Üç Sandalyeli Danışma Odası", "İstişare"],
        ["Fiil Damgasının Dört Gözü", "Tebyin"],
        ["Müdavim Defterinin Kurum Tabelası", "Medrese"],
        ["Ters Duran Endülüs Kartı", "Endülüs"],
        ["İki Eksenli Yorum Çekmecesi", "Amelî-fıkhi yorum"],
        ["Tezgâh ve Dayanışma Defteri", "Ahilik"],
        ["Dönen Dosyanın İki Etiketi", "Semah"],
        ["Kitaplığın Dört İnce Çekmecesi", "Yeni Ahit dört İncilin yanında başka metinler de içerir."],
        ["Dört Gelenekli Harita Dolabı", "Budizm"],
        ["Çift Kapı Sensörü", "2"],
        ["Dokunmadan Dönen Kök Radarı", "Hiç"],
        ["Sanal Bileşen Kargo Ayırıcı", "5 − 5i"],
        ["İşaret Rayında Çift Teker", "x < −1"],
        ["Parabol Köprüsünde Ortak Nokta", "Bir noktada"],
        ["Birim Çemberde Yanlış İşaret", "Pozitif, negatif"],
        ["İki Dönüşü Toplayan Kapı", "(√6 − √2)/4"],
        ["Ayna Bileti ve İki Tur", "210°, 330°, 570°, 690°"],
        ["Logaritma Aynasında Yanlış Adres", "(1/25, −2)"],
        ["Ayna Sırasında Kayıp Paket", "140"],
        ["Delikli Köprüde Limit Tutanağı", "f(4) tanımsız, limit 8"],
        ["Zincirli Hız Matkabının İki Kolu", "12"],
        ["Teğet Ustasının İkinci Çivisi", "y = −2x"],
        ["İntegral Ailesinin Asma Kilidi", "x³ + 2"],
        ["Geri Giden Vagonun Birikim Fişi", "1,5 m ve 2,5 m"],
        ["Dikdörtgen İşçisinin Sol Ucu", "24"],
        ["Eğim Terazisinin Ters Oranı", "1/2"],
        ["Dönüp Taşınan Kargo Pulu", "(1; 1)"],
        ["Ayna Çizgisinin Değişen Yerleri", "(3; −2)"],
        ["Çemberde Tek Temas Fişi", "(5; −1)"],
        ["Vektör Postasının İki İzi", "(−2; 2)"],
        ["Hareketli Peronun Sıfır Kamerası", "Batıya 4 m/s"],
        ["Nehir Biletinin İki Rotası", "6 s ve doğuya 12 m"],
        ["Makara Bekçisinin Tek Denklemi", "8 N"],
        ["Yön Defterinin Kare Mührü", "−6 m/s"],
        ["Hız Grafiğinin Geri Bileti", "−6 m"],
        ["Rüzgâr Kutusunun Sabit İbresi", "Net kuvvet sıfır, aşağı yönlü hız sabit."],
        ["Tepede Duran Saatin Hatası", "Hız sıfır, ivme aşağı yönlü."],
        ["İki Misketin Aynı Zili", "Süreler aynı, A'nın yatay uzaklığı iki kat."],
        ["Birbirini Tamamlayan Top İzleri", "Yatay uzaklıklar eşit, 70° olanın uçuşu daha uzun."],
        ["Yay Bankasının Dört Kat Fişi", "Dört katı"],
        ["Geri Seken Kutunun Eksi Fişi", "−8 N·s"],
        ["Simetrik Askının Kalan Oku", "20 N"],
        ["Kapı Kolunun Boş Uzantısı", "3 N·m"],
        ["Ağır Kutunun Kendi Merkezi", "x = 6 m"],
        ["Makaranın Yarı Kuvvet Sayacı", "40 N ve 4 m"],
        ["Coulomb Cetvelinin Kare Çiziği", "Çekme sürer, büyüklük 1/9 olur."],
        ["Eksi Parçacığın Ters Oku", "Doğuya 2 µN"],
        ["Ayrılan Yüklerin Sıfır Tabelası", "−4 J ve +4 J"],
        ["Potansiyel Gişesinin Eksik Ödeme Belgesi", "Potansiyel sıfır, alan sağa."],
        ["Levha Asansörünün Değişmeyen Gerilimi", "Güçlenir, yönü korunur."],
        ["Sığaç Rafında Örtüşen Sayfalar", "B'nin"],
        ["Tel Çevresinin Ters Saati", "Saat yönünde"],
        ["Kavis Alan Topun Sürat Fişi", "Hız vektörünün yönü"],
        ["Bobinin İnatçı Yankısı", "Sayfanın içine"],
        ["Akım Grafiğinin Ortalama Tostu", "Ortalama akım sıfır, ısıl etki pozitiftir."],
        ["Trafonun Değişmeyen Nöbeti", "Sürekli indüksiyon emk'si oluşmaz."],
        ["Dönme Saatinin İki Oku", "Hız yukarı, ivme sola."],
        ["Boyalı Tekerin Yere Sıfır İzi", "Sıfır"],
        ["Buz Patencisinin Kol Fişi", "Eylemsizlik momenti azalır, açısal hız artar."],
        ["İki Uydunun Uzaklık Pulu", "Kuvvet azalır, yön gezegene doğrudur."],
        ["Yörünge Bıçağının Eşit Dilimleri", "Taranan alanlar eşit, yakın bölgede sürat daha büyüktür."],
        ["Sarkacın Ortadaki En Hızlı Kartı", "Sürat en büyük, ivme sıfır."],
        ["Kırınım Kapısının Geniş Omuzları", "Dar yarıkta"],
        ["İki Tepenin Aynı Randevusu", "Sıfır"],
        ["Saçak Terzisinin Dar Çifti", "Artar"],
        ["Hareketli Zilin Sıklaşan Halkası", "Daha düşük"],
        ["Spektrum Taksi Durağının Eşit Hızı", "Hızları eşit, morötesinin dalga boyu daha kısa."],
        ["Altın Varağın Sekme Defteri", "Küçük yoğun pozitif çekirdek ve geniş boşluklu bölge"],
        ["Kırmızıya Kayan Çizginin Eski Kaydı", "Kırmızıya kayma"],
        ["Yarılanan Sayacın Kalan Mührü", "Yaklaşık yarısı kalabilir, hangilerinin kalacağı önceden kesin değildir."],
        ["Işık Saatinin Uzun Çizgisi", "Dış gözlemci tik süresini daha uzun ölçer."],
        ["Isınan Tayfın Sol Tepesi", "Daha kısa dalga boyuna kayar."],
        ["Foton Kapısının Eşik Sonrası", "1,5 eV"],
        ["Saçılan Fotonun Uzayan İzi", "Daha uzun"],
        ["Yankı Postasının Gidiş Dönüşü", "B daha uzaktadır, süre gidiş ve dönüşü içerir."],
        ["Orbital Pansiyonunun İlk Odası", "2"],
        ["Kuantum Arşivinin Yanlış Katı", "n = 3, l = 2, mₗ = −2"],
        ["On Elektronlu Çekmecenin Yarıçapı", "O²⁻"],
        ["Enerji Merdiveninin Üçüncü Basamağı", "2"],
        ["Sülfat Defterinin Dört Eksisi", "+5"],
        ["Kelvin Termometresinin Ters Makası", "4/3"],
        ["Pistonun Sıkışan Basıncı", "0,6 atm"],
        ["Gaz Terazisinin Aynı Hacmi", "8"],
        ["Islak Gaz Fişinin Su Payı", "730 mmHg"],
        ["Faz Haritasının Biten Yolu", "Ayrı bir sıvı-gaz denge sınırından geçilmez."],
        ["Su Oklarının İyon Yönü", "Kısmi pozitif hidrojen uçları"],
        ["Mol Gişesinin Son Hacmi", "0,40 mol/L"],
        ["İyon Rafına İki Anahtar", "0,60 M"],
        ["Molalite Terazisinin Kilogramı", "0,40 mol/kg"],
        ["Doymuş Kabın Taban Fişi", "7 g"],
        ["Entalpi Asansörünün Alt Katı", "+40 kJ, sistem çevreden ısı alır."],
        ["Hess Haritasının Ters Otobüsü", "+50 kJ"],
        ["Hız Tablosunun Kapalı Sütunu", "2 ve 0"],
        ["Denge Turnikesinin İki Sayacı", "İleri ve geri hızlar eşittir."],
        ["Denge Sabitinin Kareli Kartı", "1,8"],
        ["Denge Büfesinin Eklenen Girdisi", "Ürün yönüne ilerler, K değişmez."],
        ["Denge Kutusunun Yeni Sabiti", "K büyür, denge ürün yönüne kayar."],
        ["Pistonun Az Mollü Odası", "Ürün yönü"],
        ["pH Cetvelinin Tamamlayıcı Parçası", "pH 9, bazik"],
        ["Tamponun Tepki Çekmecesi", "HA proton verir, A⁻ ve su oluşur."],
        ["Asetat Rafına Gelen Proton", "OH⁻"],
        ["Nötralleşme Gişesinin Artan Fişi", "0,001 mol H₃O⁺"],
        ["Titrasyon Fişinin Dik Geçişi", "0,10 M"],
        ["Çözünürlük Çarpımının Çift İyonu", "4s³"],
        ["Sıcak Kristalin İkinci Fişi", "Çözünen tuz miktarı artabilir."],
        ["Oksit Fırınının Kayıp Elektronları", "3"],
        ["Metal Kapıcısının Ters Listesi", "Mg, +1,61 V"],
        ["Pilin İki Ayrı Koridoru", "NO₃⁻"],
        ["Bakır İkizlerinin Derişim Kavgası", "Sağdan sola"],
        ["Elektrolizde Yer Değiştiren İşaret", "Negatif uca, katot olarak"],
        ["Faraday Turnikesinin İki Bileti", "32 g"],
        ["İskelenin Fedakâr Yaması", "Mg. Elektron vererek öncelikle kendisi yükseltgenir."],
        ["Karbonun Şehir Planları", "Elmas, güçlü üç boyutlu ağla sertlik"],
        ["Basit Formülün Küçük Fişi", "C₃H₆O₃"],
        ["p Orbitalinin Yan Koltuğu", "5 σ, 1 π"],
        ["Amonyak Fotoğrafına Girmeyen Çift", "Dört bölge, açısal"],
        ["Hidrojen Sayacının Dallı Yolu", "C₇H₁₆"],
        ["Karbon Halkasının Eksik Durağı", "C₆H₁₂. Bir açık zincirli alken de aynı formüle sahip olabilir."],
        ["Çift Bağ Kapıcısının İki Listesi", "Yalnız I"],
        ["Asetilenin Yük Asansörü", "1,00 mol"],
        ["Benzenin İki Sahte Fotoğrafı", "π elektronları halka boyunca delokalizedir."],
        ["Alkol Adresinin Yanlış Kapısı", "Üç komşu, üçüncül"],
        ["İkincil Alkolün Kimlik Muayenesi", "CH₃–CO–CH₂–CH₃, keton"],
        ["Eterin İki Kapılı Kulübesi", "Aynı molekül formüllü fonksiyonel grup izomerleridir."],
        ["Karbonil Bekçisinin Uç Kontrolü", "Propanal"],
        ["Karboksil Gişesinin Gaz Fişi", "0,30 mol"],
        ["Ester Arşivinin İki Kök Kartı", "Etanoik asit ve etanol"],
        ["Güç İstasyonunun İki Sayacı", "B, A’dan 10 kWh fazla yararlı enerji verir."],
        ["Bardak Hesabının Kayıp Paydası", "Tekrar kullanım 34, tek kullanım 40 birim"],
        ["Nanoküpün Yeni Komşuları", "Yüzey üç katına çıkar, hacim aynı kalır."],
        ["Nöronun Üç Duraklı Kargosu", "Akson ve miyelin"],
        ["Sinir-Hackörün İki Eşik Bileti", "B’de impuls sayısı artmış, genlik aynı kalmış."],
        ["Ön Beyindeki Yanlış Gişe", "Ara beyin"],
        ["Beyinciğin Sarsılan Kamerası", "Beyincik ve omurilik soğanı"],
        ["Refleks Otobüsünün Kısa Durağı", "Reseptör → duyu nöronu → omurilik → motor nöron → kas"],
        ["Sinir Ağının İki Haber Servisi", "Somatik ve otonom"],
        ["Hormon DJ’inin Yanlış Stüdyo Kaydı", "Hipotalamus, arka hipofiz"],
        ["Hipofizin Yan Sahne Mikrofonu", "Böbreküstü bezinin kabuğunu"],
        ["Tiroit Hoparlörünün Geri Sesi", "Azalma eğilimi"],
        ["Paratiroidin Kalsiyum Terazisi", "PTH salgısını artıran uyarı zayıflar."],
        ["Böbreküstünün Çatı Konseri", "Böbreküstü kabuğu, böbreküstü özü"],
        ["Glikoz Mikserinin Karşıt Sürgüleri", "Glukagon"],
        ["Epifizin Gece Anonsu", "Melatonin"],
        ["Derinin Dört Ayrı Haber Zili", "Mekanoreseptör ve termoreseptör"],
        ["Aromanın İki Biletli Seferi", "Koku bilgisi"],
        ["Mercek Projektörünün Erken Odağı", "Iraksak, kalın kenarlı"],
        ["Kulağın İki Ayrı Mikseri", "Salyangoz ve yarım daire kanalları"],
        ["Kemik İskelesinin İki Malzeme Fişi", "Sertliği korunabilir ama daha kırılgan olabilir."],
        ["Eklem Köprüsünün Karışan Uçları", "Tendon ve ligament"],
        ["Kas Rafına Sığan Kayan İpler", "Z çizgileri yaklaşır, filament boyları korunur."],
        ["Lokmanın Ters Yürüyen Bandı", "Arkası daralır, önü gevşer."],
        ["Midenin Çift Kilitli Enzim Kutusu", "Pepsinojenin pepsine dönüşmesi"],
        ["Villus Bankasının İki Kasası", "Kan kılcalı ve lenf kılcalı"],
        ["Sekretinin Asit Telegramı", "Bikarbonatça zengin olması"],
        ["Safra Kesesinin Üstlenmediği İş", "Karaciğer ve yağın emülsifiye edilmesi"],
        ["Pankreasın İki Sevk Etiketi", "Pankreas kanalı ve kan"],
        ["Kalbin Tek Seri Bileti", "Sol kulakçık, sol karıncık"],
        ["Damar Tabelasının Oksijen Hatası", "Toplardamar"],
        ["Kan Tüpünün Yanlış Toplamı", "%45"],
        ["Lenf Kapısının Tek Yönlü Fişi", "Sıvı birikebilir."],
        ["Bağışıklık Arşivinin Tanıdık Kartı", "Yeniden karşılaşılan X için"],
        ["Alveolün İnce Gümrük Kapısı", "Gaz geçişi yavaşlayabilir."],
        ["Diyaframın Ters Basınçlı Kubbesi", "Diyafram kasılır, göğüs hacmi artar, hava içeri girer."],
        ["Karbondioksitin Üç Bavulu", "Bikarbonat iyonu"],
        ["İdrar Yolunun İki Benzer Tabelası", "Üretra"],
        ["Nefronun Üç İşlemli Faturası", "8"],
        ["Spermin İki Ayrı Adresi", "Testis ve epididimis"],
        ["Yumurtalık ve Rahmin Ayrı İşleri", "Yumurta kanalı ve rahim"],
        ["Mayoz Sayacının Bir Bölümü", "8 haploit spermatit"],
        ["Döngünün Takvim Karşıtı", "Ovulasyon"],
        ["Embriyo Arşivinin Küçük Odaları", "Yarıya düşer."],
        ["Komünitenin İki Ölçüm Defteri", "Mutualizm"],
        ["Popülasyon Gişesinin Dört Kapısı", "127"],
        ["Nükleotidin Eksik Kutusu", "Azotlu baz, deoksiriboz ve fosfat"],
        ["Bileşim Arşivinin Ters Okuması", "%32"],
        ["DNA Fermuarının İki Yeni Kopyası", "İki ürün de birer eski ve birer yeni zincir taşır."],
        ["Üç Harfin Kayıp Sırası", "Silinmeden sonraki okuma çerçevesi kayabilir."],
        ["Ribozomun Kopya Masası", "Translasyon"],
        ["Profillerin Eksik İzin Kartı", "Örneklerin ölçülen üç işareti eşleşiyor."],
        ["ATP Cebinin Üç Fosfatı", "ADP ve inorganik fosfat"],
        ["Kloroplastın Karbon Giriş Fişi", "CO₂ ve su"],
        ["İki Evrenin Gidiş Dönüş Fişi", "Gerekli enerji ve indirgeme taşıyıcıları yenilenmez."],
        ["Işığın Durmayan Platosu", "Işığı ve sıcaklığı sabit tutup CO₂ düzeyini değiştir."],
        ["Kemosentezin İki Ayrı Girdisi", "Kemosentez"],
        ["Mitokondrinin Kayıp Giriş Katı", "Sitoplazma ve mitokondri iç zarı"],
        ["Elektron Zincirinin Son Durak Etiketi", "Oksijensiz solunum"],
        ["Fermantasyonun Geri Dönen Kuponu", "Bir aşamasında gereken NAD⁺ giderek eksilir."],
        ["Yapraktaki İki Sayacın Sıfırı", "Fotosentezle üretilen oksijen, solunumla tüketilene yakın."],
        ["Meristemin Uzayan ve Kalınlaşan Cetveli", "Gövdenin çapının artması"],
        ["Yaprak Desteğinin Esnek Direği", "Kollenkima"],
        ["İletim İstasyonunun İki Borusu", "Ksilem ve floem"],
        ["Stoma Kapısının İki Bekçisi", "CO₂ girişi ve su buharı çıkışı azalabilir."],
        ["Kök Ucunun Ön Tamponu", "Kaliptra ve kök tüyü"],
        ["Gövde Haritasının Dağılan Demeti", "Y"],
        ["Yaprağın Üç Katlı İş Yeri", "Mezofil ve fotosentez"],
        ["Ksilemin Yukarıdan Çeken İpi", "Çekimin su sütunuyla köke iletilmesini"],
        ["Üç Bitki İşaretinin Karmaşası", "Mikoriza ilişkisinin mineral alımına katkısı"],
        ["Sürgü Başkanının Yan Dalları", "Yan tomurcukların gelişimi artabilir."],
        ["Sürgünün Kayıp Yön Oku", "Pozitif fototropizma"],
        ["Bitkinin Bölünen Gece Fişi", "Yalnız A"],
        ["Çiçeğin Kayıp Organ Takımı", "Çanak yaprak eksik olduğundan tam çiçek değildir."],
        ["Polenin Varış ve Birleşme Fişi", "Tozlaşma gerçekleşmiş olabilir. Döllenme için ek kanıt gerekir."],
        ["Çift Döllenmenin İki Ayrı Odası", "Triploit besi dokusunun başlangıcı"],
        ["Çeşitliliğin Yeni Kutusu ve Eski Parçaları", "Var olan alellerin yeniden birleşimi"],
        ["Kalenin Çeşitlilik Kapısı", "Sayı azalmış, sıklık artmış."],
      ];
      const search = page.getByRole("searchbox", { name: "Hikâye veya konu ara", exact: true });
      for (const [title, answer] of chapters) {
      await withinDeadline(`Academy chapter ${title}`, 15_000, async () => {
        await search.fill(title);
        await page.getByRole("link", { name: title, exact: true }).click();
        await page.getByRole("button", { name: "İncelemeye geç" }).click();
        if (title === "Enzim Fırınının Sıcaklık Grafiği") {
          const model = page.locator('figure[data-section-figure="Sıcaklık grafiğinde ölçümü tahminden ayır"]');
          await expect(model.getByRole("img")).toBeVisible();
          await expect(model).toContainText("20 °C’de göreli hız 4 birim.");
          await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
          await expect(model).toContainText("30 °C’de göreli hız 7 birim.");
        }
        await page.getByRole("button", { name: "Göreve geç" }).click();
        await page.getByRole("radio", { name: answer, exact: true }).check();
        await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
        await page.getByRole("button", { name: "Bölümü bitir" }).click();
        await expect(page.getByText("Hikâye bölümü tamamlandı.", { exact: true })).toBeVisible();
        await page.getByRole("link", { name: "Bölüm haritasına dön" }).click();
        recordDiagnostic("academy-chapter-passed", { title });
      });
    }
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(page.getByText("535 / 535 hikâye bölümü tamamlandı", { exact: true })).toBeVisible();
    expect(await readLearning()).toEqual(before);
    return chapters.map(([title]) => title);
  } finally {
    await academyContext.close();
  }
}

result = { status: "INCOMPLETE", url: origin };
try {
  await withinDeadline("full Pages acceptance", 11 * 60_000, async () => {
    const academy = runAcademyOffline().then(
      (chapters) => ({ chapters }),
      (error) => ({ error }),
    );
    progress("normal-entry");
    expect(additionalFamilies).toHaveLength(6);
    await page.goto(origin);
    await expect(page.locator(".sidebar-version")).toContainText(
      expectedVersion,
    );
    progress("manifest-and-version");
    const manifestLink = await page
      .locator('link[rel="manifest"]')
      .getAttribute("href");
    const manifestUrl = new URL(manifestLink, origin);
    const manifest = await (await context.request.get(manifestUrl.href)).json();
    expect(new URL(manifest.start_url, manifestUrl).pathname).toBe(prefix);
    expect(new URL(manifest.scope, manifestUrl).pathname).toBe(prefix);
    for (const icon of manifest.icons)
      expect(
        (
          await context.request.get(new URL(icon.src, manifestUrl).href)
        ).status(),
      ).toBe(200);
    const versionResponse = await context.request.get(
      new URL("version.json", origin).href,
    );
    expect(versionResponse.status()).toBe(200);
    expect((await versionResponse.json()).version).toBe(expectedVersion);
    progress("service-worker:ready-and-control");
    const worker = await withinDeadline(
      "service-worker ready/control",
      125_000,
      () =>
        page.evaluate(async () => {
          const container = navigator.serviceWorker;
          if (!container) throw new Error("Service worker API unavailable");
          let registration;
          let observedRegistrations = [];
          let registrationReadError = null;
          let readPending = false;
          let finished = false;
          let cacheNames = "PENDING";
          let cacheReadError = null;
          // Observation only: do not open, populate, delete or replace any cache.
          if ("caches" in window)
            void caches.keys().then(
              (names) => {
                cacheNames = names;
              },
              (error) => {
                cacheReadError = String(error);
              },
            );
          const observedWorkers = new Map();
          const snapshot = () => ({
            controller: container.controller
              ? {
                  scriptURL: container.controller.scriptURL,
                  state: container.controller.state,
                }
              : null,
            registrations: observedRegistrations.map((reg) => ({
              scope: reg.scope,
              installing: reg.installing
                ? {
                    scriptURL: reg.installing.scriptURL,
                    state: reg.installing.state,
                  }
                : null,
              waiting: reg.waiting
                ? { scriptURL: reg.waiting.scriptURL, state: reg.waiting.state }
                : null,
              active: reg.active
                ? { scriptURL: reg.active.scriptURL, state: reg.active.state }
                : null,
            })),
            registrationReadError,
            cacheNames,
            cacheReadError,
            observedWorkers: [...observedWorkers].map(([worker, entry]) => ({
              scriptURL: worker.scriptURL,
              state: worker.state,
              states: entry.states,
            })),
          });
          let timer, poll, controllerListener;
          const observe = async () => {
            if (readPending) return;
            readPending = true;
            try {
              const registrations = await container.getRegistrations();
              if (finished) return;
              observedRegistrations = registrations;
              for (const reg of registrations)
                for (const worker of [
                  reg.installing,
                  reg.waiting,
                  reg.active,
                ]) {
                  if (!worker || observedWorkers.has(worker)) continue;
                  // Retain installing/redundant workers even if registration slots clear.
                  const entry = {
                    states: [{ at: Date.now(), state: worker.state }],
                  };
                  entry.listener = () =>
                    entry.states.push({ at: Date.now(), state: worker.state });
                  observedWorkers.set(worker, entry);
                  worker.addEventListener("statechange", entry.listener);
                }
            } catch (error) {
              registrationReadError = String(error);
            } finally {
              readPending = false;
            }
          };
          try {
            return await new Promise((resolve, reject) => {
              const check = () => {
                if (registration && container.controller)
                  resolve({
                    scope: registration.scope,
                    script: registration.active?.scriptURL,
                    controllerScript: container.controller.scriptURL,
                    diagnostics: snapshot(),
                  });
              };
              controllerListener = check;
              // Subscribe before checking to avoid a lost controllerchange transition.
              container.addEventListener("controllerchange", check);
              timer = setTimeout(
                () =>
                  reject(
                    new Error(
                      "SW_READY_CONTROL_TIMEOUT: " + JSON.stringify(snapshot()),
                    ),
                  ),
                120_000,
              );
              poll = setInterval(() => {
                void observe();
              }, 1000);
              void observe();
              container.ready.then((reg) => {
                registration = reg;
                check();
              }, reject);
              check();
            });
          } finally {
            finished = true;
            clearTimeout(timer);
            clearInterval(poll);
            for (const [worker, entry] of observedWorkers)
              worker.removeEventListener("statechange", entry.listener);
            container.removeEventListener(
              "controllerchange",
              controllerListener,
            );
          }
        }),
    );
    expect(new URL(worker.scope).pathname).toBe(prefix);
    expect(new URL(worker.script).pathname).toBe(prefix + "sw.js");
    progress("offline-entry");
    await context.setOffline(true);
    for (const unit of [...units, ...additionalFamilies]) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      await nav("Konu Anlatımı");
      await page
        .getByRole("textbox", { name: "Ders veya konu ara", exact: true })
        .fill(unit.title);
      await page.locator(`.ready-topic[data-lesson-id="${unit.id}"]`).click();
      if (unit === units[0]) {
        const modes = page.getByRole("group", { name: "Okuma biçimi", exact: true });
        await expect(modes.getByRole("button", { name: /^Sayfa sayfa/ })).toHaveAttribute("aria-pressed", "true");
        await page.getByRole("button", { name: "Sonraki sayfa", exact: true }).click();
        await expect(page.getByRole("progressbar", { name: "Anlatımda konum" })).toHaveAttribute("aria-valuenow", "2");
        const all = modes.getByRole("button", { name: "Tümünü gör", exact: true });
        await all.click();
        await expect(all).toHaveAttribute("aria-pressed", "true");
      }
      const lab = page.locator(unit.selector || `[data-forge011="${unit.id}"]`);
      await expect(lab).toBeVisible();
      const model = lab.locator(unit.model || "svg").first();
      const before = await model.innerHTML();
      await unit.act(lab);
      await expect(lab.locator("[data-model-result]")).toContainText(
        unit.text || unit.expected,
      );
      expect(await model.innerHTML()).not.toBe(before);
      await expect(page.locator(".save-status")).toContainText(
        "Bu cihazda kaydedildi",
      );
      if (unit.storedKey)
        await expect
          .poll(() => storedExploration(unit.storedKey))
          .toMatchObject(unit.persisted);
      await page.reload();
      await expect(lab.locator("[data-model-result]")).toContainText(
        unit.text || unit.expected,
      );
      if (unit.storedKey)
        expect(await storedExploration(unit.storedKey)).toMatchObject(
          unit.persisted,
        );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    // Existing model actions above establish a real durable state. New families
    // still open for the first time offline; never invent an empty IDB baseline.
    expect(forge014SmokeCases).toHaveLength(6);
    const forge014Snapshots = [];
    for (const unit of forge014SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge014Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge014SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }

    expect(forge015SmokeCases).toHaveLength(6);
    const forge015Snapshots = [];
    for (const unit of forge015SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge015Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge015SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    expect(forge016SmokeCases).toHaveLength(6);
    const forge016Snapshots = [];
    for (const unit of forge016SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge016Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge016SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    expect(forge017SmokeCases).toHaveLength(6);
    const forge017Snapshots = [];
    for (const unit of forge017SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge017Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge017SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    expect(forge018SmokeCases).toHaveLength(6);
    const forge018Snapshots = [];
    for (const unit of forge018SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge018Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge018SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    expect(forge019SmokeCases).toHaveLength(6);
    const forge019Snapshots = [];
    for (const unit of forge019SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge019Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge019SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    expect(forge020SmokeCases).toHaveLength(5);
    const forge020Snapshots = [];
    for (const unit of forge020SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge020Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge020SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    expect(forge021SmokeCases).toHaveLength(7);
    const forge021Snapshots = [];
    for (const unit of forge021SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge021Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge021SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    expect(forge022SmokeCases).toHaveLength(6);
    const forge022Snapshots = [];
    for (const unit of forge022SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge022Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge022SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    expect(forge023SmokeCases).toHaveLength(7);
    const forge023Snapshots = [];
    for (const unit of forge023SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge023Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge023SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }

    expect(forge024SmokeCases).toHaveLength(7);
    const forge024Snapshots = [];
    for (const unit of forge024SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge024Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge024SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }

    expect(forge025SmokeCases).toHaveLength(4);
    const forge025Snapshots = [];
    for (const unit of forge025SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge025Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge025SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    expect(forge031SmokeCases).toHaveLength(6);
    const forge031Snapshots = [];
    for (const unit of forge031SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge031Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge031SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    // Append the eight032 flows while preserving the previous99 and final026 route.
    expect(forge032SmokeCases).toHaveLength(8);
    const forge032Snapshots = [];
    for (const unit of forge032SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge032Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge032SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }

    expect(forge033SmokeCases).toHaveLength(1);
    const forge033Snapshots = [];
    for (const unit of forge033SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge033Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge033SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }

    expect(forge026SmokeCases).toHaveLength(8);
    const forge026Snapshots = [];
    for (const unit of forge026SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge026Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge026SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    progress("all-model-cases:assert-108");
    expect(cases).toHaveLength(108);
    expect(new Set(cases).size).toBe(108);
    progress("question-feedback-and-persistence");
    await page
      .getByRole("button", { name: "Sorulara geç", exact: true })
      .click();
    await expect(page.locator(".answer")).toHaveCount(5);
    await page.locator(".answer").first().click();
    await page
      .getByRole("button", { name: "Cevabı kontrol et", exact: true })
      .click();
    await expect(page.locator(".feedback")).toBeVisible();
    await expect(page.locator(".save-status")).toContainText(
      "Bu cihazda kaydedildi",
    );
    await expect
      .poll(() =>
        page.evaluate(
          () =>
            new Promise((resolve, reject) => {
              const request = indexedDB.open("yksmania");
              request.onsuccess = () => {
                const db = request.result;
                const record = db
                  .transaction("state")
                  .objectStore("state")
                  .get("current");
                record.onsuccess = () => {
                  db.close();
                  resolve(record.result?.draft?.checked);
                };
                record.onerror = () => {
                  db.close();
                  reject(record.error);
                };
              };
              request.onerror = () => reject(request.error);
            }),
        ),
      )
      .toBe(true);
    await page.reload();
    await expect(page.locator(".feedback")).toBeVisible();

    // These two existing narratives now have built-in independent question sets.
    // Start them through the ordinary Questions search while already offline.
    const foundationRouteCases = [];
    const foundationState = () => {
      progress("persistence:foundation-state");
      return withinDeadline("read foundation state", 15_000, () =>
        page.evaluate(
          () =>
            new Promise((resolve, reject) => {
              const request = indexedDB.open("yksmania");
              request.onsuccess = () => {
                const db = request.result;
                const read = db
                  .transaction("state")
                  .objectStore("state")
                  .get("current");
                read.onsuccess = () => {
                  const value = read.result;
                  db.close();
                  resolve(value);
                };
                read.onerror = () => {
                  const error = read.error;
                  db.close();
                  reject(error);
                };
              };
              request.onerror = () => reject(request.error);
            }),
        ),
      );
    };
    const foundationLearning = (state) => ({
      sessions: state.sessions,
      reviews: state.reviews,
      topicProgress: state.topicProgress,
      theoryReviewCompletions: state.theoryReviewCompletions,
      unlocked: state.unlocked,
    });
    const learningBeforeFoundation = foundationLearning(
      await foundationState(),
    );
    for (const item of [
      {
        id: "sayi-basamaklari",
        title: "Sayı basamakları: rakamdan koşullu denkleme",
        prompt:
          "Onluk sayı sisteminde 64027 sayısındaki 4 rakamının basamak değeri kaçtır?",
        correct: "4000",
        answer: 0,
      },
      {
        id: "tarih-zaman",
        title: "Tarih ve zaman: kanıtı sıraya koy",
        prompt:
          "İkinci ekibin çalışmasını doğrudan tarih araştırması yapan özellik hangisidir?",
        correct:
          "Doğa olayının insan toplulukları üzerindeki etkisini kaynaklarla incelemesi.",
        answer: 0,
        passage:
          "Bir araştırma ekibi bir depremin dalga hızını ölçüyor. Başka bir ekip aynı depremden sonra kasabanın boşalmasını, vergi kayıtlarını ve yeniden yerleşme kararlarını inceliyor.",
      },
    ]) {
      await nav("Sorular");
      await page.getByRole("button", { name: "TYT", exact: true }).click();
      await page
        .getByRole("textbox", { name: "Ders veya konu ara", exact: true })
        .fill(item.title);
      const entry = page.locator(`.ready-topic[data-lesson-id="${item.id}"]`);
      await expect(entry).toHaveCount(1);
      // Use the same in-app confirmation as learners on every platform. Opening
      // it must not alter the durable partial draft before explicit approval.
      const beforeReplacement = await foundationState();
      await entry.click();
      if (beforeReplacement.draft) {
        const confirmation = page.getByRole("dialog", {
          name: "Yarım kalan çalışmayı değiştirelim mi?",
          exact: true,
        });
        await expect(confirmation).toBeVisible();
        expect(await foundationState()).toEqual(beforeReplacement);
        await confirmation
          .getByRole("button", { name: "Yeni çalışmayı aç", exact: true })
          .click();
      }
      await expect(page.locator(".question-panel")).toBeVisible();
      await expect(page.locator(".question-panel h2")).toHaveText(item.prompt);
      await expect(page.locator(".question-meta")).toContainText("Soru 1 / 10");
      await expect
        .poll(async () => (await foundationState()).draft?.lessonId)
        .toBe(item.id);
      const { draft: previousDraft, ...beforeRest } = beforeReplacement;
      const { draft: replacementDraft, ...afterRest } = await foundationState();
      expect(afterRest).toEqual(beforeRest);
      await expect(page.locator(".answer")).toHaveCount(5);
      await expect(page.locator(".answer").nth(item.answer)).toContainText(
        item.correct,
      );
      if (item.passage) {
        await expect(page.locator(".question-passage")).toHaveText(
          item.passage,
        );
        expect(
          await page.locator(".question-panel").evaluate((element) => {
            const passage = element.querySelector(".question-passage");
            const stem = element.querySelector("h2");
            return !!(
              passage.compareDocumentPosition(stem) &
              Node.DOCUMENT_POSITION_FOLLOWING
            );
          }),
        ).toBe(true);
      }
      await page.locator(".answer").nth(item.answer).click();
      await page
        .getByRole("button", { name: "Cevabı kontrol et", exact: true })
        .click();
      await expect(page.locator(".feedback.correct strong")).toHaveText(
        "Doğru",
      );
      const feedback = await page.locator(".feedback p").innerText();
      await expect(page.locator(".save-status")).toContainText(
        "Bu cihazda kaydedildi",
      );
      await expect
        .poll(async () => (await foundationState()).draft?.checked)
        .toBe(true);
      const beforeReload = await foundationState();
      expect(beforeReload.draft.lessonId).toBe(item.id);
      expect(beforeReload.draft.responses).toHaveLength(1);
      expect(beforeReload.draft.responses[0].questionId).toMatch(/^f013-/);
      expect(beforeReload.draft.responses[0].correct).toBe(true);
      expect(foundationLearning(beforeReload)).toEqual(
        learningBeforeFoundation,
      );
      await page.reload();
      await expect(page.locator(".feedback.correct strong")).toHaveText(
        "Doğru",
      );
      await expect(page.locator(".feedback p")).toHaveText(feedback);
      await expect(page.locator(".answer").nth(item.answer)).toBeDisabled();
      const afterReload = await foundationState();
      expect(afterReload.draft).toEqual(beforeReload.draft);
      expect(foundationLearning(afterReload)).toEqual(learningBeforeFoundation);
      foundationRouteCases.push(item.id);
    }

    // Keep all earlier108 model flows and their original question-feedback path.
    // Source companions run only after that baseline has already passed unchanged.
    expect(forge034035SmokeCases).toHaveLength(2);
    const forge034035Snapshots = [];
    for (const unit of forge034035SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge034035Snapshots.push(
        await withinDeadline(`case ${unit.id}`, 120_000, () =>
          runForge034035SmokeCase(page, nav, unit),
        ),
      );
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    expect(cases).toHaveLength(110);
    expect(new Set(cases).size).toBe(110);

    expect(forge036037SmokeCases).toHaveLength(2);
    const forge036037Snapshots = [];
    for (const unit of forge036037SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge036037Snapshots.push(await withinDeadline(`case ${unit.id}`, 120_000, () => runForge036037SmokeCase(page, nav, unit)));
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    expect(cases).toHaveLength(112);
    expect(new Set(cases).size).toBe(112);

    expect(forge038039SmokeCases).toHaveLength(2);
    const forge038039Snapshots = [];
    for (const unit of forge038039SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      forge038039Snapshots.push(await withinDeadline(`case ${unit.id}`, 120_000, () => runForge038039SmokeCase(page, nav, unit)));
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    expect(cases).toHaveLength(114);
    expect(new Set(cases).size).toBe(114);
    expect(counting040SmokeCases).toHaveLength(2);
    const counting040Snapshots = [];
    for (const unit of counting040SmokeCases) {
      progress("case:begin", { id: unit.id, completed: cases.length });
      counting040Snapshots.push(await withinDeadline(`case ${unit.id}`, 120_000, () =>
        runForge034035SmokeCase(page, nav, unit),
      ));
      cases.push(unit.id);
      progress("case:passed", { id: unit.id, completed: cases.length });
    }
    expect(cases).toHaveLength(116);
    expect(new Set(cases).size).toBe(116);
    expect(probabilityStatistics041SmokeCases).toHaveLength(2);
    const probabilityStatistics041Snapshots = [];
    for (const unit of probabilityStatistics041SmokeCases) {
      progress("case:begin", { id: unit.storedKey, completed: cases.length });
      probabilityStatistics041Snapshots.push(await withinDeadline(
        `case ${unit.storedKey}`, 120_000, () =>
          runForge034035SmokeCase(page, nav, unit),
      ));
      cases.push(unit.storedKey);
      progress("case:passed", { id: unit.storedKey, completed: cases.length });
    }
    expect(cases).toHaveLength(118);
    expect(new Set(cases).size).toBe(118);
    progress("original-source-questions:begin");
    const source024Original = await withinDeadline("six original OGM question images", 120_000, () => runSource024OriginalSmoke(page, nav));
    progress("original-source-questions:passed", { questions: source024Original.questionIds.length });
    const academyResult = await academy;
    if ("error" in academyResult) throw academyResult.error;
    const academyOffline = academyResult.chapters;
    progress("academy-offline:passed", { chapters: academyOffline.length });
    progress("final-navigation-and-mobile");
    await nav("Kopya Kağıtları");
    await expect(page.locator("main h1")).toBeVisible();
    await nav("Sınavlar");
    await expect(
      page.getByText("TYT karma denemesi", { exact: true }),
    ).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await nav("Ayarlar");
    await expect(
      page.getByRole("button", {
        name: "Güncellemeleri kontrol et",
        exact: true,
      }),
    ).toBeVisible();
    await expect
      .poll(
        () =>
          page.evaluate(() => {
            const sidebar = document.querySelector(".sidebar");
            const title = document.querySelector("main h1");
            if (!sidebar || !title) return false;
            const side = sidebar.getBoundingClientRect();
            const heading = title.getBoundingClientRect();
            return (
              sidebar.inert &&
              side.right <= 0.5 &&
              !document.querySelector(".menu-backdrop") &&
              heading.left >= 0 &&
              heading.right <= innerWidth &&
              document.documentElement.scrollWidth <= innerWidth
            );
          }),
        { timeout: 1500, intervals: [16, 32, 50] },
      )
      .toBe(true);
    await page.screenshot({
      path: path.join(evidence, "pages-mobile-offline.png"),
      fullPage: false,
    });
    expect(errors).toEqual([]);
    expect(missing.filter((p) => !p.endsWith("favicon.ico"))).toEqual([]);
    if (acceptanceClosed)
      throw new Error("Late completion after acceptance deadline");
    result = {
      status: "PASS",
      academyOffline,
      source024OriginalQuestionsOffline: source024Original,
      forge038039FamiliesOfflineHtmlStateAndReload: forge038039Snapshots.map((item) => item.id),
      counting040FamiliesOfflineHtmlStateAndReload: counting040Snapshots.map(({ id }) => id),
      probabilityStatistics041OfflineHtmlStateAndReload:
        probabilityStatistics041Snapshots.map(({ id }) => id),
      url: origin,
      worker,
      manifestStart: manifest.start_url,
      manifestScope: manifest.scope,
      firstUseOfflineFamilies: cases,
      modelChangesAndReload: "PASS",
      forge014FamiliesOfflineHtmlStateAndReload: forge014Snapshots.map(
        (item) => item.id,
      ),
      forge015FamiliesOfflineHtmlStateAndReload: forge015Snapshots.map(
        (item) => item.id,
      ),
      forge016FamiliesOfflineHtmlStateAndReload: forge016Snapshots.map(
        (item) => item.id,
      ),
      forge017FamiliesOfflineHtmlStateAndReload: forge017Snapshots.map(
        (item) => item.id,
      ),
      forge018FamiliesOfflineHtmlStateAndReload: forge018Snapshots.map(
        (item) => item.id,
      ),
      forge021FamiliesOfflineHtmlStateAndReload: forge021Snapshots.map(
        (item) => item.id,
      ),
      forge021ExplorationWithoutLearningCredit: "PASS",
      forge022FamiliesOfflineHtmlStateAndReload: forge022Snapshots.map(
        (item) => item.id,
      ),
      forge022ExplorationWithoutLearningCredit: "PASS",
      forge023FamiliesOfflineHtmlStateAndReload: forge023Snapshots.map(
        (item) => item.id,
      ),
      forge023ExplorationWithoutLearningCredit: "PASS",
      forge024FamiliesOfflineHtmlStateAndReload: forge024Snapshots.map(
        (item) => item.id,
      ),
      forge024ExplorationWithoutLearningCredit: "PASS",
      forge025FamiliesOfflineHtmlStateAndReload: forge025Snapshots.map(
        (item) => item.id,
      ),
      forge025ExplorationWithoutLearningCredit: "PASS",
      forge026FamiliesOfflineHtmlStateAndReload: forge026Snapshots.map(
        (item) => item.id,
      ),
      forge026ExplorationWithoutLearningCredit: "PASS",
      forge031FamiliesOfflineHtmlStateAndReload: forge031Snapshots.map(
        (item) => item.id,
      ),
      forge031ExplorationWithoutLearningCredit: "PASS",
      forge020FamiliesOfflineHtmlStateAndReload: forge020Snapshots.map(
        (item) => item.id,
      ),
      forge020ExplorationWithoutLearningCredit: "PASS",
      forge019FamiliesOfflineHtmlStateAndReload: forge019Snapshots.map(
        (item) => item.id,
      ),
      forge019ExplorationWithoutLearningCredit: "PASS",
      forge018ExplorationWithoutLearningCredit: "PASS",
      forge017ExplorationWithoutLearningCredit: "PASS",
      forge016ExplorationWithoutLearningCredit: "PASS",
      forge015ExplorationWithoutLearningCredit: "PASS",
      forge014ExplorationWithoutLearningCredit: "PASS",
      forge032FamiliesOfflineHtmlStateAndReload: forge032Snapshots.map(
        (item) => item.id,
      ),
      forge032ExplorationWithoutLearningCredit: "PASS",
      forge032NotesOfflineReload: "PASS",
      forge033FamiliesOfflineHtmlStateAndReload: forge033Snapshots.map(
        (item) => item.id,
      ),
      forge033ExplorationWithoutLearningCredit: "PASS",
      forge033NotesOfflineReload: "PASS",
      forge034035FamiliesOfflineHtmlStateAndReload: forge034035Snapshots.map(
        (item) => item.id,
      ),
      forge034035ExplorationWithoutLearningCredit: "PASS",
      forge034035NotesOfflineReload: "PASS",
      forge036037FamiliesOfflineHtmlStateAndReload: forge036037Snapshots.map((item) => item.id),
      forge036037ExplorationWithoutLearningCredit: "PASS",
      forge036037NotesOfflineReload: "PASS",
      questionFeedbackReload: "PASS",
      foundationQuestionRoutesOfflineReload: foundationRouteCases,
      navigation: "theory/cheatsheets/questions/exams/settings",
      rendererErrors: errors,
      missing,
    };
  });
  acceptanceClosed = true;
} catch (error) {
  acceptanceClosed = true;
  const failedStage = lastStage;
  progress("failure-evidence");
  result = {
    status: "FAIL",
    url: origin,
    error: String(error.stack || error),
    failedStage,
    rendererErrors: errors,
    cases,
    missing,
    diagnostics: pageDiagnostics,
    document: await withinDeadline("failure document snapshot", 3000, () =>
      page.evaluate(() => ({
        readyState: document.readyState,
        bodyHtml: document.body.innerHTML.slice(0, 5000),
        controlled: Boolean(navigator.serviceWorker.controller),
        scripts: [...document.scripts].map((s) => ({
          type: s.type,
          path: s.src ? new URL(s.src).pathname : "inline",
        })),
        resources: performance
          .getEntriesByType("resource")
          .slice(-20)
          .map((e) => ({
            path: new URL(e.name).pathname,
            duration: e.duration,
          })),
      })),
    ).catch((error) => ({ unavailable: String(error) })),
  };
  await withinDeadline("failure screenshot", 3000, () =>
    page.screenshot({
      path: path.join(evidence, "failure.png"),
      fullPage: false,
      timeout: 2500,
    }),
  ).catch(() => {});
  await fs.writeFile(
    path.join(evidence, "failure-dom.txt"),
    await withinDeadline("failure text", 3000, () =>
      page.locator("body").innerText({ timeout: 2500 }),
    ).catch((error) => `UNAVAILABLE: ${error}`),
  );
  console.error(JSON.stringify(result, null, 2));
  process.exitCode = 1;
} finally {
  let cleanupFailed = false;
  try {
    progress("cleanup:browser");
    await withinDeadline("browser cleanup", 10_000, () => browser.close());
  } catch (error) {
    cleanupFailed = true;
    result = {
      ...result,
      status: "FAIL",
      cleanupError: String(error),
      lastStage,
    };
    process.exitCode = 1;
  }
  try {
    if (server) {
      progress("cleanup:server");
      server.closeAllConnections?.();
      await withinDeadline(
        "server cleanup",
        3000,
        () =>
          new Promise((resolve, reject) =>
            server.close((error) => (error ? reject(error) : resolve())),
          ),
      );
    }
  } catch (error) {
    cleanupFailed = true;
    result = {
      ...result,
      status: "FAIL",
      serverCleanupError: String(error),
      lastStage,
    };
    process.exitCode = 1;
  }
  progress("final-result");
  // A cleanup failure also invalidates acceptance. Emit PASS only after cleanup.
  await withinDeadline("write final result", 3000, () =>
    fs.writeFile(
      path.join(evidence, "pages-result.json"),
      JSON.stringify(result, null, 2),
    ),
  );
  clearTimeout(hardStop);
  if (result.status === "PASS") console.log(JSON.stringify(result, null, 2));
  else {
    process.exitCode = 1;
    console.error(JSON.stringify(result, null, 2));
  }
  // Protocol cleanup failure cannot leave this node process waiting indefinitely.
  if (cleanupFailed) process.exit(1);
}
