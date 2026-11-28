import type { GuideSection, WorkedExample } from "./guides/types";

/*
 * TYT Coğrafya derinleştirmesi (0.234): doğa ve insan (dört ortam ve alt
 * dallar), büyük iklim tipleri, Türkiye iklimi, Dünya’nın tektonik oluşumu ve
 * iç kuvvetler. Kabul edilmiş rehber içeriği değişmez; tablo bölümü, iki özgün
 * çözümlü örnek ve bölüm çizimi görüntüleme katmanında eklenir. Sınıflamalar,
 * sıcaklık farkları, yağış payları, yükselti indirgemesi, taban yaşı, izostazi
 * ve göreli deniz seviyesi kodda hesaplanır; paragraflar, tablo hücreleri,
 * çizim okumaları ve Kopya Kâğıdı özetleri aynı verilerden üretilir.
 */

const guard = (ok: boolean, message: string) => {
  if (!ok) throw new Error(`depth234: ${message}`);
};

/** Türkçe ondalık virgül, binlik nokta, gerçek eksi işareti “−”. */
export const num234 = (x: number, digits = 1) => {
  const r = Number(x.toFixed(digits));
  const s = Math.abs(r).toLocaleString("tr-TR", { maximumFractionDigits: digits });
  return r < 0 && !Object.is(r, -0) ? `−${s}` : s;
};
const degC = (x: number, digits = 1) => `${num234(x, digits)} °C`;
const signedDegC = (x: number, digits = 1) => (x > 0 ? `+${num234(x, digits)} °C` : degC(x, digits));
const mmText = (x: number) => `${num234(x, 0)} mm`;
const mText = (x: number) => `${num234(x, 0)} m`;
const pctText = (x: number, digits = 1) => `%${num234(x, digits)}`;

/* ======================================================================
 * 1. Doğa ve insan — Coğrafyanın bölümleri: dört ortam, sekiz soru
 * ==================================================================== */

export type Sphere234 = "Litosfer" | "Atmosfer" | "Hidrosfer" | "Biyosfer" | "Beşerî";
export const SPHERES234: readonly Sphere234[] = ["Litosfer", "Atmosfer", "Hidrosfer", "Biyosfer", "Beşerî"];

export type MeasureFocus234 =
  | "yerSekli"
  | "iklimDuzen"
  | "suRejimi"
  | "canliDagilis"
  | "nufusHareket"
  | "yerlesmeBicim"
  | "ekonomikAg"
  | "sinirYetki";

export type GeoDivision234 = "Fiziki" | "Beşerî";
export type GeoBranch234 =
  | "Jeomorfoloji"
  | "Klimatoloji"
  | "Hidrografya"
  | "Biyocoğrafya"
  | "Nüfus coğrafyası"
  | "Yerleşme coğrafyası"
  | "Ekonomik coğrafya"
  | "Siyasi coğrafya";

export interface GeoInquirySpec234 {
  id: string;
  short: string;
  question: string;
  focus: MeasureFocus234;
  interacting: readonly Sphere234[];
  caution: string;
}

export interface GeoInquiryRow234 extends GeoInquirySpec234 {
  primarySphere: Sphere234;
  division: GeoDivision234;
  branch: GeoBranch234;
}

/** Araştırılan değişkene göre birincil ortam, ana bölüm ve öncelikli alt dalı seçer. */
export const classifyGeoInquiry234 = (focus: MeasureFocus234): { primarySphere: Sphere234; division: GeoDivision234; branch: GeoBranch234 } => {
  switch (focus) {
    case "yerSekli":
      return { primarySphere: "Litosfer", division: "Fiziki", branch: "Jeomorfoloji" };
    case "iklimDuzen":
      return { primarySphere: "Atmosfer", division: "Fiziki", branch: "Klimatoloji" };
    case "suRejimi":
      return { primarySphere: "Hidrosfer", division: "Fiziki", branch: "Hidrografya" };
    case "canliDagilis":
      return { primarySphere: "Biyosfer", division: "Fiziki", branch: "Biyocoğrafya" };
    case "nufusHareket":
      return { primarySphere: "Beşerî", division: "Beşerî", branch: "Nüfus coğrafyası" };
    case "yerlesmeBicim":
      return { primarySphere: "Beşerî", division: "Beşerî", branch: "Yerleşme coğrafyası" };
    case "ekonomikAg":
      return { primarySphere: "Beşerî", division: "Beşerî", branch: "Ekonomik coğrafya" };
    case "sinirYetki":
      return { primarySphere: "Beşerî", division: "Beşerî", branch: "Siyasi coğrafya" };
  }
};

const inquirySpecs234: readonly GeoInquirySpec234[] = [
  {
    id: "S1",
    short: "Yamaç aşınması",
    question: "Kıyı dağlarında vadi ve yamaçların aşınma biçimi",
    focus: "yerSekli",
    interacting: ["Atmosfer", "Hidrosfer"],
    caution: "Akarsu geçse de ölçülen değişken yer şeklinin oluşumudur.",
  },
  {
    id: "S2",
    short: "Yağış düzeni",
    question: "Havzanın otuz yıllık sıcaklık ve yağış düzeni",
    focus: "iklimDuzen",
    interacting: ["Litosfer", "Hidrosfer"],
    caution: "Tek günlük hava olayı değil, uzun dönem iklim örüntüsü ölçülür.",
  },
  {
    id: "S3",
    short: "Su düzeyi",
    question: "Göl düzeyi ve yer altı suyu beslenme değişimi",
    focus: "suRejimi",
    interacting: ["Atmosfer", "Litosfer"],
    caution: "Su sözcüğü tek başına yetmez; burada doğrudan su bilançosu ölçülür.",
  },
  {
    id: "S4",
    short: "Bitki dağılışı",
    question: "Yamaç boyunca bitki topluluklarının dağılışı",
    focus: "canliDagilis",
    interacting: ["Atmosfer", "Litosfer", "Hidrosfer"],
    caution: "İklim ve toprak etkili olsa da sorunun odağı canlı dağılışıdır.",
  },
  {
    id: "S5",
    short: "Mevsimlik göç",
    question: "Kıyı ovasında yaş yapısı ve mevsimlik tarım göçü",
    focus: "nufusHareket",
    interacting: ["Atmosfer", "Litosfer"],
    caution: "Tarım sözcüğü geçse de ölçülen değişken nüfus yapısı ve hareketidir.",
  },
  {
    id: "S6",
    short: "Konut biçimi",
    question: "Kıyı köylerinin kuruluş yeri ve konut malzemesi",
    focus: "yerlesmeBicim",
    interacting: ["Litosfer", "Atmosfer"],
    caution: "Nüfus sayısından ayrı olarak yerleşmenin konumu ve biçimi incelenir.",
  },
  {
    id: "S7",
    short: "Üretim ve ağ",
    question: "Seracılık üretimi ve ürünlerin pazara ulaşım ağı",
    focus: "ekonomikAg",
    interacting: ["Atmosfer", "Hidrosfer", "Litosfer"],
    caution: "Ulaşım ve tarım ilişkisi ekonomik coğrafya çatısında ele alınır.",
  },
  {
    id: "S8",
    short: "Sınır paylaşımı",
    question: "Sınır akarsuyunda geçiş noktaları ve yetki paylaşımı",
    focus: "sinirYetki",
    interacting: ["Hidrosfer", "Litosfer"],
    caution: "Akarsu geçse de sorulan ilişki sınır ve jeopolitik düzenlemedir.",
  },
];

export const geoInquiryRows234: readonly GeoInquiryRow234[] = inquirySpecs234.map((spec) => ({
  ...spec,
  ...classifyGeoInquiry234(spec.focus),
}));

const physInquiries = geoInquiryRows234.filter((r) => r.division === "Fiziki");
const humanInquiries = geoInquiryRows234.filter((r) => r.division === "Beşerî");
{
  guard(geoInquiryRows234.length === 8, "doğa-insan tablosu sekiz satır olmalı");
  guard(physInquiries.length === 4 && humanInquiries.length === 4, "dört fiziki ve dört beşerî alt dal dengeli olmalı");
  guard(new Set(geoInquiryRows234.map((r) => r.branch)).size === 8, "sekiz satır sekiz ayrı alt dalı temsil etmeli");
  guard(new Set(physInquiries.map((r) => r.primarySphere)).size === 4, "dört fiziki satır dört doğal ortamın tamamını kapsamalı");
  guard(
    geoInquiryRows234.every((r) => r.interacting.length >= 2 && !r.interacting.includes(r.primarySphere)),
    "her satırda birincil ortam dışında en az iki etkileşen ortam olmalı",
  );
}

const dogaInsanTable = {
  layout: "table" as const,
  headers: ["Araştırma sorusu", "Birincil ortam", "Etkileşen ortamlar", "Bölüm", "Öncelikli alt dal"],
  rows: geoInquiryRows234.map((r) => [r.question, r.primarySphere, r.interacting.join(", "), r.division, r.branch]),
};

export const dogaInsanSection234: GuideSection = {
  title: "Dört ortam, sekiz soru: değişkeni okuyarak alt dalı seç",
  paragraphs: [
    `Doğal ortam litosfer, atmosfer, hidrosfer ve biyosferden; beşerî ortam ise insanın yerleşme, nüfus, üretim ve yönetim ilişkilerinden oluşur. Tablodaki ${geoInquiryRows234.length} satırda hiçbir olay tek bir ortama kapanmaz: her birincil ortam en az iki başka ortamla etkileşir. Fiziki coğrafyanın dört satırı (${physInquiries.map((r) => r.branch.toLocaleLowerCase("tr-TR")).join(", ")}) dört doğal ortamı birer kez merkeze alırken, beşerî coğrafyanın dört satırı (${humanInquiries.map((r) => r.branch.toLocaleLowerCase("tr-TR")).join(", ")}) insan etkinliğini doğal zeminle birlikte ele alır.`,
    "Öncelikli alt dalı metindeki tek bir yer adı ya da nesne sözcüğü değil, araştırmacının doğrudan neyi ölçtüğü belirler. Örneğin sınır akarsuyundaki yetki paylaşımında akarsu geçse bile soru jeopolitik sınır ilişkisi kurduğu için siyasi coğrafya öne çıkar; mevsimlik tarım göçünde tarım geçse bile ölçülen değişken insan hareketi olduğu için nüfus coğrafyası seçilir.",
    "Dağılış, nedensellik ve karşılıklı ilgi ilkeleri bu seçimi ölçek denetimiyle tamamlar. Yerel bir köy veya vadi gözlemi tek başına bütün havzaya ya da ile genellenmez; bir müdahale incelenirken neden → değişen süreç → olası sonuç zinciri bütün etkileşen ortamlar boyunca izlenir.",
  ],
  table: dogaInsanTable,
  figureTitle: "Dört ortam, sekiz soru: değişkeni okuyarak alt dalı seç",
};

/** Örnek 1: delta ovasında üç araştırma sorusunun alt dal sınıflaması. */
export const deltaProbe234 = (
  [
    { key: "I", text: "devlet destekli projeyle liman ve demiryolu bağlantılarının ticaret hacmine etkisi", focus: "ekonomikAg" as const, trap: "devlet" },
    { key: "II", text: "taşkın sonrasında köylerin kuruluş yeri ve konut planındaki değişim", focus: "yerlesmeBicim" as const, trap: "taşkın" },
    { key: "III", text: "deltadaki yer altı suyu düzeyinin on yıllık değişimi", focus: "suRejimi" as const, trap: "delta" },
  ] as const
).map((item) => ({ ...item, ...classifyGeoInquiry234(item.focus) }));

/** Örnek 2: kıyı yamacında yol açma etkileşim zinciri. */
export const coastalChain234 = {
  links: [
    { sphere: "Beşerî" as Sphere234, role: "Yol açmak için bitki örtüsü kaldırılır." },
    { sphere: "Biyosfer" as Sphere234, role: "Kök tutuculuğu ve örtü koruması azalır." },
    { sphere: "Atmosfer" as Sphere234, role: "Kış yağışları korumasız yüzeye doğrudan düşer." },
    { sphere: "Hidrosfer" as Sphere234, role: "Yüzey akışı hızlanır ve aşındırma gücü artar." },
    { sphere: "Litosfer" as Sphere234, role: "Taşınan toprak ve kayaç malzemesi sığ koyu doldurur." },
  ] as const,
  violatedChecks: ["ölçek ve örneklem denetimi", "alternatif açıklamaları dışlamama"] as const,
};
{
  guard(deltaProbe234.map((d) => d.branch).join("|") === "Ekonomik coğrafya|Yerleşme coğrafyası|Hidrografya", "delta örneği üç ayrı alt dal vermeli");
  guard(new Set(coastalChain234.links.map((l) => l.sphere)).size === SPHERES234.length, "kıyı zinciri beş ortamın tamamını bağlamalı");
}

export const dogaInsanExamples234: WorkedExample[] = [
  {
    title: "Üç araştırma tek sözcükle ayrılmaz",
    prompt: `Bir kıyı delta ovasında üç ayrı çalışma yürütülüyor: I) ${deltaProbe234[0].text}; II) ${deltaProbe234[1].text}; III) ${deltaProbe234[2].text}. Her çalışma için öncelikli alt dalı ve coğrafya bölümünü belirle; metindeki “${deltaProbe234[0].trap}” veya “${deltaProbe234[1].trap}” sözcüklerinin neden tek başına alt dal seçtirmediğini açıkla.`,
    strategy: "Önce her maddede ölçülen değişkeni ayıkla; sonra değişkeni fiziki veya beşerî alt dalın temel çalışma alanıyla eşleştir.",
    steps: deltaProbe234.map((d) => ({
      label: `${d.key}. çalışma`,
      expression: `${d.division} → ${d.branch}`,
      explanation: `“${d.trap}” sözcüğü çeldirici olabilir; doğrudan ölçülen ilişki ${d.branch.toLocaleLowerCase("tr-TR")} kapsamındadır.`,
    })),
    answer: `I: ${deltaProbe234[0].branch} (${deltaProbe234[0].division}); II: ${deltaProbe234[1].branch} (${deltaProbe234[1].division}); III: ${deltaProbe234[2].branch} (${deltaProbe234[2].division}).`,
    check: "I’de ulaşım ağı ve ticaret hacmi ekonomik faaliyettir, devleti ilgilendirmesi siyasi coğrafya yapmaz; II’de taşkın tetikleyici olsa da incelenen konu yerleşme konumu ve konut biçimidir.",
    pitfall: "“Devlet” görünce siyasi coğrafya, “taşkın” görünce hidrografya seçerek sorunun asıl ölçtüğü değişkeni atlamak.",
  },
  {
    title: "Kıyı müdahalesinde etkileşim zinciri ve ölçek sınırı",
    prompt: "Bir kıyı havzasında bitki örtülü bir yamaç açılarak karayolu yapılıyor; kış yağışlarından sonra yamaçtan taşınan malzeme sığ koyu dolduruyor. Bu süreci dört doğal ortam ile beşerî ortam arasındaki zincirle sırala. Ayrıca “koydaki tek bir köyde balıkçılık geliri düştüğü için bütün ilin ekonomisi küçüldü” yargısının hangi iki kanıt denetimini ihlal ettiğini belirle.",
    strategy: "Müdahaleyi neden → değişen süreç → olası sonuç sırasıyla beş ortama yerleştir; ardından yerel verinin hangi ölçeğe kadar hüküm kurmaya izin verdiğini kontrol et.",
    steps: [
      {
        label: "Başlangıç",
        expression: `${coastalChain234.links[0].sphere} → ${coastalChain234.links[1].sphere}`,
        explanation: `${coastalChain234.links[0].role} ${coastalChain234.links[1].role}`,
      },
      {
        label: "Akış ve taşıma",
        expression: `${coastalChain234.links[2].sphere} → ${coastalChain234.links[3].sphere} → ${coastalChain234.links[4].sphere}`,
        explanation: `${coastalChain234.links[2].role} ${coastalChain234.links[3].role} ${coastalChain234.links[4].role}`,
      },
      {
        label: "Ölçek denetimi",
        expression: "Tek köy ≠ bütün il",
        explanation: `Tek köyün tek sektöründeki düşüş, ${coastalChain234.violatedChecks[0]} ve ${coastalChain234.violatedChecks[1]} kuralları gereği il ekonomisinin tamamına genellenemez.`,
      },
    ],
    answer: `Zincir ${coastalChain234.links.map((l) => l.sphere).join(" → ")} sırasıyla işler. İkinci yargı ${coastalChain234.violatedChecks.join(" ile ")} ilkelerini ihlal eder.`,
    check: "Beş ortamın tamamı (dört doğal ortam ve beşerî ortam) zincirde yer aldı; yerel gelir kaybı ise yalnızca o köyün balıkçılığıyla sınırlandırıldı.",
    pitfall: "Olayı yalnız litosfer aşınması saymak ya da tek köydeki kaybı bütün ilin toplam ekonomisine doğrudan taşımak.",
  },
];

/** doga-insan-cografya dersinin mevcut eki bulunduğundan bu ek ayrı dışa aktarılır. */
export const dogaInsanSupplement234 = {
  title: dogaInsanSection234.title,
  figureTitle: dogaInsanSection234.title,
  paragraphs: dogaInsanSection234.paragraphs,
  summary: `Dört doğal ortam (litosfer, atmosfer, hidrosfer, biyosfer) ve beşerî ortam etkileşir. Alt dalı metindeki tek sözcük değil ölçülen değişken belirler: fiziki (${physInquiries.map((r) => r.branch.toLocaleLowerCase("tr-TR")).join(", ")}) ve beşerî (${humanInquiries.map((r) => r.branch.toLocaleLowerCase("tr-TR")).join(", ")}). Yerel gözlem ölçek denetimi olmadan genellenmez.`,
  appendSection: true as const,
  table: dogaInsanTable,
  examples: dogaInsanExamples234,
};

/* ======================================================================
 * 2. Büyük iklim tipleri: sekiz temsilî istasyonda iklim kuralı
 * ==================================================================== */

export type SeasonKey234 = "Kış" | "İlkbahar" | "Yaz" | "Sonbahar";
export const SEASONS234: readonly SeasonKey234[] = ["Kış", "İlkbahar", "Yaz", "Sonbahar"];

export type ClimateClass234 =
  | "Ekvatoral"
  | "Savan"
  | "Çöl (sıcak temsilî)"
  | "Akdeniz"
  | "Ilıman okyanusal"
  | "Step (yarı kurak)"
  | "Sert karasal"
  | "Tundra"
  | "Kutup (buz örtülü)";

export interface ClimateInput234 {
  code: string;
  short: string;
  coldestC: number;
  warmestC: number;
  /** Kuzey Yarım Küre mevsim sırası: [Kış, İlkbahar, Yaz, Sonbahar] (mm). */
  rainMm: readonly [number, number, number, number];
  biomeHint: string;
}

export interface ClimateRow234 extends ClimateInput234 {
  annualRangeC: number;
  annualRainMm: number;
  minSeasonMm: number;
  maxSeasonMm: number;
  uniformity: number;
  summerSharePct: number;
  winterSharePct: number;
  dominantSeason: SeasonKey234 | "Yıl boyu düzenli";
  climate: ClimateClass234;
  family: "Sıcak" | "Ilıman" | "Soğuk";
  ruleSignal: string;
}

/**
 * Temsilî istasyon sınıflayıcısı (öğretici kural sırası):
 * 1) En sıcak ay < 0 °C → Kutup (buz örtülü)
 * 2) 0 °C ≤ en sıcak ay < 10 °C → Tundra
 * 3) Yıllık yağış < 250 mm → Çöl (sıcak temsilî)
 * 4) En soğuk ay ≥ 18 °C → mevsim oranı ≥ 0,65 ise Ekvatoral, değilse Savan
 * 5) En soğuk ay < 0 °C ve yıllık fark ≥ 25 °C → Sert karasal
 * 6) Ilıman kesim: yaz payı ≤ %12 ve kış payı ≥ %40 → Akdeniz; mevsim oranı ≥ 0,55 → Ilıman okyanusal; aksi hâlde Step.
 */
export const evaluateClimate234 = (inp: ClimateInput234): ClimateRow234 => {
  const annualRangeC = Number((inp.warmestC - inp.coldestC).toFixed(1));
  const annualRainMm = inp.rainMm[0] + inp.rainMm[1] + inp.rainMm[2] + inp.rainMm[3];
  const minSeasonMm = Math.min(...inp.rainMm);
  const maxSeasonMm = Math.max(...inp.rainMm);
  const uniformity = Number((minSeasonMm / maxSeasonMm).toFixed(2));
  const winterSharePct = Number(((inp.rainMm[0] / annualRainMm) * 100).toFixed(1));
  const summerSharePct = Number(((inp.rainMm[2] / annualRainMm) * 100).toFixed(1));
  const maxIdx = inp.rainMm.indexOf(maxSeasonMm);
  const dominantSeason: SeasonKey234 | "Yıl boyu düzenli" = uniformity >= 0.55 ? "Yıl boyu düzenli" : SEASONS234[maxIdx];

  let climate: ClimateClass234;
  let family: "Sıcak" | "Ilıman" | "Soğuk";
  let ruleSignal: string;

  if (inp.warmestC < 0) {
    climate = "Kutup (buz örtülü)";
    family = "Soğuk";
    ruleSignal = "En sıcak ay 0 °C altı · buz örtüsü";
  } else if (inp.warmestC < 10) {
    climate = "Tundra";
    family = "Soğuk";
    ruleSignal = "En sıcak ay 0–10 °C arası · kısa çözülme";
  } else if (annualRainMm < 250) {
    climate = "Çöl (sıcak temsilî)";
    family = "Sıcak";
    ruleSignal = "Yıllık yağış 250 mm altı · belirgin su yetersizliği";
  } else if (inp.coldestC >= 18) {
    family = "Sıcak";
    if (uniformity >= 0.65) {
      climate = "Ekvatoral";
      ruleSignal = "Yıl boyu sıcak, küçük fark, kurak dönem yok";
    } else {
      climate = "Savan";
      ruleSignal = "Yıl boyu sıcak · belirgin yaz yağışı ve kurak kış";
    }
  } else if (inp.coldestC < 0 && annualRangeC >= 25) {
    climate = "Sert karasal";
    family = "Ilıman";
    ruleSignal = "Çok soğuk kış, fark ≥ 25 °C, yaz yağışlı";
  } else if (summerSharePct <= 12 && winterSharePct >= 40) {
    climate = "Akdeniz";
    family = "Ilıman";
    ruleSignal = `Yaz kurak (${pctText(summerSharePct)}), kış ılık ve yağışlı (${pctText(winterSharePct)})`;
  } else if (uniformity >= 0.55) {
    climate = "Ilıman okyanusal";
    family = "Ilıman";
    ruleSignal = "Deniz etkisiyle ılıman fark, yıl boyu yağış";
  } else {
    climate = "Step (yarı kurak)";
    family = "Ilıman";
    ruleSignal = "Sınırlı yağış · ilkbahar yağışlı, yaz kurak";
  }

  return {
    ...inp,
    annualRangeC,
    annualRainMm,
    minSeasonMm,
    maxSeasonMm,
    uniformity,
    summerSharePct,
    winterSharePct,
    dominantSeason,
    climate,
    family,
    ruleSignal,
  };
};

/** Kuzey Yarım Küre için öğretim amaçlı sekiz temsilî istasyon (gerçek şehir normali değildir). */
const climateInputs234: readonly ClimateInput234[] = [
  { code: "T1", short: "Ekvatoral", coldestC: 25, warmestC: 27, rainMm: [540, 600, 520, 580], biomeHint: "tropikal yağmur ormanı" },
  { code: "T2", short: "Savan", coldestC: 21, warmestC: 28, rainMm: [30, 180, 760, 230], biomeHint: "uzun otlar ve seyrek ağaç" },
  { code: "T3", short: "Sıcak çöl", coldestC: 14, warmestC: 35, rainMm: [35, 20, 5, 20], biomeHint: "kurakçıl seyrek örtü" },
  { code: "T4", short: "Akdeniz", coldestC: 10, warmestC: 28, rainMm: [380, 160, 20, 190], biomeHint: "kızılçam ve maki" },
  { code: "T5", short: "Okyanusal", coldestC: 5, warmestC: 18, rainMm: [260, 210, 200, 290], biomeHint: "karışık orman" },
  { code: "T6", short: "Sert karasal", coldestC: -18, warmestC: 17, rainMm: [60, 110, 240, 110], biomeHint: "tayga ve çayır" },
  { code: "T7", short: "Tundra", coldestC: -22, warmestC: 6, rainMm: [25, 35, 115, 45], biomeHint: "yosun, liken ve cüce çalı" },
  { code: "T8", short: "Kutup", coldestC: -36, warmestC: -4, rainMm: [20, 25, 35, 20], biomeHint: "buz örtüsü" },
];

export const climateRows234: readonly ClimateRow234[] = climateInputs234.map(evaluateClimate234);
const clRow = (code: string) => climateRows234.find((r) => r.code === code)!;
{
  guard(climateRows234.length === 8, "iklim tablosu sekiz satır olmalı");
  guard(new Set(climateRows234.map((r) => r.climate)).size === 8, "sekiz temsilî istasyon sekiz ayrı iklim sınıfına düşmeli");
  guard(clRow("T1").climate === "Ekvatoral" && clRow("T2").climate === "Savan", "T1 Ekvatoral, T2 Savan olmalı");
  guard(clRow("T4").climate === "Akdeniz" && clRow("T5").climate === "Ilıman okyanusal", "T4 Akdeniz, T5 Okyanusal olmalı");
  guard(clRow("T6").climate === "Sert karasal" && clRow("T7").climate === "Tundra" && clRow("T8").climate === "Kutup (buz örtülü)", "soğuk eşikler doğru ayrılmalı");
  guard(clRow("T7").annualRainMm < 250 && clRow("T7").climate === "Tundra", "tundra az yağışlı olsa da sıcaklık eşiğiyle çölden ayrılmalı");
  guard(clRow("T1").annualRangeC < clRow("T5").annualRangeC && clRow("T5").annualRangeC < clRow("T6").annualRangeC, "ekvatoral < okyanusal < sert karasal fark sırası korunmalı");
}

const climateTable = {
  layout: "table" as const,
  headers: ["Temsilî istasyon", "En soğuk / en sıcak ay", "Yıllık fark", "Yıllık yağış", "Kural işareti"],
  rows: climateRows234.map((r) => [
    `${r.code} · ${r.climate}`,
    `${degC(r.coldestC, 0)} / ${degC(r.warmestC, 0)}`,
    degC(r.annualRangeC, 0),
    mmText(r.annualRainMm),
    r.ruleSignal,
  ]),
};

export const climateSection234: GuideSection = {
  title: "Sekiz temsilî istasyonda iklim kuralı: sıcaklık eşiği, fark ve yağış mevsimi",
  paragraphs: [
    "Tablodaki sekiz dizi Kuzey Yarım Küre için hazırlanmış özgün temsilî istasyonlardır; gerçek bir kentin ölçüm normali değildir. Klimograf okurken tek bir yıllık ortalama ya da tek bir toplam yağış sayısı yetmez: önce en sıcak ayın 0 °C ve 10 °C eşiklerine göre soğuk tipler ayrılır, sonra yıllık yağış toplamı, yıllık sıcaklık farkı (en sıcak ay − en soğuk ay) ve mevsimlik yağış dağılışı birlikte değerlendirilir.",
    `Aynı sıcaklık kuşağındaki tipleri yağışın zamanı ayırır. ${clRow("T1").code} (${clRow("T1").climate}) ile ${clRow("T2").code} (${clRow("T2").climate}) yıl boyu sıcaktır; fakat ${clRow("T1").code}’de en kurak mevsim bile ${mmText(clRow("T1").minSeasonMm)} iken ${clRow("T2").code}’de kış ${mmText(clRow("T2").rainMm[0])}’ye düşer. Benzer biçimde ${clRow("T4").code} (${clRow("T4").climate}) yazın yalnız ${mmText(clRow("T4").rainMm[2])} (${pctText(clRow("T4").summerSharePct)}) yağış alırken, ${clRow("T5").code} (${clRow("T5").climate}) yıl boyunca her mevsim ${mmText(clRow("T5").minSeasonMm)}–${mmText(clRow("T5").maxSeasonMm)} arası yağış alır.`,
    `Soğuk kış tek başına kutup anlamına gelmez: ${clRow("T6").code} (${clRow("T6").climate}) ${degC(clRow("T6").coldestC, 0)} kışına karşın ${degC(clRow("T6").warmestC, 0)} yazıyla 10 °C eşiğini aşar; ${clRow("T7").code} (${clRow("T7").climate}) ${degC(clRow("T7").warmestC, 0)} ile 0–10 °C aralığındadır; ${clRow("T8").code} (${clRow("T8").climate}) en sıcak ayda bile ${degC(clRow("T8").warmestC, 0)} ile sıfırın altındadır. Çöl satırında ise bütün çöllerin sıcak olmadığı, orta kuşak ve soğuk çöllerin de bulunduğu unutulmamalıdır.`,
  ],
  table: climateTable,
  figureTitle: "Sekiz temsilî istasyonda iklim kuralı: sıcaklık eşiği, fark ve yağış mevsimi",
};

/** Örnek 1: üç soğuk/karasal temsilî istasyonun eşik sırasıyla ayrımı. */
export const coldTrio234 = (
  [
    { code: "K", short: "K", coldestC: -16, warmestC: 16, rainMm: [55, 105, 220, 100] as const, biomeHint: "tayga" },
    { code: "L", short: "L", coldestC: -20, warmestC: 7, rainMm: [25, 35, 105, 45] as const, biomeHint: "tundra" },
    { code: "M", short: "M", coldestC: -30, warmestC: -2, rainMm: [20, 20, 30, 20] as const, biomeHint: "buz örtüsü" },
  ] as const
).map(evaluateClimate234);

/** Örnek 2: Güney Yarım Küre temsilî istasyonunda terslenen mevsimlerle Akdeniz örüntüsü. */
export const southMed234 = (() => {
  const janC = 26; // GYK yazı
  const julC = 11; // GYK kışı
  const decFebMm = 25; // GYK yazı (en kurak dönem)
  const marMayMm = 175;
  const junAugMm = 360; // GYK kışı (en yağışlı dönem)
  const sepNovMm = 160;
  // Mevsim eşlemesi: GYK kışı = Haz–Ağu, GYK yazı = Ara–Şub.
  const evaluated = evaluateClimate234({
    code: "G",
    short: "G",
    coldestC: julC,
    warmestC: janC,
    rainMm: [junAugMm, sepNovMm, decFebMm, marMayMm],
    biomeHint: "maki ve kızılçam benzeri çalılar",
  });
  return { janC, julC, decFebMm, marMayMm, junAugMm, sepNovMm, evaluated };
})();
{
  guard(coldTrio234.map((c) => c.climate).join("|") === "Sert karasal|Tundra|Kutup (buz örtülü)", "K, L, M üç farklı soğuk/karasal örüntü vermeli");
  guard(coldTrio234.map((c) => c.annualRangeC).join(",") === "32,27,28", "K, L, M yıllık sıcaklık farkları 32, 27, 28 olmalı");
  guard(southMed234.evaluated.annualRainMm === 720 && southMed234.evaluated.annualRangeC === 15, "GYK örneği 720 mm ve 15 °C fark vermeli");
  guard(southMed234.evaluated.climate === "Akdeniz" && southMed234.evaluated.summerSharePct === 3.5 && southMed234.evaluated.winterSharePct === 50, "GYK örneği Akdeniz örüntüsü vermeli");
}

export const climateExamples234: WorkedExample[] = [
  {
    title: "Üç temsilî istasyonu sıcaklık eşikleriyle ayır",
    prompt: `Kuzey Yarım Küre’de üç temsilî istasyon veriliyor: K’de en soğuk ay ${degC(coldTrio234[0].coldestC, 0)}, en sıcak ay ${degC(coldTrio234[0].warmestC, 0)}, yıllık yağış ${mmText(coldTrio234[0].annualRainMm)} (yaz ${mmText(coldTrio234[0].rainMm[2])}); L’de en soğuk ay ${degC(coldTrio234[1].coldestC, 0)}, en sıcak ay ${degC(coldTrio234[1].warmestC, 0)}, yıllık yağış ${mmText(coldTrio234[1].annualRainMm)}; M’de en soğuk ay ${degC(coldTrio234[2].coldestC, 0)}, en sıcak ay ${degC(coldTrio234[2].warmestC, 0)}, yıllık yağış ${mmText(coldTrio234[2].annualRainMm)}. Her istasyonun yıllık sıcaklık farkını hesapla ve tablodaki kurallarla uyumlu iklim örüntüsünü belirle.`,
    strategy: "Önce her istasyonda en sıcak aydan en soğuk ayı işaretine dikkat ederek çıkar; ardından en sıcak ayı 0 °C ve 10 °C eşikleriyle karşılaştır.",
    steps: coldTrio234.map((c) => ({
      label: `${c.code} istasyonu`,
      expression: `${num234(c.warmestC, 0)} − (${num234(c.coldestC, 0)}) = ${degC(c.annualRangeC, 0)}`,
      explanation: `En sıcak ay ${degC(c.warmestC, 0)}: ${c.ruleSignal} → ${c.climate} örüntüsüyle uyumlu.`,
    })),
    answer: `Yıllık farklar K ${degC(coldTrio234[0].annualRangeC, 0)}, L ${degC(coldTrio234[1].annualRangeC, 0)}, M ${degC(coldTrio234[2].annualRangeC, 0)}. Uyumlu örüntüler: K ${coldTrio234[0].climate.toLocaleLowerCase("tr-TR")}, L ${coldTrio234[1].climate.toLocaleLowerCase("tr-TR")}, M ${coldTrio234[2].climate.toLocaleLowerCase("tr-TR")}.`,
    check: `L’nin yıllık yağışı ${mmText(coldTrio234[1].annualRainMm)} olup 250 mm altındadır; ancak en sıcak ay ${degC(coldTrio234[1].warmestC, 0)} (0–10 °C) olduğu için sıcak çöl değil tundra örüntüsüyle uyumludur.`,
    pitfall: "Kış sıcaklığı sıfırın altında olan her istasyona kutup demek ya da negatif sayıyı çıkarırken işaret hatası yapmak.",
  },
  {
    title: "Terslenen mevsimde yaz kuraklığını ve payı hesapla",
    prompt: `Bir temsilî istasyonda en sıcak ay Ocak ${degC(southMed234.janC, 0)}, en soğuk ay Temmuz ${degC(southMed234.julC, 0)}’dir. Üç aylık yağışlar Aralık–Şubat ${mmText(southMed234.decFebMm)}, Mart–Mayıs ${mmText(southMed234.marMayMm)}, Haziran–Ağustos ${mmText(southMed234.junAugMm)}, Eylül–Kasım ${mmText(southMed234.sepNovMm)}’dir. Yıllık sıcaklık farkını, yıllık toplam yağışı, en sıcak dönemin yağış payını ve bu örüntünün hangi yarımküredeki hangi iklimle uyumlu olduğunu bul.`,
    strategy: "Önce sıcak aylardan yarımküreyi belirle, sonra mevsim adlarını o yarımküreye göre eşleştirip toplam yağış ve dönem paylarını hesapla.",
    steps: [
      {
        label: "Yarımküre ve fark",
        expression: `${southMed234.janC} − ${southMed234.julC} = ${degC(southMed234.evaluated.annualRangeC, 0)}`,
        explanation: "En sıcak ay Ocak, en soğuk ay Temmuz olduğundan veriler Güney Yarım Küre’yi destekler; Aralık–Şubat yaz, Haziran–Ağustos kıştır.",
      },
      {
        label: "Toplam yağış",
        expression: `${southMed234.decFebMm} + ${southMed234.marMayMm} + ${southMed234.junAugMm} + ${southMed234.sepNovMm} = ${mmText(southMed234.evaluated.annualRainMm)}`,
        explanation: "Dört üç aylık toplam toplanarak yıllık yağış bulunur.",
      },
      {
        label: "Dönem payları",
        expression: `Yaz: ${southMed234.decFebMm} ÷ ${southMed234.evaluated.annualRainMm} ≈ ${pctText(southMed234.evaluated.summerSharePct)}; kış: ${southMed234.junAugMm} ÷ ${southMed234.evaluated.annualRainMm} = ${pctText(southMed234.evaluated.winterSharePct)}`,
        explanation: "Sıcak dönem belirgin kurak, ılık serin dönem yağışlıdır; bu dağılış Akdeniz örüntüsüyle uyumludur.",
      },
    ],
    answer: `Yıllık fark ${degC(southMed234.evaluated.annualRangeC, 0)}, yıllık yağış ${mmText(southMed234.evaluated.annualRainMm)}, sıcak dönem payı yaklaşık ${pctText(southMed234.evaluated.summerSharePct)}. Güney Yarım Küre’de Akdeniz iklimi örüntüsüyle uyumludur.`,
    check: `Serin dönem yağışı (${mmText(southMed234.junAugMm)}) sıcak dönem yağışının (${mmText(southMed234.decFebMm)}) ${num234(southMed234.junAugMm / southMed234.decFebMm, 1)} katıdır ve en soğuk ay 0 °C’nin belirgin biçimde üstündedir.`,
    pitfall: "Haziran–Ağustos aylarını otomatik yaz sanıp “yaz yağışlı iklim” sonucuna atlamak.",
  },
];

export const climateSupplement234 = {
  title: climateSection234.title,
  figureTitle: climateSection234.title,
  paragraphs: climateSection234.paragraphs,
  summary: `İklim sınıflamasında önce en sıcak ay eşiklerini (0 °C altı kutup, 0–10 °C tundra), sonra yıllık yağış toplamını (< 250 mm çöl), yıllık farkı ve yağış mevsimini birlikte oku. Temsilî diziler: ${clRow("T1").climate} (fark ${degC(clRow("T1").annualRangeC, 0)}), ${clRow("T4").climate} (yaz payı ${pctText(clRow("T4").summerSharePct)}), ${clRow("T6").climate} (fark ${degC(clRow("T6").annualRangeC, 0)}).`,
  appendSection: true as const,
  table: climateTable,
  examples: climateExamples234,
};

/* ======================================================================
 * 3. Türkiye iklimi: altı temsilî profilde yükselti indirgemesi ve etkenler
 * ==================================================================== */

/** Okul sorularında kullanılan ideal düşey sıcaklık oranı: −0,5 °C / 100 m (200 m’de 1 °C). */
export const lapsePer100m234 = 0.5;
export const elevationDeltaC234 = (elevationM: number) => Number(((elevationM / 100) * lapsePer100m234).toFixed(1));
export const reducedTempC234 = (actualC: number, elevationM: number) => Number((actualC + elevationDeltaC234(elevationM)).toFixed(1));
export const summitTempC234 = (baseC: number, riseM: number) => Number((baseC - elevationDeltaC234(riseM)).toFixed(1));

export interface TurkeyProfileInput234 {
  code: string;
  name: string;
  short: string;
  elevationM: number;
  actualMeanC: number;
  annualRangeC: number;
  wetPeak: string;
  driver: string;
}

export interface TurkeyProfileRow234 extends TurkeyProfileInput234 {
  elevDeltaC: number;
  reducedMeanC: number;
}

/** Öğretim amaçlı altı temsilî Türkiye iklim profili (gerçek il ölçümü değildir). */
const turkeyProfileInputs234: readonly TurkeyProfileInput234[] = [
  {
    code: "P1",
    name: "Karadeniz kıyısı (temsilî)",
    short: "Karadeniz kıyı",
    elevationM: 0,
    actualMeanC: 14,
    annualRangeC: 16,
    wetPeak: "Sonbahar–kış (her mevsim)",
    driver: "Denizellik ve kıyıya paralel dağda yamaç yağışı",
  },
  {
    code: "P2",
    name: "Akdeniz–Ege kıyısı (temsilî)",
    short: "Akdeniz kıyı",
    elevationM: 0,
    actualMeanC: 18,
    annualRangeC: 18,
    wetPeak: "Kış (yaz belirgin kurak)",
    driver: "Enlem, denizellik ve yazın Asor etkisi",
  },
  {
    code: "P3",
    name: "Marmara geçişi (temsilî)",
    short: "Marmara geçiş",
    elevationM: 100,
    actualMeanC: 14.5,
    annualRangeC: 19,
    wetPeak: "Kış–sonbahar (geçiş)",
    driver: "İki deniz arası geçiş ve gezici cepheler",
  },
  {
    code: "P4",
    name: "İç Anadolu platosu (temsilî)",
    short: "İç Anadolu",
    elevationM: 1000,
    actualMeanC: 11,
    annualRangeC: 24,
    wetPeak: "İlkbahar (kırkikindi)",
    driver: "Karasallık, dağların yağış gölgesi ve yükselim",
  },
  {
    code: "P5",
    name: "Güneydoğu düzlüğü (temsilî)",
    short: "Güneydoğu",
    elevationM: 600,
    actualMeanC: 17,
    annualRangeC: 27,
    wetPeak: "Kış (yaz çok sıcak ve kurak)",
    driver: "Güney enlem, karasallık ve yazın Basra etkisi",
  },
  {
    code: "P6",
    name: "Kuzeydoğu yüksekleri (temsilî)",
    short: "Kuzeydoğu yük.",
    elevationM: 1800,
    actualMeanC: 5,
    annualRangeC: 30,
    wetPeak: "Yaz başı (serin yaz)",
    driver: "Yüksek yükselti, karasallık ve Sibirya soğuğu",
  },
];

export const turkeyProfiles234: readonly TurkeyProfileRow234[] = turkeyProfileInputs234.map((p) => {
  const elevDeltaC = elevationDeltaC234(p.elevationM);
  return { ...p, elevDeltaC, reducedMeanC: reducedTempC234(p.actualMeanC, p.elevationM) };
});
const trProf = (code: string) => turkeyProfiles234.find((p) => p.code === code)!;

/** Türkiye çevresindeki yerel rüzgârların geldiği yön ve genel ısıl eğilimi. */
export const localWinds234 = {
  poyraz: { name: "Poyraz", from: "kuzeydoğu", sector: "kuzeyli", thermal: "genellikle serinletir", windward: "kuzeye bakan" },
  yildiz: { name: "Yıldız", from: "kuzey", sector: "kuzeyli", thermal: "genellikle serinletir", windward: "kuzeye bakan" },
  karayel: { name: "Karayel", from: "kuzeybatı", sector: "kuzeyli", thermal: "genellikle serinletir", windward: "kuzeybatıya bakan" },
  lodos: { name: "Lodos", from: "güneybatı", sector: "güneyli", thermal: "genellikle ısıtır", windward: "güneybatıya bakan" },
  kible: { name: "Kıble", from: "güney", sector: "güneyli", thermal: "genellikle ısıtır", windward: "güneye bakan" },
  kesisleme: { name: "Keşişleme", from: "güneydoğu", sector: "güneyli", thermal: "genellikle ısıtır", windward: "güneydoğuya bakan" },
} as const;

{
  guard(turkeyProfiles234.length === 6, "Türkiye iklimi tablosu altı satır olmalı");
  guard(trProf("P1").reducedMeanC === trProf("P6").reducedMeanC, "P1 ve P6 indirgenmiş ortalaması eşit olmalı (14 °C)");
  guard(trProf("P1").actualMeanC - trProf("P6").actualMeanC === trProf("P6").elevDeltaC, "P1–P6 gerçek farkı yükselti payına eşit olmalı");
  guard(trProf("P4").wetPeak.includes("İlkbahar") && trProf("P5").wetPeak.includes("Kış") && trProf("P6").wetPeak.includes("Yaz başı"), "üç iç alanın yağış tepesi farklı olmalı");
  guard(trProf("P1").annualRangeC < trProf("P4").annualRangeC && trProf("P4").annualRangeC < trProf("P6").annualRangeC, "kıyıdan yüksek karasala yıllık fark artmalı");
}

const turkeyClimateTable = {
  layout: "table" as const,
  headers: ["Temsilî profil", "Yükselti", "Gerçek ort.", "İndirgenmiş (+0,5 °C/100 m)", "Yıllık fark ve yağış tepesi"],
  rows: turkeyProfiles234.map((p) => [
    p.name,
    mText(p.elevationM),
    degC(p.actualMeanC),
    `${degC(p.reducedMeanC)} (${signedDegC(p.elevDeltaC)})`,
    `${degC(p.annualRangeC, 0)} · ${p.wetPeak}`,
  ]),
};

export const turkeyClimateSection234: GuideSection = {
  title: "Altı temsilî profilde yükselti indirgemesi ve Türkiye iklim etkenleri",
  paragraphs: [
    `Okul sorularında yükselti ile sıcaklık ilişkisi çoğu kez her 100 m’de −0,5 °C (yani 200 m’de 1 °C) azalma olarak idealize edilir. Gerçek sıcaklığa yükselti payı (+0,5 °C × yükselti ÷ 100 m) eklendiğinde deniz seviyesine indirgenmiş sıcaklık elde edilir. Tablodaki altı dizi öğretim amaçlı temsilî istasyonlardır; gerçek bir kentin ölçüm normali değildir. Bu model terselme ve farklı hava kütlelerinin bulunmadığı ideal sütun varsayımına dayanır.`,
    `Yükselti ile denizellik etkisini ayırmak için ${trProf("P1").name} ile ${trProf("P6").name} satırlarını karşılaştır: gerçek yıllık ortalama ${degC(trProf("P1").actualMeanC, 0)}’den ${degC(trProf("P6").actualMeanC, 0)}’ye ${degC(trProf("P1").actualMeanC - trProf("P6").actualMeanC, 0)} düşer; ancak ${mText(trProf("P6").elevationM)} yükselti için +${degC(trProf("P6").elevDeltaC, 0)} eklendiğinde ikisinin indirgenmiş ortalaması ${degC(trProf("P6").reducedMeanC, 0)}’de buluşur. Buna karşılık yıllık sıcaklık farkı kıyıda ${degC(trProf("P1").annualRangeC, 0)}, yüksek karasal alanda ${degC(trProf("P6").annualRangeC, 0)}’dir: karasallık ve dağların deniz etkisini sınırlaması mevsimlik salınımı büyütür.`,
    `Tablo iç alanların tek bir karasal kalıba sığmadığını da gösterir: ${trProf("P4").short} ilkbahar (kırkikindi), ${trProf("P5").short} kış yağışlı ve çok sıcak yazlı, ${trProf("P6").short} ise yaz başı yağışlı ve serin yazlıdır. Kıyılarda ise Kuzey Anadolu ve Toros dağlarının kıyıya büyük ölçüde paralel uzanışı yamaç yağışını ve iç kesimdeki yağış gölgesini güçlendirirken, Batı Anadolu’daki daha dik uzanış deniz etkisinin vadilerden içeri sokulmasını kolaylaştırır.`,
  ],
  table: turkeyClimateTable,
  figureTitle: "Altı temsilî profilde yükselti indirgemesi ve Türkiye iklim etkenleri",
};

/** Örnek 1: P1 ile P6 arasında gerçek ve indirgenmiş sıcaklık ayrımı. */
export const turkeyLapseExample234 = (() => {
  const coast = trProf("P1");
  const highland = trProf("P6");
  const actualDiff = Number((coast.actualMeanC - highland.actualMeanC).toFixed(1));
  const reducedDiff = Number((coast.reducedMeanC - highland.reducedMeanC).toFixed(1));
  return { coast, highland, actualDiff, reducedDiff };
})();

/** Örnek 2: kıyı dağında yükselen nemli hava, kıble ve poyraz karşılaştırması. */
export const mountainWindExample234 = (() => {
  const seaC = 18;
  const passM = 1600;
  const dropC = elevationDeltaC234(passM);
  const passC = summitTempC234(seaC, passM);
  return { seaC, passM, dropC, passC, southWind: localWinds234.kible, northWind: localWinds234.poyraz };
})();
{
  guard(turkeyLapseExample234.actualDiff === 9 && turkeyLapseExample234.reducedDiff === 0, "kıyı ve yüksek alan indirgenmiş farkı 0 °C olmalı");
  guard(mountainWindExample234.dropC === 8 && mountainWindExample234.passC === 10, "1.600 m geçit sıcaklığı 10 °C olmalı");
}

export const turkeyClimateExamples234: WorkedExample[] = [
  {
    title: "Gerçek sıcaklık farkının ne kadarı yükseltiden gelir?",
    prompt: `Yaklaşık aynı enlemde iki temsilî istasyondan A kıyıda (${mText(turkeyLapseExample234.coast.elevationM)}) olup yıllık ortalama sıcaklığı ${degC(turkeyLapseExample234.coast.actualMeanC, 0)} ve yıllık farkı ${degC(turkeyLapseExample234.coast.annualRangeC, 0)}; B yüksek iç alanda (${mText(turkeyLapseExample234.highland.elevationM)}) olup yıllık ortalama sıcaklığı ${degC(turkeyLapseExample234.highland.actualMeanC, 0)} ve yıllık farkı ${degC(turkeyLapseExample234.highland.annualRangeC, 0)}’dir. İdeal modelde her 100 m’de 0,5 °C (200 m’de 1 °C) azalma kabul ediliyor. B’nin indirgenmiş sıcaklığını bul; iki istasyonun gerçek farkıyla indirgenmiş farkını karşılaştır ve yıllık farkın B’de neden daha büyük olduğunu açıkla.`,
    strategy: "Önce B’nin yükseltisini 100 m’ye bölüp 0,5 °C ile çarparak yükselti payını bul; sonra gerçek sıcaklığa ekleyip A ile karşılaştır.",
    steps: [
      {
        label: "Yükselti payı",
        expression: `(${num234(turkeyLapseExample234.highland.elevationM, 0)} ÷ 100) × 0,5 = ${degC(turkeyLapseExample234.highland.elevDeltaC, 0)}`,
        explanation: "İdeal sütun modelinde 1.800 m yükselti yıllık ortalamayı 9 °C düşürür.",
      },
      {
        label: "İndirgenmiş",
        expression: `${num234(turkeyLapseExample234.highland.actualMeanC, 0)} + ${num234(turkeyLapseExample234.highland.elevDeltaC, 0)} = ${degC(turkeyLapseExample234.highland.reducedMeanC, 0)}`,
        explanation: `A (${mText(0)}) zaten ${degC(turkeyLapseExample234.coast.reducedMeanC, 0)}’dir; indirgenmiş fark ${degC(turkeyLapseExample234.reducedDiff, 0)} çıkar.`,
      },
      {
        label: "Karasallık farkı",
        expression: `Yıllık fark: ${degC(turkeyLapseExample234.highland.annualRangeC, 0)} > ${degC(turkeyLapseExample234.coast.annualRangeC, 0)}`,
        explanation: "Deniz etkisinden uzaklaşma ve kıyı dağlarının engeli B’de yaz–kış salınımını büyütür; bu tek başına yükselti oranı değildir.",
      },
    ],
    answer: `B’nin indirgenmiş sıcaklığı ${degC(turkeyLapseExample234.highland.reducedMeanC, 0)}’dir. Gerçek fark ${degC(turkeyLapseExample234.actualDiff, 0)} iken indirgenmiş fark ${degC(turkeyLapseExample234.reducedDiff, 0)}’dir; B’deki daha büyük yıllık fark karasallık ve deniz etkisinin sınırlanmasıyla ilişkilidir.`,
    check: `Aynı oran 200 m’de 1 °C biçiminde yazılırsa ${num234(turkeyLapseExample234.highland.elevationM, 0)} ÷ 200 = 9 basamak → 9 °C; sonuç değişmez.`,
    pitfall: "İndirgeme yaparken yükselti payını gerçek sıcaklıktan çıkarmak ya da bu ideal oranı terselme bulunan her güne kesin ölçüm gibi uygulamak.",
  },
  {
    title: "Dağ yamacında yükselen nemli hava ve yerel rüzgâr yönü",
    prompt: `Deniz seviyesinde (${mText(0)}) ${degC(mountainWindExample234.seaC, 0)} olan nemli bir hava kütlesi doğu–batı uzanışlı kıyı dağına ${mountainWindExample234.southWind.from}den (${mountainWindExample234.southWind.name.toLocaleLowerCase("tr-TR")}) yaklaşıp ${mText(mountainWindExample234.passM)}’deki geçide yükseliyor. İdeal modelde her 100 m’de 0,5 °C soğuma kabul ediliyor. Geçitteki model sıcaklığı kaç °C olur? Yamaç yağışı hangi yamaçta daha olasıdır? Aynı rüzgâr ${mountainWindExample234.northWind.from}dan (${mountainWindExample234.northWind.name.toLocaleLowerCase("tr-TR")}) gelseydi genel sıcaklık eğilimi ve rüzgâr önü yamaç nasıl değişirdi?`,
    strategy: "Önce ideal düşey soğumayı hesapla; sonra rüzgâr adının geldiği yönü gösterdiğini kullanarak rüzgâr önü yamacı ve kuzeyli/güneyli etkiyi belirle.",
    steps: [
      {
        label: "Soğuma",
        expression: `(${num234(mountainWindExample234.passM, 0)} ÷ 100) × 0,5 = ${degC(mountainWindExample234.dropC, 0)}`,
        explanation: "1.600 m yükselişte ideal model 8 °C soğuma verir.",
      },
      {
        label: "Geçit sıcaklığı",
        expression: `${mountainWindExample234.seaC} − ${mountainWindExample234.dropC} = ${degC(mountainWindExample234.passC, 0)}`,
        explanation: "Geçitteki ideal model sıcaklığı 10 °C’dir.",
      },
      {
        label: "Kıble ve Poyraz",
        expression: `${mountainWindExample234.southWind.name} (${mountainWindExample234.southWind.from}) → ${mountainWindExample234.southWind.windward} yamaç; ${mountainWindExample234.northWind.name} (${mountainWindExample234.northWind.from}) → ${mountainWindExample234.northWind.windward} yamaç`,
        explanation: `${mountainWindExample234.southWind.name} güneyli akım olup ${mountainWindExample234.southWind.thermal}; ${mountainWindExample234.northWind.name} kuzeyli akım olup ${mountainWindExample234.northWind.thermal}.`,
      },
    ],
    answer: `Geçitte model sıcaklığı ${degC(mountainWindExample234.passC, 0)}’dir; ilk yamaç yağışı rüzgâr önü olan ${mountainWindExample234.southWind.windward} yamaçta daha olasıdır. ${mountainWindExample234.northWind.name} eserse akım ${mountainWindExample234.northWind.thermal} ve rüzgâr önü yamaç ${mountainWindExample234.northWind.windward} yamaç olur.`,
    check: "Yamaç yağışı bakı (Güneş ışını) ile değil, nemli havanın dağa çarptığı rüzgâr önü yamaçla belirlenir; rüzgâr adı geldiği yönü söyler.",
    pitfall: "Güneye bakan yamacın bakı nedeniyle her zaman daha yağışlı olduğunu sanmak ya da rüzgâr adını varış yönü gibi okumak.",
  },
];

export const turkeyClimateSupplement234 = {
  title: turkeyClimateSection234.title,
  figureTitle: turkeyClimateSection234.title,
  paragraphs: turkeyClimateSection234.paragraphs,
  summary: `İdeal okul oranı: her 100 m’de −0,5 °C (200 m’de 1 °C). İndirgenmiş sıcaklık = gerçek + (yükselti ÷ 100) × 0,5. Temsilî profillerde ${trProf("P1").short} (${degC(trProf("P1").actualMeanC, 0)}) ile ${trProf("P6").short} (${mText(trProf("P6").elevationM)}, ${degC(trProf("P6").actualMeanC, 0)}) aynı ${degC(trProf("P6").reducedMeanC, 0)} indirgenmiş ortalamayı verir. İç alanlarda yağış tepesi ayrışır: ilkbahar, kış, yaz başı.`,
  appendSection: true as const,
  table: turkeyClimateTable,
  examples: turkeyClimateExamples234,
};

/* ======================================================================
 * 4. Dünya’nın tektonik oluşumu: altı levha sınırı kuralı ve taban yaşı
 * ==================================================================== */

export type BoundaryMotion234 = "Uzaklaşan" | "Yakınlaşan" | "Yanal (transform)";
export type LithoPair234 = "Okyanusal – Okyanusal" | "Kıtasal – Kıtasal" | "Okyanusal – Kıtasal" | "Yatay kayan iki levha";

export interface BoundarySpec234 {
  id: string;
  short: string;
  motion: BoundaryMotion234;
  pair: LithoPair234;
}

export interface BoundaryRow234 extends BoundarySpec234 {
  subduction: boolean;
  newOceanCrust: boolean;
  crustBudget: string;
  landform: string;
  processSign: string;
}

/** Hareket yönü ve karşılaşan litosfer ikilisinden sınır sonucunu kurala göre üretir. */
export const evaluateBoundary234 = (spec: BoundarySpec234): BoundaryRow234 => {
  if (spec.motion === "Uzaklaşan" && spec.pair === "Okyanusal – Okyanusal") {
    return {
      ...spec,
      subduction: false,
      newOceanCrust: true,
      crustBudget: "Yeni okyanus kabuğu üretilir",
      landform: "Okyanus ortası sırtı",
      processSign: "Sırttan uzaklaştıkça yaşlanan taban, sığ deprem",
    };
  }
  if (spec.motion === "Uzaklaşan" && spec.pair === "Kıtasal – Kıtasal") {
    return {
      ...spec,
      subduction: false,
      newOceanCrust: false,
      crustBudget: "Kıtasal kabuk incelir ve yarılır",
      landform: "Rift vadisi",
      processSign: "Gerilme fayları, sığ deprem ve volkanizma",
    };
  }
  if (spec.motion === "Yakınlaşan" && spec.pair === "Okyanusal – Kıtasal") {
    return {
      ...spec,
      subduction: true,
      newOceanCrust: false,
      crustBudget: "Yoğun okyanusal litosfer dalar",
      landform: "Hendek ve karada volkan yayı",
      processSign: "Derinleşen depremler, kıyı dağ kuşağı",
    };
  }
  if (spec.motion === "Yakınlaşan" && spec.pair === "Okyanusal – Okyanusal") {
    return {
      ...spec,
      subduction: true,
      newOceanCrust: false,
      crustBudget: "Okyanusal litosferlerden biri dalar",
      landform: "Derin hendek ve ada yayı",
      processSign: "Derinleşen depremler, okyanus içi volkan yayı",
    };
  }
  if (spec.motion === "Yakınlaşan" && spec.pair === "Kıtasal – Kıtasal") {
    return {
      ...spec,
      subduction: false,
      newOceanCrust: false,
      crustBudget: "Kabuk kısalır ve kalınlaşır",
      landform: "Yüksek dağ kuşağı",
      processSign: "Tipik hendek beklenmez; şiddetli sıkışma ve deprem",
    };
  }
  return {
    ...spec,
    subduction: false,
    newOceanCrust: false,
    crustBudget: "Yeni kabuk üretimi veya dalma yok",
    landform: "Doğrultu atımlı fay hattı",
    processSign: "Yatay gerilim boşalması, sığ–orta deprem",
  };
};

const boundarySpecs234: readonly BoundarySpec234[] = [
  { id: "B1", short: "Okyanus sırtı", motion: "Uzaklaşan", pair: "Okyanusal – Okyanusal" },
  { id: "B2", short: "Kıtasal rift", motion: "Uzaklaşan", pair: "Kıtasal – Kıtasal" },
  { id: "B3", short: "Okyanus–kıta", motion: "Yakınlaşan", pair: "Okyanusal – Kıtasal" },
  { id: "B4", short: "Okyanus–okyanus", motion: "Yakınlaşan", pair: "Okyanusal – Okyanusal" },
  { id: "B5", short: "Kıta–kıta", motion: "Yakınlaşan", pair: "Kıtasal – Kıtasal" },
  { id: "B6", short: "Yanal sınır", motion: "Yanal (transform)", pair: "Yatay kayan iki levha" },
];

export const boundaryRows234: readonly BoundaryRow234[] = boundarySpecs234.map(evaluateBoundary234);

/** Yaklaşık küresel ortalama yer katmanları (toplam 6.371 km; kabuk payını ölçek uyarısıyla göstermek için). */
export const earthShells234 = [
  { name: "Kabuk (kıtasal ort.)", thicknessKm: 35, state: "katı" },
  { name: "Manto", thicknessKm: 2855, state: "büyük ölçüde katı" },
  { name: "Dış çekirdek", thicknessKm: 2260, state: "sıvı" },
  { name: "İç çekirdek", thicknessKm: 1221, state: "katı" },
] as const;
export const earthRadiusKm234 = earthShells234.reduce((s, sh) => s + sh.thicknessKm, 0);
export const crustRadialPct234 = Number(((earthShells234[0].thicknessKm / earthRadiusKm234) * 100).toFixed(2));

/** Sabit yarı yayılma hızında okyanus tabanı yaşı: yaş (milyon yıl) = d (km) / (10 · v_yarı (cm/yıl)). */
export const seafloorAgeMyr234 = (distanceKm: number, halfRateCmYr: number) => Number((distanceKm / (10 * halfRateCmYr)).toFixed(2));

{
  guard(boundaryRows234.length === 6, "levha sınırı tablosu altı satır olmalı");
  guard(boundaryRows234.filter((r) => r.subduction).length === 2, "yalnız iki yakınlaşma sınırında dalma-batma olmalı");
  guard(boundaryRows234.filter((r) => r.newOceanCrust).length === 1, "yalnız okyanus sırtında yeni okyanus kabuğu üretilmeli");
  guard(earthRadiusKm234 === 6371, "yer yarıçapı 6.371 km’ye tamamlanmalı");
  guard(crustRadialPct234 < 1, "kabuk gerçek yarıçapın yüzde birinden küçük olmalı");
  guard(seafloorAgeMyr234(120, 2) === 6, "dersteki 120 km ve 2 cm/yıl örneği 6 milyon yıl vermeli");
}

const tectonicTable = {
  layout: "table" as const,
  headers: ["Sınır hareketi", "Karşılaşan litosfer", "Kabuk dengesi", "Beklenen yer şekli", "Tipik süreç işareti"],
  rows: boundaryRows234.map((r) => [r.motion, r.pair, r.crustBudget, r.landform, r.processSign]),
};

export const tectonicSection234: GuideSection = {
  title: "Altı levha sınırında hareket yönü, litosfer türü ve beklenen yer şekli",
  paragraphs: [
    `Levhalar yalnız yer kabuğu değil, kabuk ile üst mantonun sert en dış bölümünü birlikte içeren litosfer parçalarıdır; altlarında uzun zamanda yavaş şekil değiştirebilen astenosfer bulunur. Manto tümüyle sıvı bir magma denizi değil, büyük ölçüde katıdır; dış çekirdek sıvı, iç çekirdek ise yüksek basınç altında katıdır. Yaklaşık ${num234(earthRadiusKm234, 0)} km’lik yer yarıçapında ortalama ${earthShells234[0].thicknessKm} km’lik kıtasal kabuk yarıçapın yalnız ${pctText(crustRadialPct234, 2)}’ini oluşturur; bu nedenle şematik kesitler ölçekli kalınlık gibi okunmaz.`,
    "Bir levha sınırında beklenen yer şekli iki bilgiyle birlikte belirlenir: önce göreli hareket yönü (uzaklaşan, yakınlaşan, yanal), sonra karşılaşan litosferin türü (okyanusal mı kıtasal mı). Yakınlaşan her sınırda hendek oluşmaz: okyanusal litosferin katıldığı iki sınırda dalma-batma, derin hendek ve volkan ya da ada yayı gelişirken, kıta–kıta çarpışmasında kabuk kısalıp kalınlaşarak yüksek dağ kuşağı oluşturur.",
    "Uzaklaşan okyanus ortası sırtında yeni okyanus kabuğu üretilir; sabit yarı yayılma hızı v (cm/yıl) ve sırta tek yandaki uzaklık d (km) için basitleştirilmiş taban yaşı d ÷ (10 · v) milyon yıldır (1 cm/yıl, 1 milyon yılda 10 km eder). Yanal (transform) sınırda ise yeni kabuk üretimi ya da dalma-batma gerekmeden yatay gerilim boşalmasıyla deprem oluşur.",
  ],
  table: tectonicTable,
  figureTitle: "Altı levha sınırında hareket yönü, litosfer türü ve beklenen yer şekli",
};

/** Örnek 1: toplam ayrılma hızından yarı hız ve iki noktanın göreli taban yaşı. */
export const ridgeSpread234 = (() => {
  const totalRateCmYr = 5;
  const halfRateCmYr = totalRateCmYr / 2;
  const distK = 150;
  const distL = 250;
  const ageK = seafloorAgeMyr234(distK, halfRateCmYr);
  const ageL = seafloorAgeMyr234(distL, halfRateCmYr);
  return { totalRateCmYr, halfRateCmYr, distK, distL, ageK, ageL, ageDiff: Number((ageL - ageK).toFixed(2)) };
})();

/** Örnek 2: üç sınırın hareket ve litosfer ikilisine göre sınıflaması. */
export const boundaryProbe234 = (
  [
    { key: "P", motion: "Yakınlaşan" as const, pair: "Kıtasal – Kıtasal" as const },
    { key: "R", motion: "Yakınlaşan" as const, pair: "Okyanusal – Okyanusal" as const },
    { key: "S", motion: "Yanal (transform)" as const, pair: "Yatay kayan iki levha" as const },
  ] as const
).map((item) => ({ key: item.key, row: evaluateBoundary234({ id: item.key, short: item.key, motion: item.motion, pair: item.pair }) }));

{
  guard(ridgeSpread234.halfRateCmYr === 2.5 && ridgeSpread234.ageK === 6 && ridgeSpread234.ageL === 10 && ridgeSpread234.ageDiff === 4, "yayılma örneği 2,5 cm/yıl, 6 ve 10 milyon yıl vermeli");
  guard(boundaryProbe234.filter((p) => p.row.subduction).map((p) => p.key).join("") === "R", "dalma hendeği yalnız R’de beklenmeli");
  guard(boundaryProbe234.every((p) => !p.row.newOceanCrust), "üç sınırda da yeni okyanus kabuğu üretilmemeli");
}

export const tectonicExamples234: WorkedExample[] = [
  {
    title: "Toplam ayrılma hızından sırta simetrik taban yaşı",
    prompt: `Bir okyanus ortası sırtında iki okyanusal levhanın toplam ayrılma hızı sabit ${ridgeSpread234.totalRateCmYr} cm/yıl olarak modelleniyor (1 cm/yıl, 1 milyon yılda 10 km eder). Sırtın batısındaki K noktası sırta ${ridgeSpread234.distK} km, doğusundaki L noktası sırta ${ridgeSpread234.distL} km uzaklıktadır. Basitleştirilmiş sabit hız modelinde yarı yayılma hızını, K ve L noktalarının taban yaşlarını ve yaş farkını bul. Bu hesap neden gerçek tabanın kesin yaş ölçümü sayılmaz?`,
    strategy: "Önce toplam ayrılma hızını ikiye bölerek tek yandaki yarı yayılma hızını bul; sonra her nokta için yaş = d ÷ (10 · v) uygula.",
    steps: [
      {
        label: "Yarı hız",
        expression: `${ridgeSpread234.totalRateCmYr} ÷ 2 = ${num234(ridgeSpread234.halfRateCmYr)} cm/yıl`,
        explanation: "Toplam ayrılma iki levhanın birlikte uzaklaşmasıdır; tek yandaki uzaklık için yarı hız kullanılır.",
      },
      {
        label: "K noktası",
        expression: `${ridgeSpread234.distK} ÷ (10 × ${num234(ridgeSpread234.halfRateCmYr)}) = ${ridgeSpread234.distK} ÷ 25 = ${num234(ridgeSpread234.ageK, 0)} milyon yıl`,
        explanation: "Sırta daha yakın olan K daha gençtir.",
      },
      {
        label: "L noktası ve fark",
        expression: `${ridgeSpread234.distL} ÷ 25 = ${num234(ridgeSpread234.ageL, 0)} milyon yıl; fark = ${num234(ridgeSpread234.ageL, 0)} − ${num234(ridgeSpread234.ageK, 0)} = ${num234(ridgeSpread234.ageDiff, 0)} milyon yıl`,
        explanation: "Sırttan uzaklaştıkça taban yaşlanır; tarih boyunca hızın sabit olduğu verilmedikçe hesap kesin ölçüm değil model sonucudur.",
      },
    ],
    answer: `Yarı yayılma hızı ${num234(ridgeSpread234.halfRateCmYr)} cm/yıl; K ${num234(ridgeSpread234.ageK, 0)} milyon yıl, L ${num234(ridgeSpread234.ageL, 0)} milyon yıl, yaş farkı ${num234(ridgeSpread234.ageDiff, 0)} milyon yıldır. Hızın jeolojik geçmiş boyunca sabit olduğu varsayıldığı için kesin ölçüm sayılmaz.`,
    check: `1 milyon yılda tek levha ${num234(ridgeSpread234.halfRateCmYr * 10, 0)} km ilerler; ${num234(ridgeSpread234.ageK, 0)} × 25 = ${ridgeSpread234.distK} km ve ${num234(ridgeSpread234.ageL, 0)} × 25 = ${ridgeSpread234.distL} km.`,
    pitfall: "Toplam ayrılma hızı olan 5 cm/yıl değerini doğrudan tek yandaki uzaklığa bölüp yaşları yarıya indirmek.",
  },
  {
    title: "Üç sınırı hareket ve litosfer ikilisiyle sınıfla",
    prompt: "Üç levha sınırı inceleniyor: P sınırında iki kıtasal litosfer yaklaşıyor; R sınırında iki okyanusal litosfer yaklaşıyor ve biri ötekinin altına dalıyor; S sınırında iki levha sınır çizgisi boyunca yatay olarak zıt yönlerde kayıyor. Her sınırda beklenen baskın yer şeklini belirt; hangisinde dalma hendeği beklenir, hangilerinde yeni okyanus kabuğu üretimi beklenmez?",
    strategy: "Her sınırda önce göreli hareketi, sonra litosfer türünü tablodaki kurallarla eşleştir.",
    steps: boundaryProbe234.map(({ key, row }) => ({
      label: `${key} sınırı`,
      expression: `${row.motion} · ${row.pair} → ${row.landform}`,
      explanation: `${row.crustBudget}; ${row.processSign.toLocaleLowerCase("tr-TR")}.`,
    })),
    answer: `P’de ${boundaryProbe234[0].row.landform.toLocaleLowerCase("tr-TR")}, R’de ${boundaryProbe234[1].row.landform.toLocaleLowerCase("tr-TR")}, S’de ${boundaryProbe234[2].row.landform.toLocaleLowerCase("tr-TR")} beklenir. Dalma hendeği yalnız R’de beklenir; yeni okyanus kabuğu üretimi üç sınırın hiçbirinde beklenmez.`,
    check: "Yeni okyanus kabuğu yalnızca uzaklaşan okyanus ortası sırtında üretilir; kıta–kıta yakınlaşması (P) ile yanal sınırda (S) dalma hendeği gelişmez.",
    pitfall: "Her yakınlaşan sınırda (P dâhil) mutlaka okyanus hendeği oluştuğunu ya da yanal sınırda deprem için kabuk üretimi gerektiğini sanmak.",
  },
];

export const tectonicSupplement234 = {
  title: tectonicSection234.title,
  figureTitle: tectonicSection234.title,
  paragraphs: tectonicSection234.paragraphs,
  summary: `Sınır kuralı: hareket yönü + litosfer türü. Uzaklaşan okyanus → sırt ve yeni kabuk (yaş = d ÷ 10v); uzaklaşan kıta → rift; okyanuslu yakınlaşma → hendek ve volkan/ada yayı; kıta–kıta → kalın dağ kuşağı; yanal → fay ve deprem, üretim/dalma yok. Manto büyük ölçüde katıdır; ${earthShells234[0].thicknessKm} km kabuk yarıçapın yalnız ${pctText(crustRadialPct234, 2)}’idir.`,
  appendSection: true as const,
  table: tectonicTable,
  examples: tectonicExamples234,
};

/* ======================================================================
 * 5. İç kuvvetler: gerilim yönü, izostatik denge ve göreli deniz seviyesi
 * ==================================================================== */

export type ForceFamily234 = "Orojenez" | "Epirojenez" | "Volkanizma";
export interface InternalForceRow234 {
  id: string;
  short: string;
  mechanism: string;
  family: ForceFamily234;
  stressOrTrigger: string;
  movement: string;
  structure: string;
  shortStructure: string;
  caution: string;
}

export const internalForceRows234: readonly InternalForceRow234[] = [
  {
    id: "K1",
    short: "Kıvrımlanma",
    mechanism: "Orojenez · kıvrımlanma",
    family: "Orojenez",
    stressOrTrigger: "Yatay sıkışma (esnek tabaka)",
    movement: "Tabakalar kırılmadan bükülür",
    structure: "Antiklinal ve senklinal",
    shortStructure: "Antiklinal ve senklinal",
    caution: "Aşınma nedeniyle her tepe antiklinal değildir",
  },
  {
    id: "K2",
    short: "Normal fay",
    mechanism: "Orojenez · normal fay",
    family: "Orojenez",
    stressOrTrigger: "Yatay gerilme (kırılgan kabuk)",
    movement: "Tavan bloğu tabana göre aşağı kayar",
    structure: "Horst ve graben",
    shortStructure: "Horst ve graben",
    caution: "Her çatlak fay değildir; göreli kayma gerekir",
  },
  {
    id: "K3",
    short: "Ters fay",
    mechanism: "Orojenez · ters fay",
    family: "Orojenez",
    stressOrTrigger: "Yatay sıkışma (kırılgan kabuk)",
    movement: "Tavan bloğu tabana göre yukarı çıkar",
    structure: "Yükselmiş blok ve bindirme",
    shortStructure: "Tavan bloğu yukarı çıkar",
    caution: "Kırıklı yapı yalnız gerilmeyle sınırlı değildir",
  },
  {
    id: "K4",
    short: "Yük eklenmesi",
    mechanism: "Epirojenez · yük artışı",
    family: "Epirojenez",
    stressOrTrigger: "Buz veya tortu yükünün artması",
    movement: "Geniş alan kıvrılmadan alçalır",
    structure: "Transgresyon eğilimi (deniz sabitken)",
    shortStructure: "Alçalma · transgresyon",
    caution: "Anlık çökme değil; uzun zamanlı izostatik uyum",
  },
  {
    id: "K5",
    short: "Yük azalması",
    mechanism: "Epirojenez · yük azalması",
    family: "Epirojenez",
    stressOrTrigger: "Buz erimesi veya aşınma",
    movement: "Geniş alan kıvrılmadan yükselir",
    structure: "Regresyon eğilimi (deniz sabitken)",
    shortStructure: "Yükselme · regresyon",
    caution: "Küresel deniz seviyesi değişimi ayrıca çıkarılır",
  },
  {
    id: "K6",
    short: "İç volkanizma",
    mechanism: "İç volkanizma",
    family: "Volkanizma",
    stressOrTrigger: "Magmanın yer kabuğuna sokulması",
    movement: "Yüzeye çıkmadan derinde katılaşır",
    structure: "Batolit, lakolit, dayk, sill",
    shortStructure: "Batolit, dayk, sill",
    caution: "Dış volkan konisi oluşturmuş sayılmaz",
  },
  {
    id: "K7",
    short: "Dış volkanizma",
    mechanism: "Dış volkanizma",
    family: "Volkanizma",
    stressOrTrigger: "Magmanın yüzeye ulaşması",
    movement: "Lav, kül ve gaz yüzeye çıkar",
    structure: "Koni, krater, kaldera, maar",
    shortStructure: "Koni, krater, kaldera",
    caution: "Sivri veya yüksek her tepe volkan değildir",
  },
];

/** Yerel izostatik denge modeli: düşey sapma (m) = kalınlık × (ρ_yük / ρ_destek). */
export const isostasyDensity234 = { ice: 0.9, support: 3.3 } as const;
export const isostasyShiftM234 = (thicknessM: number, loadDensity = isostasyDensity234.ice, supportDensity = isostasyDensity234.support) =>
  Number(((thicknessM * loadDensity) / supportDensity).toFixed(2));

/** Göreli deniz seviyesi değişimi = Δh_deniz − Δh_kara (metre). */
export const relativeSeaLevel234 = (seaChangeM: number, landChangeM: number) => {
  const relativeM = Number((seaChangeM - landChangeM).toFixed(2));
  const trend = relativeM > 0 ? "transgresyon (deniz ilerlemesi)" : relativeM < 0 ? "regresyon (deniz gerilemesi)" : "göreli seviye değişmez";
  return { seaChangeM, landChangeM, relativeM, trend };
};

{
  guard(internalForceRows234.length === 7, "iç kuvvetler tablosu yedi satır olmalı");
  guard(internalForceRows234.filter((r) => r.family === "Orojenez").length === 3, "üç orojenez satırı olmalı");
  guard(internalForceRows234.filter((r) => r.family === "Epirojenez").length === 2, "iki epirojenez satırı olmalı");
  guard(internalForceRows234.filter((r) => r.family === "Volkanizma").length === 2, "iki volkanizma satırı olmalı");
  guard(isostasyShiftM234(1100) === 300, "dersteki 1.100 m buz modeli 300 m sapma vermeli");
  guard(relativeSeaLevel234(2, 5).relativeM === -3, "dersteki 2 m deniz − 5 m kara modeli −3 m vermeli");
}

const internalTable = {
  layout: "table" as const,
  headers: ["Mekanizma", "Gerilim / tetikleyici", "Hareket yönü", "Tipik yapı / eğilim", "Sınır uyarısı"],
  rows: internalForceRows234.map((r) => [r.mechanism, r.stressOrTrigger, r.movement, r.structure, r.caution]),
};

export const internalSection234: GuideSection = {
  title: "Yedi iç kuvvet mekanizması: gerilim yönü, blok hareketi ve tipik yapı",
  paragraphs: [
    "İç kuvvetler aynı yer kabuğunu farklı gerilim yönleri ve zaman ölçekleriyle biçimlendirir. Orojenezde yatay sıkışma esnek tabakalarda kıvrımlanma (antiklinal–senklinal), kırılgan kabukta ise tavan bloğunun yukarı çıktığı ters fay oluşturur; yatay gerilme altında tavan bloğu aşağı kayarak normal fay ve horst–graben düzeni geliştirir. Doğrultu atımlı fayda baskın kayma yataydır; her çatlak göreli yer değiştirme göstermedikçe fay sayılmaz.",
    `Epirojenezde geniş alanlar önemli ölçüde kıvrılmadan yükselir veya alçalır. Yerel izostatik denge modelinde buz yoğunluğu ${num234(isostasyDensity234.ice)} g/cm³ ve destek ortamı yoğunluğu ${num234(isostasyDensity234.support)} g/cm³ alındığında, kalınlığı h olan yükün ideal düşey sapması h × ${num234(isostasyDensity234.ice)} ÷ ${num234(isostasyDensity234.support)} (yani h × 3 ÷ 11) olur. Kıyı değişimi ise yalnızca karayla değil, Δh_göreli = Δh_deniz − Δh_kara bağıntısıyla değerlendirilir: artı sonuç transgresyonu, eksi sonuç regresyonu destekler.`,
    "Volkanizmada yüzeye çıkmadan derinde katılaşan magma iç volkanizma yapılarını (tabakaları kesen dayk, tabakalara paralel sill, batolit ve lakolit), yüzeye ulaşan lav, kül ve gaz çıkışı ise dış volkanizma yapılarını (koni, krater, kaldera, maar) üretir. Depremlerde ise kırılmanın yer içindeki başlangıcı odak (hiposantr), yüzeydeki dik izdüşümü dış merkez (episantr) olarak ayrılır; büyüklük kaynak ölçeği, şiddet ise yerel etkidir.",
  ],
  table: internalTable,
  figureTitle: "Yedi iç kuvvet mekanizması: gerilim yönü, blok hareketi ve tipik yapı",
};

/** Örnek 1: 660 m buz erimesi (izostazi) + +120 m deniz yükselişi (göreli seviye). */
export const reboundSea234 = (() => {
  const meltedIceM = 660;
  const landRiseM = isostasyShiftM234(meltedIceM);
  const seaRiseM = 120;
  const rel = relativeSeaLevel234(seaRiseM, landRiseM);
  return { meltedIceM, landRiseM, seaRiseM, rel };
})();

/** Örnek 2: dört saha gözleminin mekanizma ve kavram ayrımı. */
export const fieldNotes234 = [
  { key: "A", obs: "Eğimli kırık boyunca tavan bloğu taban bloğuna göre yukarı itilmiş", answer: "Ters fay", detail: "Yatay sıkışma altında gelişen kırıklı yapıdır." },
  { key: "B", obs: "Magma tortul tabakaları dik keserek yer altında katılaşmış", answer: "Dayk (iç volkanizma)", detail: "Tabakaları kesen sokulma dayk, paralel sokulma sill adını alır." },
  { key: "C", obs: "Yatay kayan bir fayda kırılma yüzeyin 12 km altında başlamış, yüzeydeki dik izdüşümü K kasabasıdır", answer: "12 km derindeki nokta odak (hiposantr), K dış merkez (episantr)", detail: "Odak derinliği iki nokta arasındaki 12 km’lik düşey uzaklıktır." },
  { key: "D", obs: "Aynı büyüklükteki deprem iki ayrı kentte farklı hasar düzeyleri bırakmış", answer: "Şiddet farkı", detail: "Büyüklük kaynak ölçeğidir; şiddet odak uzaklığı, zemin ve yapı kalitesiyle yerden yere değişir." },
] as const;

{
  guard(reboundSea234.landRiseM === 180 && reboundSea234.rel.relativeM === -60, "660 m buz erimesi +180 m kara, −60 m göreli deniz vermeli");
  guard(reboundSea234.rel.trend.startsWith("regresyon"), "göreli seviye −60 m olduğundan regresyon desteklenmeli");
  guard(fieldNotes234.length === 4, "saha örneği dört gözlem içermeli");
}

export const internalExamples234: WorkedExample[] = [
  {
    title: "İzostatik toparlanma ile göreli deniz seviyesini birleştir",
    prompt: `Basit yerel izostatik modelde bir kıyı platosundan ${mText(reboundSea234.meltedIceM)} kalınlığında buz örtüsü eriyor (buz yoğunluğu ${num234(isostasyDensity234.ice)} g/cm³, destek ortamı ${num234(isostasyDensity234.support)} g/cm³). Dengeye ulaşıldığında ideal düşey kara toparlanması kaç metre ve hangi yöndedir? Aynı uzun dönemde küresel deniz seviyesi +${mText(reboundSea234.seaRiseM)} yükseliyorsa, denge sonunda denizin karaya göre göreli değişimi nedir ve uygun kıyı eğiminde transgresyon mu regresyon mu desteklenir?`,
    strategy: "Önce yük azalmasından ideal kara yükselmesini yoğunluk oranıyla bul; sonra Δh_göreli = Δh_deniz − Δh_kara formülünü uygula.",
    steps: [
      {
        label: "Yoğunluk oranı",
        expression: `${num234(isostasyDensity234.ice)} ÷ ${num234(isostasyDensity234.support)} = 3 ÷ 11`,
        explanation: "Yerel denge modelinde buzun destek ortamına yoğunluk oranı 3/11’dir.",
      },
      {
        label: "Kara yükselmesi",
        expression: `${reboundSea234.meltedIceM} × (3 ÷ 11) = +${mText(reboundSea234.landRiseM)}`,
        explanation: "Yük azaldığı için uzun dönemde yukarı yönlü izostatik toparlanma beklenir.",
      },
      {
        label: "Göreli deniz seviyesi",
        expression: `${reboundSea234.seaRiseM} − ${reboundSea234.landRiseM} = ${num234(reboundSea234.rel.relativeM, 0)} m`,
        explanation: `Kara denizden daha çok yükseldiği için göreli deniz seviyesi ${num234(Math.abs(reboundSea234.rel.relativeM), 0)} m düşer; ${reboundSea234.rel.trend} desteklenir.`,
      },
    ],
    answer: `İdeal yerel modelde kara +${mText(reboundSea234.landRiseM)} yukarı toparlanır. Göreli deniz seviyesi ${num234(reboundSea234.rel.relativeM, 0)} m değişir (60 m düşer) ve uygun kıyı eğiminde ${reboundSea234.rel.trend} desteklenir.`,
    check: `Deniz +${mText(reboundSea234.seaRiseM)} yükselse de kara +${mText(reboundSea234.landRiseM)} yükseldiği için aradaki net fark −60 m’dir; bu model uyumun ne kadar sürede tamamlanacağını vermez.`,
    pitfall: "Deniz mutlak olarak +120 m yükseldiği için karadaki +180 m yükselmesini göz ardı edip transgresyon demek.",
  },
  {
    title: "Dört saha gözleminde fay, sokulma ve deprem kavramlarını ayır",
    prompt: `Bir tektonik kuşakta dört gözlem kaydediliyor: ${fieldNotes234.map((n) => `${n.key}) ${n.obs}`).join("; ")}. A ve B’deki yapıları adlandır; C’de odak ve dış merkezi belirle; D’deki farkın neden büyüklük değil şiddetle açıklandığını belirt.`,
    strategy: "Her gözlemi ayrı bir iç kuvvet kavramına bağla: blok hareket yönü (fay), sokulma geometrisi (iç volkanizma), düşey konum (odak–dış merkez) ve yerel etki (şiddet).",
    steps: fieldNotes234.map((n) => ({
      label: `${n.key} gözlemi`,
      expression: n.answer,
      explanation: n.detail,
    })),
    answer: `A: ${fieldNotes234[0].answer}; B: ${fieldNotes234[1].answer}; C: ${fieldNotes234[2].answer}; D: ${fieldNotes234[3].answer}.`,
    check: "C’deki yatay kaymada önemli düşey deniz tabanı değişimi verilmediğinden tsunami zorunluluğu da çıkarılamaz; her gözlem kendi kanıt sınırında yorumlanır.",
    pitfall: "Tabakaları kesen dayk ile tabakalara paralel silli karıştırmak veya haritadaki dış merkezi yer içindeki odakla eşitlemek.",
  },
];

export const internalSupplement234 = {
  title: internalSection234.title,
  figureTitle: internalSection234.title,
  paragraphs: internalSection234.paragraphs,
  summary: `Orojenez: sıkışma → kıvrım (antiklinal–senklinal) veya ters fay (tavan yukarı); gerilme → normal fay (tavan aşağı, horst–graben). Epirojenez: yerel izostazi Δz = h × ${num234(isostasyDensity234.ice)} ÷ ${num234(isostasyDensity234.support)}; göreli deniz = Δh_deniz − Δh_kara (+ transgresyon, − regresyon). İç volkanizma: batolit, lakolit, dayk, sill; dış: koni, krater, kaldera, maar.`,
  appendSection: true as const,
  table: internalTable,
  examples: internalExamples234,
};

/**
 * Bu dört dersin daha önce eki yoktur.
 * Not: doga-insan-cografya dersinin mevcut eki bulunduğu için dogaInsanSupplement234 ayrı eklenir.
 */
export const depth234Supplements = {
  "buyuk-iklim-tipleri": [climateSupplement234],
  "turkiye-iklimi": [turkeyClimateSupplement234],
  "dunyanin-tektonik-olusumu": [tectonicSupplement234],
  "ic-kuvvetler": [internalSupplement234],
};
