import type { GuideSection, WorkedExample } from "./guides/types";

/*
 * TYT Tarih derinleştirmesi (0.235 — son yedi Tarih dersi):
 * 1. XIX ve XX. yüzyılda değişen sosyoekonomik hayat
 * 2. 20. yüzyıl başlarında Osmanlı ve dünya
 * 3. Millî Mücadele dönemi
 * 4. Atatürkçülük ve Türk inkılabı
 * 5. İki savaş arasındaki dönemde Türkiye ve dünya
 * 6. İki küresel savaş arasında Türkiye ve dünya
 * 7. II. Dünya Savaşı sürecinde ve sonrasında Türkiye ve dünya
 *
 * Kabul edilmiş rehberler değişmez; tablo bölümü, iki özgün çözümlü örnek
 * ve bölüm çizimi görüntüleme katmanında eklenir. Bütün yıllar tek tarih
 * sabitinden gelir ve her biri ilgili dersin kendi metninde geçer; tarihi
 * verilmeyen kuruma veya düzenlemeye yıl uydurulmaz. Sınıflamalar (borç
 * durumu, cephe türü, TBMM ve anayasa evresi, çoklu ilke matrisi, dış
 * politika dönem ekseni, 1929 bunalımı eşiği, Türkiye’nin hukuki ve fiilî
 * savaş konumu) tek veri kaynağından kuralla hesaplanır. Paragraflar, tablo
 * hücreleri, çizim okumaları ve Kopya Kâğıdı özetleri aynı verilerden
 * türetilir; genel yargıları modül yüklenirken korumalar denetler.
 */

const guard = (ok: boolean, claim: string) => {
  if (!ok) throw new Error(`depth235: veri bu yargıyı artık desteklemiyor: ${claim}`);
};
const list = (xs: readonly (string | number)[]) => xs.join(", ");
const and = (xs: readonly string[]) =>
  xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ve ${xs[xs.length - 1]}`;
const lowerFirst = (s: string) => s.charAt(0).toLocaleLowerCase("tr-TR") + s.slice(1);

export interface Ymd235 {
  year: number;
  month: number;
  day: number;
}
export const ymdCode235 = (d: Ymd235) => d.year * 10000 + d.month * 100 + d.day;
export const ymdFrac235 = (d: Ymd235) => d.year + (d.month - 1 + (d.day - 1) / 30) / 12;

/* ======================================================================
 * Tek tarih sabiti
 * ==================================================================== */

/**
 * Bu pakette kullanılan bütün yıllar (MS). Her yıl, ait olduğu dersin
 * kendi metninde geçer; dersin tarih vermediği gelişmelere (Islah-ı Sanayi,
 * Ziraat Bankası, Toprak Mahsulleri Vergisi, NEP gibi) yıl eklenmez.
 */
export const HISTORY_DATES235 = {
  // 1 · XIX ve XX. yüzyılda değişen sosyoekonomik hayat
  sayim1831: 1831,
  baltaLimani: 1838,
  disBorc: 1854,
  odemeKrizi: 1875,
  duyunUmumiye: 1881,
  tesvikSanayi: 1913,
  // 2 · 20. yüzyıl başlarında Osmanlı ve dünya
  ucluIttifak: 1882,
  mesrutiyet1908: 1908,
  otuzBirMart: 1909,
  trablusgarp: 1911,
  usi: 1912,
  londra1913: 1913,
  dunyaSavasiGiris: 1914,
  canakkale1915: 1915,
  kutulAmare: 1916,
  rusyaDevrim1917: 1917,
  mondros: 1918,
  sevr1920: 1920,
  lozan1923: 1923,
  // 3 · Millî Mücadele dönemi
  milliBaslangic: 1919,
  tbmmAcilis: 1920,
  teskilatEsasiye: 1921,
  buyukTaarruz: 1922,
  lozanBaris: 1923,
  // 4 · Atatürkçülük ve Türk inkılabı
  inkilapTbmm: 1920,
  saltanatKaldirildi: 1922,
  cumhuriyetIlani: 1923,
  ucMart: 1924,
  asarKaldirildi: 1925,
  medeniKanun: 1926,
  harfInkilabi: 1928,
  milletMektepleri: 1929,
  belediyeHak: 1930,
  ttkKurulus: 1931,
  tdkKurulus: 1932,
  muhtarlikHak: 1933,
  sanayiPlani: 1934,
  ilkelerAnayasa: 1937,
  // 5 · İki savaş arasındaki dönemde Türkiye ve dünya
  ankara1921: 1921,
  halkFirkasi: 1923,
  terakkiperver: 1924,
  seyhSaid: 1925,
  ankara1926: 1926,
  mubadele1930: 1930,
  mcKatilim: 1932,
  balkanAntanti: 1934,
  montro: 1936,
  sadabat: 1937,
  hatayDevleti: 1938,
  hatayKatilim: 1939,
  // 6 · İki küresel savaş arasında Türkiye ve dünya
  rusya1917: 1917,
  milletlerCemiyeti: 1920,
  mussolini: 1922,
  locarno: 1925,
  almanyaMc: 1926,
  briandKellogg: 1928,
  bunalim1929: 1929,
  turkiyeMc1932: 1932,
  hitler: 1933,
  bm1945Kuresel: 1945,
  // 7 · II. Dünya Savaşı sürecinde ve sonrasında Türkiye ve dünya
  mc1920Kiyas: 1920,
  asar1925Kiyas: 1925,
  polonya1939: 1939,
  milliKorunma: 1940,
  pearlHarbor: 1941,
  varlikVergisi: 1942,
  adanaKahire: 1943,
  normandiya: 1944,
  bm1945: 1945,
  demokratParti: 1946,
} as const;
export type DateKey235 = keyof typeof HISTORY_DATES235;
const D = HISTORY_DATES235;

/* =================================================================
 * 1 · Değişen sosyoekonomik hayat: borç durumu ve kurum haritası
 * ================================================================= */

export type SocioArea235 = "Nüfus ve kayıt" | "Dış ticaret" | "Borç ve maliye" | "Yerli sanayi";
export const SOCIO_AREAS235: readonly SocioArea235[] = ["Nüfus ve kayıt", "Dış ticaret", "Borç ve maliye", "Yerli sanayi"];
export interface SocioEvent235 {
  key: DateKey235;
  name: string;
  short: string;
  area: SocioArea235;
  mechanism: string;
}
const socioEvents235Raw: readonly SocioEvent235[] = [
  { key: "duyunUmumiye", name: "Düyûn-ı Umûmiye (Muharrem Kararnamesi)", short: "Düyûn-ı Umûmiye", area: "Borç ve maliye", mechanism: "Tuz, tütün ve bazı vergi gelirlerinin alacaklı idarece toplanması" },
  { key: "sayim1831", name: "Nüfus sayımı", short: "Nüfus sayımı", area: "Nüfus ve kayıt", mechanism: "Askerlik ve mali kayıt için ağırlıkla erkek nüfusa odaklanan sayım" },
  { key: "tesvikSanayi", name: "Teşvik-i Sanayi düzenlemesi", short: "Teşvik-i Sanayi", area: "Yerli sanayi", mechanism: "Millî iktisat yaklaşımıyla yerli sermaye, girişim ve sanayiyi destekleme" },
  { key: "baltaLimani", name: "Balta Limanı Ticaret Antlaşması", short: "Balta Limanı", area: "Dış ticaret", mechanism: "Ticaret tekellerinin kalkması, İngiliz tüccarlara iç pazarda geniş alan" },
  { key: "odemeKrizi", name: "Ödeme krizi", short: "Ödeme krizi", area: "Borç ve maliye", mechanism: "Büyüyen borç ve faiz yükünde ödeme güçlüğü; gelir denetimi öncesi ara halka" },
  { key: "disBorc", name: "İlk dış borçlanma", short: "İlk dış borç", area: "Borç ve maliye", mechanism: "Kırım Savaşı harcamaları için dış finansman; faiz ve geri ödeme yükümlülüğü" },
];
export const socioEvents235 = [...socioEvents235Raw].sort((a, b) => D[a.key] - D[b.key]);

export type DebtState235 = "Henüz dış borç yok" | "Dış borç ve faiz yükü" | "Ödeme güçlüğü" | "Alacaklı gelir denetimi";
export const DEBT_TRANSITIONS235: readonly { key: DateKey235; state: DebtState235 }[] = [
  { key: "disBorc", state: "Dış borç ve faiz yükü" },
  { key: "odemeKrizi", state: "Ödeme güçlüğü" },
  { key: "duyunUmumiye", state: "Alacaklı gelir denetimi" },
];
/** Verilen yıldaki dış borç durumu: o yıla kadar gerçekleşen son borç eşiği. */
export const debtStateAt235 = (year: number): DebtState235 => {
  const past = DEBT_TRANSITIONS235.filter((e) => D[e.key] <= year);
  return past.length ? past[past.length - 1].state : "Henüz dış borç yok";
};

const socioTable = {
  layout: "table" as const,
  headers: ["Yıl", "Gelişme veya düzenleme", "Alan", "Mekanizma (ders)", "O yıl dış borç durumu"],
  rows: socioEvents235.map((e) => [String(D[e.key]), e.name, e.area, e.mechanism, debtStateAt235(D[e.key])]),
};

export const debtGaps235 = {
  tradeToDebt: D.disBorc - D.baltaLimani,
  debtToCrisis: D.odemeKrizi - D.disBorc,
  crisisToControl: D.duyunUmumiye - D.odemeKrizi,
  debtToControl: D.duyunUmumiye - D.disBorc,
};
const preDebtRows = socioEvents235.filter((e) => debtStateAt235(D[e.key]) === "Henüz dış borç yok");

/* Tarihi verilmeyen XIX. yüzyıl kurumları: yalnız işlev ipuçlarıyla sınıflama (yıl eklenmez). */
export type SocioInst235 = "Memleket Sandıkları / Ziraat Bankası" | "Sanayi mektebi (Islah-ı Sanayi)" | "Mülkiye" | "Tıbbiye" | "Düyûn-ı Umûmiye" | "Darülaceze";
export const SOCIO_INST_LIST235: readonly SocioInst235[] = [
  "Memleket Sandıkları / Ziraat Bankası",
  "Sanayi mektebi (Islah-ı Sanayi)",
  "Mülkiye",
  "Tıbbiye",
  "Düyûn-ı Umûmiye",
  "Darülaceze",
];
export const SOCIO_CLUES235: Record<string, readonly SocioInst235[]> = {
  ekonomi: ["Memleket Sandıkları / Ziraat Bankası", "Sanayi mektebi (Islah-ı Sanayi)", "Düyûn-ı Umûmiye"],
  eğitim: ["Sanayi mektebi (Islah-ı Sanayi)", "Mülkiye", "Tıbbiye"],
  "tarım kredisi": ["Memleket Sandıkları / Ziraat Bankası"],
  "teknik iş gücü": ["Sanayi mektebi (Islah-ı Sanayi)"],
  "sivil yönetici": ["Mülkiye"],
  hekim: ["Tıbbiye"],
  "alacaklı adına vergi": ["Düyûn-ı Umûmiye"],
  "sosyal yardım": ["Darülaceze"],
};
export const socioInstCandidates235 = (clues: readonly string[]) =>
  SOCIO_INST_LIST235.filter((n) => clues.every((c) => (SOCIO_CLUES235[c] ?? []).includes(n)));

guard(socioEvents235.every((e, i) => i === 0 || D[socioEvents235[i - 1].key] < D[e.key]), "sosyoekonomik satırlar kesin tarih sırasındadır");
guard(preDebtRows.map((e) => e.key).join() === "sayim1831,baltaLimani", "1854’ten önceki iki satırda henüz dış borç yoktur");
guard(debtGaps235.tradeToDebt === 16 && debtGaps235.debtToCrisis === 21 && debtGaps235.crisisToControl === 6 && debtGaps235.debtToControl === 27, "ticaret–borç–kriz–denetim aralıkları tutarlıdır");
guard(SOCIO_CLUES235["ekonomi"].length === 3 && socioInstCandidates235(["ekonomi", "teknik iş gücü"]).join() === "Sanayi mektebi (Islah-ı Sanayi)", "ekonomi tek başına üç kuruma uyar; teknik iş gücü sanayi mektebini seçer");
guard(socioInstCandidates235(["eğitim", "sivil yönetici"]).join() === "Mülkiye", "eğitim ve sivil yönetici birlikte Mülkiyeyi seçer");

export const socioSection235: GuideSection = {
  title: `${D.sayim1831}–${D.tesvikSanayi} sosyoekonomik dönüşüm: alan, mekanizma ve borç durumu`,
  paragraphs: [
    `Tablonun ${socioEvents235.length} satırı ${D[socioEvents235[0].key]} ile ${D[socioEvents235[socioEvents235.length - 1].key]} arasındaki tarihli kırılmaları yalnız yıllara göre sıralar. Son sütun kuralla üretilir: bir yılın dış borç durumu, o yıla kadar gerçekleşen son mali eşiğe eşittir (${DEBT_TRANSITIONS235.map((e) => `${D[e.key]}: ${lowerFirst(e.state)}`).join("; ")}). Böylece ${list(preDebtRows.map((e) => D[e.key]))} yıllarında henüz dış borç yoktur.`,
    `${D.baltaLimani} Balta Limanı bir dış ticaret antlaşmasıdır; ilk dış borçlanmadan ${debtGaps235.tradeToDebt} yıl öncedir. ${D.disBorc} dış borçlanması ile ${D.duyunUmumiye} Düyûn-ı Umûmiye arasında ${debtGaps235.debtToControl} yıl vardır ve ${D.odemeKrizi} ödeme krizi aradaki mali basamaktır (${debtGaps235.debtToCrisis} yıl sonra kriz, bundan ${debtGaps235.crisisToControl} yıl sonra gelir denetimi). Aynı para veya ekonomi sözcüğü üç ayrı kurumu tek olaya indirgemez.`,
    `Dersin tarih vermediği kurumlar (Islah-ı Sanayi ve sanayi mektepleri, Memleket Sandıkları ve Ziraat Bankası, Mülkiye, Tıbbiye, Darülaceze) tabloya uydurma yıl eklenmeden işlevleriyle sınıflanır. Bir kayıtta yalnız “ekonomi” veya “eğitim” geçmesi birden çok kuruma uyar; kesin eşleme, kurumun somut mekanizmasıyla yapılır.`,
  ],
  table: socioTable,
};

export const socioQuizKeys235: readonly DateKey235[] = ["sayim1831", "baltaLimani", "disBorc", "tesvikSanayi"];
export const socioQuizStates235 = socioQuizKeys235.map((k) => ({ key: k, year: D[k], state: debtStateAt235(D[k]) }));
export const socioInstRecords235 = [
  { id: "A", text: "Kurum ekonomi alanındadır.", clues: ["ekonomi"] },
  { id: "B", text: "Kurum ekonomi alanındadır ve teknik iş gücü yetiştirir.", clues: ["ekonomi", "teknik iş gücü"] },
  { id: "C", text: "Kurum eğitim verir ve sivil yönetici yetiştirir.", clues: ["eğitim", "sivil yönetici"] },
  { id: "D", text: "Kurum alacaklı adına vergi toplar.", clues: ["alacaklı adına vergi"] },
] as const;
export const socioInstAnswers235 = socioInstRecords235.map((r) => ({ ...r, candidates: socioInstCandidates235(r.clues) }));
const [sA, sB, sC, sD] = socioInstAnswers235;
guard(sA.candidates.length === 3 && [sB, sC, sD].every((x) => x.candidates.length === 1), "A üç aday bırakır, B–D tek kuruma iner");

export const socioExamples235: WorkedExample[] = [
  {
    title: "Ticaret, borç, kriz ve gelir denetimi: aralıklar ve yıl durumu",
    prompt: `Mali eşikler: ${DEBT_TRANSITIONS235.map((e) => `${D[e.key]}: ${e.state}`).join("; ")}. Kural: bir yılın dış borç durumu, o yıla kadar gerçekleşen son eşiktir; öncesinde dış borç yoktur. ${socioQuizKeys235.map((k) => D[k]).join(", ")} yıllarında dış borç durumu nedir? Balta Limanı’ndan (${D.baltaLimani}) ilk dış borca (${D.disBorc}), oradan ödeme krizine (${D.odemeKrizi}) ve Düyûn-ı Umûmiyeye (${D.duyunUmumiye}) kaç yıl geçmiştir?`,
    strategy: "Önce her yıl için o yıla kadar gerçekleşmiş son mali eşiği oku. Sonra ardışık kırılmaların yıl farklarını tek tek çıkar.",
    steps: [
      { label: "Dört yılın durumu", expression: socioQuizStates235.map((x) => `${x.year} → ${x.state}`).join("; "), explanation: `${D.sayim1831} ve ${D.baltaLimani}, ${D.disBorc} öncesidir; ${D.tesvikSanayi}, ${D.duyunUmumiye} sonrasındadır.` },
      { label: "Ticaret → borç", expression: `${D.disBorc} − ${D.baltaLimani} = ${debtGaps235.tradeToDebt}`, explanation: "Balta Limanı dış ticaret düzenidir, ilk dış borç değildir." },
      { label: "Borç → kriz → denetim", expression: `${D.odemeKrizi} − ${D.disBorc} = ${debtGaps235.debtToCrisis}; ${D.duyunUmumiye} − ${D.odemeKrizi} = ${debtGaps235.crisisToControl}`, explanation: `Toplam aralık: ${debtGaps235.debtToCrisis} + ${debtGaps235.crisisToControl} = ${debtGaps235.debtToControl} yıl.` },
    ],
    answer: `${socioQuizStates235.map((x) => `${x.year}: ${x.state}`).join("; ")}. Aralıklar: ${debtGaps235.tradeToDebt} yıl (${D.baltaLimani}→${D.disBorc}), ${debtGaps235.debtToCrisis} yıl (${D.disBorc}→${D.odemeKrizi}) ve ${debtGaps235.crisisToControl} yıl (${D.odemeKrizi}→${D.duyunUmumiye}); ilk borçtan gelir denetimine toplam ${debtGaps235.debtToControl} yıl.`,
    check: `${D.disBorc} + ${debtGaps235.debtToCrisis} + ${debtGaps235.crisisToControl} = ${D.duyunUmumiye}. ${D.baltaLimani} yılında dış borç durumu “${debtStateAt235(D.baltaLimani)}” çıkar.`,
    pitfall: "1838 Balta Limanı’nı ilk dış borç sözleşmesi veya 1854 borçlanmasını Düyûn-ı Umûmiyenin kuruluş yılı saymak.",
  },
  {
    title: "Yılsız kurumları işlev ipuçlarıyla daralt",
    prompt: `Aday kurumlar: ${list(SOCIO_INST_LIST235)}. İpucu sözlüğü: ${Object.entries(SOCIO_CLUES235).map(([k, cs]) => `“${k}” → ${cs.join(" / ")}`).join("; ")}. Dört kayıt veriliyor: ${socioInstRecords235.map((r) => `${r.id}) ${r.text}`).join(" ")} Her kayıt hangi kurum veya kurumlarla uyumludur?`,
    strategy: "Her ipucunun aday kümesini yaz ve kesiştir. Yalnız genel alan sözcüğü geçiyorsa adayları elemeye zorlama.",
    steps: [
      { label: "A kaydı", expression: `ekonomi → ${sA.candidates.join(", ")}`, explanation: "Tarım kredisi, teknik sanayi eğitimi ve borç tahsili aynı alan başlığında üç ayrı kurumdur." },
      { label: "B kaydı", expression: `{ekonomi} ∩ {teknik iş gücü} = {${sB.candidates[0]}}`, explanation: "İkinci ipucu aday sayısını üçten bire indirir." },
      { label: "C ve D kayıtları", expression: `C → ${sC.candidates[0]}; D → ${sD.candidates[0]}`, explanation: "Eğitim içindeki sivil yönetici görevi Mülkiyeyi, alacaklı adına vergi tahsili Düyûn-ı Umûmiyeyi ayırır." },
    ],
    answer: `A: kesin seçilemez; ${sA.candidates.length} aday kalır (${and(sA.candidates)}). B: ${sB.candidates[0]}. C: ${sC.candidates[0]}. D: ${sD.candidates[0]}.`,
    check: `A’da tek genel ipucu ${sA.candidates.length} kurum bırakır; B, C ve D’de işlev ipucu birer kuruma iner.`,
    pitfall: "Ekonomiyle ilgili her kurumu yerli sanayi teşviki veya her okulu aynı mesleği yetiştiren tek tip kurum saymak.",
  },
];

export const socioSupplement235 = {
  title: socioSection235.title,
  figureTitle: socioSection235.title,
  paragraphs: socioSection235.paragraphs,
  summary: `${socioEvents235.map((e) => `${D[e.key]} ${e.short}`).join(" → ")}. Borç eşikleri: ${D.disBorc} borç, ${D.odemeKrizi} kriz, ${D.duyunUmumiye} gelir denetimi (${debtGaps235.debtToControl} yıl). Yılsız kurumları işleviyle ayır: Ziraat tarım kredisi, sanayi mektebi teknik iş gücü, Mülkiye sivil yönetici, Tıbbiye hekim.`,
  appendSection: true as const,
  table: socioTable,
  examples: socioExamples235,
};

/* =================================================================
 * 2 · 20. yüzyıl başlarında Osmanlı ve dünya: cepheler ve bloklar
 * ================================================================= */

export type FrontKind235 = "İleri harekât" | "Savunma" | "Sınır dışı yardım";
export const FRONT_KINDS235: readonly FrontKind235[] = ["İleri harekât", "Savunma", "Sınır dışı yardım"];
export interface Front235 {
  name: string;
  short: string;
  inBorders: boolean;
  offensive: boolean;
  opponent: string;
  goal: string;
  phase: string;
}
export const fronts235: readonly Front235[] = [
  { name: "Kafkas", short: "Kafkas", inBorders: true, offensive: true, opponent: "Rusya", goal: "Doğu sınırı, kaybedilen yerler ve bölgesel bağlantı", phase: `Sarıkamış ağır kayıp; ${D.kutulAmare} Muş–Bitlis; ${D.mondros} Brest-Litovsk` },
  { name: "Kanal", short: "Kanal", inBorders: true, offensive: true, opponent: "İngiltere", goal: "Süveyş ulaşım hattını tehdit ve Mısır’a yönelme", phase: "Başarısızlık sonrası güneyde savunma öne çıktı" },
  { name: "Çanakkale", short: "Çanakkale", inBorders: true, offensive: false, opponent: "İtilaf kuvvetleri", goal: "Boğazlar ve başkenti koruma, Rusya bağlantısını önleme", phase: `${D.canakkale1915} deniz harekâtı ve Gelibolu kara savunması` },
  { name: "Irak", short: "Irak", inBorders: true, offensive: false, opponent: "İngiltere", goal: "Basra, petrol ve stratejik bağlantıları koruma", phase: `${D.kutulAmare} Kutü’l-Amâre başarısı; ${D.rusyaDevrim1917} Bağdat’ın kaybı` },
  { name: "Suriye-Filistin", short: "Suriye-Filistin", inBorders: true, offensive: false, opponent: "İngiltere", goal: "Kanal sonrası güney hattını savunma", phase: `İngiliz ilerleyişi ve ${D.mondros} yenilgisi` },
  { name: "Hicaz-Yemen", short: "Hicaz-Yemen", inBorders: true, offensive: false, opponent: "İsyanlar ve İngiltere", goal: "Uzak güney hattında denetimi koruma", phase: "İsyanlar ve ikmal güçlükleri" },
  { name: "Galiçya, Romanya, Makedonya", short: "Galiçya–Makedonya", inBorders: false, offensive: false, opponent: "İtilaf cepheleri", goal: "Ana sınırlar dışında müttefiklere askerî yardım", phase: "Sınır dışı destek; ana yurt savunması değil" },
];
/** Cephe türü yalnız sınır içi/dışı ve harekât yönü özelliklerinden kuralla çıkar. */
export const frontKindOf235 = (f: Front235): FrontKind235 =>
  !f.inBorders ? "Sınır dışı yardım" : f.offensive ? "İleri harekât" : "Savunma";

const frontsByKind = (k: FrontKind235) => fronts235.filter((f) => frontKindOf235(f) === k);
const frontsTable = {
  layout: "table" as const,
  headers: ["Cephe", "Tür (kural)", "Karşı taraf veya koşul", "Hedef veya odak (ders)", "Öne çıkan evre veya sonuç"],
  rows: fronts235.map((f) => [f.name, frontKindOf235(f), f.opponent, f.goal, f.phase]),
};

export const FRONT_CLUES235: Record<string, readonly string[]> = {
  İngiltere: ["Kanal", "Irak", "Suriye-Filistin", "Hicaz-Yemen"],
  "1916 başarısı": ["Kafkas", "Irak"],
  "Kutü’l-Amâre": ["Irak"],
  "Süveyş bağlantısı": ["Kanal"],
  "1915 deniz ve Gelibolu": ["Çanakkale"],
  "sınır dışı müttefik yardımı": ["Galiçya, Romanya, Makedonya"],
};
export const frontCandidates235 = (clues: readonly string[]) =>
  fronts235.filter((f) => clues.every((c) => (FRONT_CLUES235[c] ?? []).includes(f.name))).map((f) => f.name);

/* Yıl bazlı taraf durumu modeli (1882–1918, bütün yıllar ders metninden). */
export type BlocStatus235 = "Üçlü İttifak (savaş öncesi)" | "Tarafsız" | "İttifak (savaşan)" | "İtilaf (savaşan)" | "Devrim ve barış arayışı" | "Brest-Litovsk ile resmî çekiliş";
export interface PowerShift235 {
  country: string;
  transitions: readonly { key: DateKey235; status: BlocStatus235 }[];
}
export const POWER_SHIFTS235: readonly PowerShift235[] = [
  { country: "İtalya", transitions: [{ key: "ucluIttifak", status: "Üçlü İttifak (savaş öncesi)" }, { key: "dunyaSavasiGiris", status: "Tarafsız" }, { key: "canakkale1915", status: "İtilaf (savaşan)" }] },
  { country: "Osmanlı", transitions: [{ key: "dunyaSavasiGiris", status: "İttifak (savaşan)" }] },
  { country: "Bulgaristan", transitions: [{ key: "canakkale1915", status: "İttifak (savaşan)" }] },
  { country: "ABD", transitions: [{ key: "rusyaDevrim1917", status: "İtilaf (savaşan)" }] },
  { country: "Rusya", transitions: [{ key: "dunyaSavasiGiris", status: "İtilaf (savaşan)" }, { key: "rusyaDevrim1917", status: "Devrim ve barış arayışı" }, { key: "mondros", status: "Brest-Litovsk ile resmî çekiliş" }] },
];
export const powerStatusAt235 = (country: string, year: number): BlocStatus235 | "Henüz savaşa girmedi" => {
  const row = POWER_SHIFTS235.find((p) => p.country === country);
  guard(Boolean(row), `tanımsız devlet: ${country}`);
  const past = row!.transitions.filter((t) => D[t.key] <= year);
  return past.length ? past[past.length - 1].status : "Henüz savaşa girmedi";
};

export const chain1908Keys235: readonly DateKey235[] = ["mesrutiyet1908", "trablusgarp", "usi", "dunyaSavasiGiris", "mondros"];
export const chain1908Labels235: Record<string, string> = {
  mesrutiyet1908: "II. Meşrutiyet",
  trablusgarp: "Trablusgarp’ın başlaması",
  usi: "Uşi ve I. Balkan Savaşı",
  dunyaSavasiGiris: "I. Dünya Savaşı’na giriş",
  mondros: "Mondros Ateşkesi",
};
export const chain1908Gaps235 = chain1908Keys235.slice(1).map((k, i) => ({
  from: chain1908Keys235[i],
  to: k,
  gap: D[k] - D[chain1908Keys235[i]],
}));

guard(frontsByKind("İleri harekât").length === 2 && frontsByKind("Savunma").length === 4 && frontsByKind("Sınır dışı yardım").length === 1, "yedi cephe 2 ileri harekât, 4 savunma ve 1 sınır dışı yardım olarak ayrılır");
guard(frontCandidates235(["1916 başarısı"]).length === 2 && frontCandidates235(["1916 başarısı", "İngiltere"]).join() === "Irak", "1916 başarısı Kafkas ve Irak’a uyar; İngiltere Irak’ı seçer");
guard(powerStatusAt235("İtalya", D.dunyaSavasiGiris) === "Tarafsız" && powerStatusAt235("İtalya", D.canakkale1915) === "İtilaf (savaşan)", "İtalya 1914’te tarafsız, 1915’te İtilaf yanındadır");
guard(powerStatusAt235("Rusya", D.rusyaDevrim1917) === "Devrim ve barış arayışı" && powerStatusAt235("Rusya", D.mondros) === "Brest-Litovsk ile resmî çekiliş", "Rusya’nın 1917 devrimi ile 1918 Brest-Litovsk çekilişi ayrı yıllardır");
guard(chain1908Gaps235.reduce((s, g) => s + g.gap, 0) === D.mondros - D.mesrutiyet1908, "1908–1918 zincir farkları toplamı 10 yıla eşittir");

export const frontsSection235: GuideSection = {
  title: "I. Dünya Savaşı cephe haritası: tür, taraf, hedef ve evreler",
  paragraphs: [
    `Tablodaki ${fronts235.length} cephe başlığı iki yapısal özelliğe göre kuralla ayrılır: ana sınırlar içinde mi, yoksa müttefiklere sınır dışı yardım mı; sınır içindekilerden hangileri ileri harekât, hangileri savunmadır? Bu kural ${frontsByKind("İleri harekât").length} ileri harekât (${and(frontsByKind("İleri harekât").map((f) => f.name))}), ${frontsByKind("Savunma").length} savunma (${list(frontsByKind("Savunma").map((f) => f.name))}) ve ${frontsByKind("Sınır dışı yardım").length} sınır dışı yardım (${frontsByKind("Sınır dışı yardım")[0].name}) üretir.`,
    `Aynı cephede farklı yıllarda farklı sonuçlar oluşabilir: Irak’ta ${D.kutulAmare} Kutü’l-Amâre başarısını ${D.rusyaDevrim1917} Bağdat’ın kaybı izledi; Kafkas’ta Sarıkamış ağır kaybı ile ${D.kutulAmare} Muş–Bitlis görevleri ayrı evrelerdir. Bu yüzden bir cephedeki tek bir başarı ya da hedef cümlesi, bütün savaşın sonucunu vermez.`,
    `Cephe haritası, ${D.mesrutiyet1908}–${D.mondros} arasındaki ${D.mondros - D.mesrutiyet1908} yıllık dönüşümün parçasıdır: ${D.mesrutiyet1908} II. Meşrutiyet (${D.otuzBirMart} 31 Mart Olayı), ${D.trablusgarp}–${D.usi} Trablusgarp ve Uşi, ${D.usi}–${D.londra1913} Balkan savaşları, ${D.dunyaSavasiGiris} savaşa giriş ve 30 Ekim ${D.mondros} Mondros Ateşkesi. Barış düzenlemesi ise ${D.sevr1920} Sevr’le kalıcılaşmadı; ${D.lozan1923} Lozan yeni çerçeve kurdu.`,
  ],
  table: frontsTable,
};

export const frontRecords235 = [
  { id: "A", text: "1916’da Osmanlı birliklerinin yerel başarısı anlatılıyor.", clues: ["1916 başarısı"] },
  { id: "B", text: "1916 başarısı İngiltere’ye karşı elde ediliyor.", clues: ["1916 başarısı", "İngiltere"] },
  { id: "C", text: "İngiltere’nin Süveyş bağlantısı hedef alınıyor.", clues: ["İngiltere", "Süveyş bağlantısı"] },
  { id: "D", text: "Osmanlı birlikleri ana sınırlar dışında müttefiklere yardım ediyor.", clues: ["sınır dışı müttefik yardımı"] },
] as const;
export const frontAnswers235 = frontRecords235.map((r) => ({ ...r, candidates: frontCandidates235(r.clues) }));
const [fA, fB, fC, fD] = frontAnswers235;
guard(fA.candidates.length === 2 && [fB, fC, fD].every((x) => x.candidates.length === 1), "A iki cephe bırakır, B–D tek cepheye iner");

export const blocCheck235 = [
  { country: "İtalya", year: D.dunyaSavasiGiris },
  { country: "İtalya", year: D.canakkale1915 },
  { country: "Bulgaristan", year: D.canakkale1915 },
  { country: "ABD", year: D.rusyaDevrim1917 },
  { country: "Rusya", year: D.mondros },
].map((q) => ({ ...q, status: powerStatusAt235(q.country, q.year) }));

export const frontsExamples235: WorkedExample[] = [
  {
    title: "Dört cephe kanıtı: ipucu kesişimi ve tür kuralı",
    prompt: `İpucu sözlüğü: ${Object.entries(FRONT_CLUES235).map(([k, cs]) => `“${k}” → ${cs.join(" / ")}`).join("; ")}. Dört kanıt kartı veriliyor: ${frontRecords235.map((r) => `${r.id}) ${r.text}`).join(" ")} Her kart hangi cephe veya cephelerle uyumludur? Tek cepheye inen kartların kurala göre türü nedir?`,
    strategy: "Önce ipuçlarının aday kümelerini kesiştir. Tek cepheye inen satırlarda sınır içi/dışı ve ileri harekât/savunma ayrımını uygula.",
    steps: [
      { label: "A kartı", expression: `1916 başarısı → ${fA.candidates.join(", ")}`, explanation: "1916’da Kafkas’ta Muş–Bitlis, Irak’ta Kutü’l-Amâre vardır; tek ipucu iki cepheyi açık bırakır." },
      { label: "B kartı", expression: `{Kafkas, Irak} ∩ {İngiltere cepheleri} = {${fB.candidates[0]}}`, explanation: `Karşı taraf İngiltere olunca Irak kalır; türü: ${lowerFirst(frontKindOf235(fronts235.find((f) => f.name === fB.candidates[0])!))}.` },
      { label: "C ve D kartları", expression: `C → ${fC.candidates[0]} (${frontKindOf235(fronts235.find((f) => f.name === fC.candidates[0])!)}); D → ${fD.candidates[0]} (${frontKindOf235(fronts235.find((f) => f.name === fD.candidates[0])!)})`, explanation: "Kanal ileri harekât, Galiçya–Romanya–Makedonya sınır dışı yardımdır." },
    ],
    answer: `A: kesin seçilemez; ${fA.candidates.length} aday (${and(fA.candidates)}). B: ${fB.candidates[0]} (${lowerFirst(frontKindOf235(fronts235.find((f) => f.name === fB.candidates[0])!))}). C: ${fC.candidates[0]} (${lowerFirst(frontKindOf235(fronts235.find((f) => f.name === fC.candidates[0])!))}). D: ${fD.candidates[0]} (${lowerFirst(frontKindOf235(fronts235.find((f) => f.name === fD.candidates[0])!))}).`,
    check: `B’de ${D.kutulAmare} başarısı cephenin son evresi değildir; ${D.rusyaDevrim1917}’de Bağdat kaybedilmiştir. C’de hedef Süveyş’i kesmektir, gerçekleşen sonuç başarısızlıktır.`,
    pitfall: "Sadece yıl ya da karşı taraf adına bakarak birden çok cepheye uyan bir kanıtı tek cepheye indirmek.",
  },
  {
    title: `${D.mesrutiyet1908}–${D.mondros} kırılma zinciri ve yıl bazlı taraf konumu`,
    prompt: `Beş kırılma yılı: ${chain1908Keys235.map((k) => `${D[k]} ${chain1908Labels235[k]}`).join(" · ")}. Ardışık aralıkları ve toplam süreyi hesapla. Ardından şu beş devlet–yıl çiftinin o yıldaki fiilî konumunu belirle: ${blocCheck235.map((q) => `${q.country} (${q.year})`).join(", ")}.`,
    strategy: "Ardışık yılları çıkarıp toplamla denetle. Devlet konumlarını sabit blok etiketiyle değil, sorulan yıla kadar gerçekleşen son karar veya antlaşmayla oku.",
    steps: [
      { label: "Zincir aralıkları", expression: chain1908Gaps235.map((g) => `${D[g.to]} − ${D[g.from]} = ${g.gap}`).join("; "), explanation: `Toplam süre: ${D.mondros} − ${D.mesrutiyet1908} = ${D.mondros - D.mesrutiyet1908} yıl.` },
      { label: `${D.dunyaSavasiGiris} ve ${D.canakkale1915}`, expression: `İtalya ${D.dunyaSavasiGiris} → ${blocCheck235[0].status}; İtalya ${D.canakkale1915} → ${blocCheck235[1].status}; Bulgaristan ${D.canakkale1915} → ${blocCheck235[2].status}`, explanation: `${D.ucluIttifak} Üçlü İttifak üyeliği İtalya’yı ${D.dunyaSavasiGiris}’te fiilen savaşa sokmamıştır.` },
      { label: `${D.rusyaDevrim1917} ve ${D.mondros}`, expression: `ABD ${D.rusyaDevrim1917} → ${blocCheck235[3].status}; Rusya ${D.mondros} → ${blocCheck235[4].status}`, explanation: `Rusya’da devrim ve barış arayışı ${D.rusyaDevrim1917}’de, resmî çekiliş ${D.mondros} Brest-Litovsk’tadır.` },
    ],
    answer: `Aralıklar: ${chain1908Gaps235.map((g) => `${g.gap} yıl`).join(", ")} (toplam ${D.mondros - D.mesrutiyet1908} yıl). Konumlar: ${blocCheck235.map((q) => `${q.country} (${q.year}): ${q.status}`).join("; ")}.`,
    check: `Aralıkların toplamı ${chain1908Gaps235.map((g) => g.gap).join(" + ")} = ${chain1908Gaps235.reduce((s, g) => s + g.gap, 0)} = ${D.mondros} − ${D.mesrutiyet1908}.`,
    pitfall: "Savaş öncesi 1882 Üçlü İttifak üyeliğinden 1914’te İtalya’nın Almanya yanında savaştığını varsaymak.",
  },
];

export const frontsSupplement235 = {
  title: frontsSection235.title,
  figureTitle: frontsSection235.title,
  paragraphs: frontsSection235.paragraphs,
  summary: `İleri harekât: ${and(frontsByKind("İleri harekât").map((f) => f.name))}. Savunma: ${list(frontsByKind("Savunma").map((f) => f.name))}. Sınır dışı yardım: ${frontsByKind("Sınır dışı yardım")[0].name}. ${D.mesrutiyet1908}–${D.mondros} zinciri ${D.mondros - D.mesrutiyet1908} yıl; İtalya ${D.dunyaSavasiGiris} tarafsız, ${D.canakkale1915} İtilaf; Rusya ${D.rusyaDevrim1917} devrim, ${D.mondros} Brest-Litovsk.`,
  appendSection: true as const,
  table: frontsTable,
  examples: frontsExamples235,
};

/* =================================================================
 * 3 · Millî Mücadele: 1919–1923 kronoloji, tür ve meclis durumu
 * ================================================================= */

export type MilliKind235 = "Örgütlenme" | "Egemenlik kurumu" | "Askerî muharebe" | "Diplomatik belge";
export const MILLI_KINDS235: readonly MilliKind235[] = ["Örgütlenme", "Egemenlik kurumu", "Askerî muharebe", "Diplomatik belge"];
export interface MilliEvent235 {
  id: string;
  date: Ymd235;
  dateLabel: string;
  name: string;
  short: string;
  kind: MilliKind235;
  feature: string;
}
const milliEvents235Raw: readonly MilliEvent235[] = [
  { id: "lozan", date: { year: D.lozanBaris, month: 7, day: 24 }, dateLabel: `24 Temmuz ${D.lozanBaris}`, name: "Lozan Barış Antlaşması", short: "Lozan Barışı", kind: "Diplomatik belge", feature: "Kapitülasyonlar kalktı, kalıcı barış kuruldu; Musul sonraya kaldı" },
  { id: "amasya", date: { year: D.milliBaslangic, month: 6, day: 22 }, dateLabel: `22 Haziran ${D.milliBaslangic}`, name: "Amasya Genelgesi", short: "Amasya Gen.", kind: "Örgütlenme", feature: "Tehlike, gerekçe, milletin azim-kararı ve Sivas kongresi çağrısı" },
  { id: "tbmm", date: { year: D.tbmmAcilis, month: 4, day: 23 }, dateLabel: `23 Nisan ${D.tbmmAcilis}`, name: "TBMM’nin açılması", short: "TBMM açıldı", kind: "Egemenlik kurumu", feature: "Millet egemenliği, güçler birliği ve meclis hükûmeti sistemi" },
  { id: "sakarya", date: { year: D.teskilatEsasiye, month: 8, day: 23 }, dateLabel: `23 Ağustos ${D.teskilatEsasiye}`, name: "Sakarya Muharebesi", short: "Sakarya", kind: "Askerî muharebe", feature: "Yunan ilerleyişi durduruldu; ardından Kars ve 20 Ekim Ankara" },
  { id: "sivas", date: { year: D.milliBaslangic, month: 9, day: 4 }, dateLabel: `4–11 Eylül ${D.milliBaslangic}`, name: "Sivas Kongresi", short: "Sivas Kong.", kind: "Örgütlenme", feature: "Cemiyetler birleşti, Temsil Heyeti ulusallaştı, manda reddedildi" },
  { id: "gumru", date: { year: D.tbmmAcilis, month: 12, day: 3 }, dateLabel: `Aralık ${D.tbmmAcilis}`, name: "Gümrü Antlaşması", short: "Gümrü Ant.", kind: "Diplomatik belge", feature: "Doğu Cephesi’nde Ermenistan’la; TBMM hükûmetinin ilk antlaşması" },
  { id: "misak", date: { year: D.tbmmAcilis, month: 1, day: 28 }, dateLabel: `28 Ocak ${D.tbmmAcilis}`, name: "Misak-ı Millî", short: "Misak-ı Millî", kind: "Diplomatik belge", feature: "Son Osmanlı Mebusan Meclisi kabul etti; ulusal sınır ve bağımsızlık" },
  { id: "teskilat", date: { year: D.teskilatEsasiye, month: 1, day: 20 }, dateLabel: `20 Ocak ${D.teskilatEsasiye}`, name: "Teşkilat-ı Esasiye Kanunu", short: "1921 Anayasası", kind: "Egemenlik kurumu", feature: "Millî egemenlik esasının anayasal düzeyde ifadesi" },
];
export const milliEvents235 = [...milliEvents235Raw].sort((a, b) => ymdCode235(a.date) - ymdCode235(b.date));

export type MilliAssembly235 = "TBMM henüz açılmadı" | "TBMM açık, anayasa öncesi" | "TBMM ve 1921 Anayasası var";
export const MILLI_TBMM_DATE235: Ymd235 = { year: D.tbmmAcilis, month: 4, day: 23 };
export const MILLI_CONST_DATE235: Ymd235 = { year: D.teskilatEsasiye, month: 1, day: 20 };
export const milliAssemblyAt235 = (d: Ymd235): MilliAssembly235 => {
  const c = ymdCode235(d);
  if (c >= ymdCode235(MILLI_CONST_DATE235)) return "TBMM ve 1921 Anayasası var";
  if (c >= ymdCode235(MILLI_TBMM_DATE235)) return "TBMM açık, anayasa öncesi";
  return "TBMM henüz açılmadı";
};

const milliTable = {
  layout: "table" as const,
  headers: ["Tarih", "Olay veya belge", "Tür", "Ayırt edici nitelik (ders)", "Meclis ve anayasa durumu"],
  rows: milliEvents235.map((e) => [e.dateLabel, e.name, e.kind, e.feature, milliAssemblyAt235(e.date)]),
};

const milliBeforeTbmm = milliEvents235.filter((e) => milliAssemblyAt235(e.date) === "TBMM henüz açılmadı");
const milliBetween = milliEvents235.filter((e) => milliAssemblyAt235(e.date) === "TBMM açık, anayasa öncesi");
const milliAfterConst = milliEvents235.filter((e) => milliAssemblyAt235(e.date) === "TBMM ve 1921 Anayasası var");

/* Örnek 1 için beş ayrı kart (tamamı ders metninden). */
export const milliExtraCards235 = [
  { name: "Sevr metninin imzalanması", date: { year: D.tbmmAcilis, month: 8, day: 10 }, dateLabel: `10 Ağustos ${D.tbmmAcilis}`, docType: "TBMM’ce reddedilen, yürürlüğe girmeyen imza" },
  { name: "Misak-ı Millî’nin kabulü", date: { year: D.tbmmAcilis, month: 1, day: 28 }, dateLabel: `28 Ocak ${D.tbmmAcilis}`, docType: "Son Osmanlı Mebusan Meclisi kararı" },
  { name: "Ankara Antlaşması (Fransa)", date: { year: D.teskilatEsasiye, month: 10, day: 20 }, dateLabel: `20 Ekim ${D.teskilatEsasiye}`, docType: "Güney Cephesi diplomatik antlaşması" },
  { name: "Mudanya Ateşkesi", date: { year: D.buyukTaarruz, month: 10, day: 11 }, dateLabel: `11 Ekim ${D.buyukTaarruz}`, docType: "Çatışmayı durduran ateşkes" },
  { name: "İstanbul’un resmen işgali", date: { year: D.tbmmAcilis, month: 3, day: 16 }, dateLabel: `16 Mart ${D.tbmmAcilis}`, docType: "Mebusan Meclisini çalışamaz kılan işgal" },
] as const;
export const milliExtraSorted235 = [...milliExtraCards235].sort((a, b) => ymdCode235(a.date) - ymdCode235(b.date));

/* Örnek 2 için üç cephe sınıflayıcısı. */
export type MilliFront235 = "Doğu Cephesi" | "Güney Cephesi" | "Batı Cephesi";
export const MILLI_FRONTS235: readonly { name: MilliFront235; opponent: string; force: string; doc: string }[] = [
  { name: "Doğu Cephesi", opponent: "Ermenistan", force: "Kâzım Karabekir komutasındaki düzenli birlikler", doc: `Aralık ${D.tbmmAcilis} Gümrü` },
  { name: "Güney Cephesi", opponent: "Fransa", force: "Antep, Maraş, Urfa yerel şehir direnişi", doc: `20 Ekim ${D.teskilatEsasiye} Ankara` },
  { name: "Batı Cephesi", opponent: "Yunan kuvvetleri", force: "Kuvay-ı Millîyeden düzenli orduya geçiş", doc: `11 Ekim ${D.buyukTaarruz} Mudanya` },
];
export const MILLI_FRONT_CLUES235: Record<string, readonly MilliFront235[]> = {
  "düzenli birlik": ["Doğu Cephesi", "Batı Cephesi"],
  "yerel şehir direnişi": ["Güney Cephesi"],
  Ermenistan: ["Doğu Cephesi"],
  Fransa: ["Güney Cephesi"],
  "Tekâlif-i Millîye": ["Batı Cephesi"],
  "Doğu Trakya’nın devri": ["Batı Cephesi"],
};
export const milliFrontCandidates235 = (clues: readonly string[]) =>
  MILLI_FRONTS235.filter((f) => clues.every((c) => (MILLI_FRONT_CLUES235[c] ?? []).includes(f.name))).map((f) => f.name);

export const milliFrontRecords235 = [
  { id: "A", text: "Cephede düzenli birlikler savaşıyor.", clues: ["düzenli birlik"] },
  { id: "B", text: "Düzenli birlikler Ermenistan kuvvetleriyle karşılaşıyor.", clues: ["düzenli birlik", "Ermenistan"] },
  { id: "C", text: "Yerel şehir direnişi Fransa işgaline karşı sürüyor.", clues: ["yerel şehir direnişi", "Fransa"] },
  { id: "D", text: "Düzenli birlikler için Tekâlif-i Millîye kaynak seferberliği yapılıyor.", clues: ["düzenli birlik", "Tekâlif-i Millîye"] },
] as const;
export const milliFrontAnswers235 = milliFrontRecords235.map((r) => ({ ...r, candidates: milliFrontCandidates235(r.clues) }));
const [mfA, mfB, mfC, mfD] = milliFrontAnswers235;

guard(milliEvents235.every((e, i) => i === 0 || ymdCode235(milliEvents235[i - 1].date) < ymdCode235(e.date)), "Millî Mücadele tablosu gün–ay–yıl sırasındadır");
guard(milliBeforeTbmm.map((e) => e.id).join() === "amasya,sivas,misak", "Amasya, Sivas ve Misak-ı Millî TBMM açılışından öncedir");
guard(milliBetween.map((e) => e.id).join() === "tbmm,gumru", "Gümrü Antlaşması TBMM’den sonra ama 1921 Anayasası’ndan öncedir");
guard(milliAfterConst.map((e) => e.id).join() === "teskilat,sakarya,lozan", "Teşkilat-ı Esasiye, Sakarya ve Lozan üçüncü evrededir");
guard(mfA.candidates.length === 2 && [mfB, mfC, mfD].every((x) => x.candidates.length === 1), "düzenli birlik tek başına Doğu ve Batı’yı açık bırakır");

export const milliSection235: GuideSection = {
  title: `${D.milliBaslangic}–${D.lozanBaris} Millî Mücadele kronolojisi: tür ve meclis durumu`,
  paragraphs: [
    `Tablo ${milliEvents235.length} temel olayı yalnız gün–ay–yıl sırasıyla dizer: ${milliEvents235[0].dateLabel} ${milliEvents235[0].name}’nden ${milliEvents235[milliEvents235.length - 1].dateLabel} ${milliEvents235[milliEvents235.length - 1].name}’na kadar. Son sütun iki kurumsal eşikle kuralla hesaplanır: 23 Nisan ${D.tbmmAcilis} (TBMM’nin açılması) ve 20 Ocak ${D.teskilatEsasiye} (Teşkilat-ı Esasiye Kanunu).`,
    `Bu kural sık yapılan iki kronoloji hatasını önler. Birincisi, 28 Ocak ${D.tbmmAcilis} Misak-ı Millî henüz TBMM açılmadan Son Osmanlı Mebusan Meclisinde kabul edilmiştir (${milliBeforeTbmm.length} satır TBMM öncesindedir: ${list(milliBeforeTbmm.map((e) => e.name))}). İkincisi, Aralık ${D.tbmmAcilis} Gümrü Antlaşması TBMM hükûmetinin ilk antlaşmasıdır ancak 20 Ocak ${D.teskilatEsasiye} Anayasası’ndan önce imzalanmıştır.`,
    `Üçüncü sütun örgütlenme, egemenlik kurumu, askerî muharebe ve diplomatik belgeyi ayırır. 10 Ağustos ${D.tbmmAcilis} Sevr metninin Osmanlı heyetince imzalanması TBMM’nin onayladığı veya uygulanan bir barış düzeni değildir; 11 Ekim ${D.buyukTaarruz} Mudanya ateşkestir; kalıcı barış çerçevesi 24 Temmuz ${D.lozanBaris} Lozan’la kurulmuştur.`,
  ],
  table: milliTable,
};

export const milliExamples235: WorkedExample[] = [
  {
    title: "Beş kartı gün–ay–yıl sırasına koy, meclis evresini ve belge türünü bul",
    prompt: `Beş kart karışık verilmiştir: ${milliExtraCards235.map((c) => `${c.name} (${c.dateLabel})`).join(" · ")}. Kartları kronolojik sırala. Her kartın 23 Nisan ${D.tbmmAcilis} TBMM açılışı ve 20 Ocak ${D.teskilatEsasiye} Teşkilat-ı Esasiye eşiklerine göre meclis durumu nedir? Hangisi ateşkestir, hangisi TBMM’nin reddettiği imzadır?`,
    strategy: "Aynı yıldaki kartları ay ve günle sırala. Sonra her kartın tarihini 23 Nisan 1920 ve 20 Ocak 1921 ile karşılaştır.",
    steps: [
      { label: "Sırala", expression: milliExtraSorted235.map((c) => c.dateLabel).join(" → "), explanation: milliExtraSorted235.map((c) => c.name).join(" → ") + "." },
      { label: "Meclis durumu", expression: milliExtraSorted235.map((c) => `${c.name}: ${milliAssemblyAt235(c.date)}`).join("; "), explanation: `${D.tbmmAcilis} içindeki ilk iki kart (Ocak ve Mart) TBMM öncesinde, Ağustos kartı TBMM açık ama anayasa öncesindedir.` },
      { label: "Belge türü", expression: `Reddedilen imza: Sevr (10 Ağustos ${D.tbmmAcilis}); ateşkes: Mudanya (11 Ekim ${D.buyukTaarruz})`, explanation: "Ankara (20 Ekim 1921) Güney Cephesi antlaşması, Misak-ı Millî Mebusan Meclisi kararıdır." },
    ],
    answer: `Sıra: ${milliExtraSorted235.map((c) => `${c.name} (${c.dateLabel} — ${milliAssemblyAt235(c.date)})`).join(" → ")}. Ateşkes: Mudanya; TBMM’nin reddettiği imza: Sevr.`,
    check: `${D.tbmmAcilis} yılına üç kart düşer: 28 Ocak < 16 Mart < 23 Nisan (TBMM) < 10 Ağustos. ${D.teskilatEsasiye} ve ${D.buyukTaarruz} kartları 20 Ocak ${D.teskilatEsasiye} sonrasındadır.`,
    pitfall: "Aynı yıl (1920) içinde oldukları için Misak-ı Millî’yi TBMM’nin kabul ettiğini veya Sevr’i TBMM’nin onayladığını sanmak.",
  },
  {
    title: "Üç cephe, tek kural: “düzenli birlik” ipucu yetiyor mu?",
    prompt: `Üç cephe adaydır: ${MILLI_FRONTS235.map((f) => `${f.name} (${f.opponent}; ${f.force}; ${f.doc})`).join(" · ")}. İpuçları: ${Object.entries(MILLI_FRONT_CLUES235).map(([k, cs]) => `“${k}” → ${cs.join(" / ")}`).join("; ")}. Dört kanıt veriliyor: ${milliFrontRecords235.map((r) => `${r.id}) ${r.text}`).join(" ")} Her kanıt hangi cephe veya cephelerle uyumludur?`,
    strategy: "Kuvvet türü ipucunun kaç cepheye uyduğunu yaz; tek cephe için karşı tarafı, coğrafyayı veya belgeyi kesiştir.",
    steps: [
      { label: "A kanıtı", expression: `düzenli birlik → ${mfA.candidates.join(", ")}`, explanation: "Doğu’da Kâzım Karabekir’in düzenli birlikleri, Batı’da kurulan düzenli ordu vardır; tek ipucu iki cepheyi ayırmaz." },
      { label: "B ve D kanıtları", expression: `B → ${mfB.candidates[0]}; D → ${mfD.candidates[0]}`, explanation: "Ermenistan Doğu’yu, Tekâlif-i Millîye Sakarya hazırlığındaki Batı’yı seçer." },
      { label: "C kanıtı", expression: `{yerel şehir direnişi} ∩ {Fransa} = {${mfC.candidates[0]}}`, explanation: `Güney Cephesi 20 Ekim ${D.teskilatEsasiye} Ankara Antlaşması’yla kapanır.` },
    ],
    answer: `A: kesin seçilemez; ${mfA.candidates.length} aday (${and(mfA.candidates)}). B: ${mfB.candidates[0]}. C: ${mfC.candidates[0]}. D: ${mfD.candidates[0]}.`,
    check: `A’da iki aday kalır; B, C ve D birer cepheye iner. Her cephenin kapatıcı belgesi de ayrıdır (Gümrü, Ankara, Mudanya).`,
    pitfall: "Düzenli birlik geçen her soruyu yalnız Batı Cephesi saymak ve Doğu Cephesi’ndeki düzenli birlikleri unutmak.",
  },
];

export const milliSupplement235 = {
  title: milliSection235.title,
  figureTitle: milliSection235.title,
  paragraphs: milliSection235.paragraphs,
  summary: `${milliEvents235.map((e) => `${e.dateLabel} ${e.short}`).join(" → ")}. Eşik: 23 Nisan ${D.tbmmAcilis} TBMM, 20 Ocak ${D.teskilatEsasiye} Teşkilat-ı Esasiye. Misak-ı Millî TBMM öncesinde, Gümrü Anayasa öncesinde; Doğu (Gümrü), Güney (Ankara), Batı (Mudanya) ayrı cephelerdir.`,
  appendSection: true as const,
  table: milliTable,
  examples: milliExamples235,
};

/* =================================================================
 * 4 · Atatürkçülük ve Türk inkılabı: çoklu ilke matrisi ve hak sırası
 * ================================================================= */

export type Principle235 = "Cumhuriyetçilik" | "Milliyetçilik" | "Halkçılık" | "Devletçilik" | "Laiklik" | "İnkılapçılık";
export const PRINCIPLES235: readonly Principle235[] = [
  "Cumhuriyetçilik",
  "Milliyetçilik",
  "Halkçılık",
  "Devletçilik",
  "Laiklik",
  "İnkılapçılık",
];
export type ReformArea235 = "Siyasal yönetim" | "Hukuk ve laiklik" | "Eğitim ve kültür" | "Ekonomi ve toplum";
export interface InkilapRow235 {
  key: DateKey235;
  name: string;
  short: string;
  area: ReformArea235;
  principles: readonly Principle235[];
  limit: string;
}
export const inkilapRows235: readonly InkilapRow235[] = [
  { key: "saltanatKaldirildi", name: "Saltanatın kaldırılması (1 Kasım)", short: "Saltanat", area: "Siyasal yönetim", principles: ["Cumhuriyetçilik", "Laiklik"], limit: `Hanedan yönetimi bitti; halifelik ${D.ucMart}’te ayrıca kaldırıldı` },
  { key: "cumhuriyetIlani", name: "Cumhuriyetin ilanı (29 Ekim)", short: "Cumhuriyet", area: "Siyasal yönetim", principles: ["Cumhuriyetçilik", "Halkçılık"], limit: "Yönetim biçimi ve kabine sistemi; tüm katılım hakları o gün tamamlanmadı" },
  { key: "ucMart", name: "3 Mart kanunları (Halifelik, Tevhid-i Tedrisat, Şeriye-Evkaf)", short: "3 Mart", area: "Hukuk ve laiklik", principles: ["Laiklik", "Milliyetçilik", "Halkçılık"], limit: "Üç ayrı nesne; kişisel inancın yok edilmesi değildir" },
  { key: "medeniKanun", name: "Türk Medeni Kanunu (17 Şubat kabul, 4 Ekim yürürlük)", short: "Medeni Kanun", area: "Hukuk ve laiklik", principles: ["Laiklik", "Halkçılık"], limit: `Aile ve miras hakları; milletvekili seçimi ${D.sanayiPlani}’tedir` },
  { key: "harfInkilabi", name: "Yeni Türk harflerinin kabulü (1 Kasım)", short: "Yeni harfler", area: "Eğitim ve kültür", principles: ["İnkılapçılık", "Halkçılık", "Milliyetçilik"], limit: `Yazı sistemi değişti; öğretim aracı ${D.milletMektepleri} Millet Mektepleridir` },
  { key: "ttkKurulus", name: `Türk Tarih Kurumu (${D.tdkKurulus}’de Türk Dil Kurumu)`, short: "Tarih ve Dil", area: "Eğitim ve kültür", principles: ["Milliyetçilik", "İnkılapçılık"], limit: "Ortak tarih-dil araştırması; ırk üstünlüğü iddiası değildir" },
  { key: "sanayiPlani", name: "Birinci Beş Yıllık Sanayi Planı", short: "Sanayi Planı", area: "Ekonomi ve toplum", principles: ["Devletçilik", "İnkılapçılık"], limit: "Kamu sanayi planlaması; özel girişimi koşulsuz yasaklamaz" },
  { key: "ilkelerAnayasa", name: "Altı ilkenin Anayasa’ya girmesi", short: "Altı ilke", area: "Siyasal yönetim", principles: ["Cumhuriyetçilik", "Milliyetçilik", "Halkçılık", "Devletçilik", "Laiklik", "İnkılapçılık"], limit: "Anayasal tescil yılıdır; inkılapların başlangıç yılı değildir" },
];

export const reformsWithPrinciple235 = (p: Principle235) => inkilapRows235.filter((r) => r.principles.includes(p));
export const preConstitutional235 = inkilapRows235.filter((r) => D[r.key] < D.ilkelerAnayasa);
export const reformsWithBoth235 = (p1: Principle235, p2: Principle235) =>
  inkilapRows235.filter((r) => r.principles.includes(p1) && r.principles.includes(p2));

const inkilapTable = {
  layout: "table" as const,
  headers: ["Yıl", "Düzenleme", "Alan", "İlişkili ilkeler", "Kapsam sınırı (ders)"],
  rows: inkilapRows235.map((r) => [String(D[r.key]), r.name, r.area, r.principles.join(", "), r.limit]),
};

/* Kadın hakları kademeli basamakları (medeni vs yerel/genel siyasal hak). */
export interface WomenRightStep235 {
  key: DateKey235;
  step: string;
  rightKind: "Medeni hak" | "Yerel siyasal hak" | "Genel siyasal hak";
}
export const WOMEN_RIGHTS235: readonly WomenRightStep235[] = [
  { key: "medeniKanun", step: "Türk Medeni Kanunu (evlenme, boşanma, miras)", rightKind: "Medeni hak" },
  { key: "belediyeHak", step: "Belediye seçimlerine katılım", rightKind: "Yerel siyasal hak" },
  { key: "muhtarlikHak", step: "Köy muhtarlığı ve ihtiyar heyeti", rightKind: "Yerel siyasal hak" },
  { key: "sanayiPlani", step: "Milletvekili seçme ve seçilme hakkı", rightKind: "Genel siyasal hak" },
];
export const womenRightsGaps235 = WOMEN_RIGHTS235.slice(1).map((w, i) => ({
  from: WOMEN_RIGHTS235[i],
  to: w,
  gap: D[w.key] - D[WOMEN_RIGHTS235[i].key],
}));

/* Amaç ipuçlarından ilkeye sınıflayıcı. */
export const PRINCIPLE_CLUES235: Record<string, readonly Principle235[]> = {
  "karar yetkisi millete ait": ["Cumhuriyetçilik"],
  "hukuk önünde eşitlik ve yaygın sağlık-eğitim": ["Halkçılık"],
  "hukukun dinî otoriteden ayrılması": ["Laiklik"],
  "ortak tarih ve dil araştırması": ["Milliyetçilik"],
  "devlet öncülüğünde sanayi planı": ["Devletçilik"],
  "kurumlarda köklü çağdaşlaşma": ["İnkılapçılık"],
};

guard(inkilapRows235.every((r, i) => i === 0 || D[inkilapRows235[i - 1].key] < D[r.key]), "inkılap satırları kesin tarih sırasındadır");
guard(PRINCIPLES235.every((p) => reformsWithPrinciple235(p).length >= 2), "altı ilkenin her biri tabloda en az iki satırda yer alır");
guard(preConstitutional235.length === inkilapRows235.length - 1, "1937 öncesinde tablodaki sekiz satırın yedisi gerçekleşmiştir");
guard(reformsWithBoth235("Laiklik", "Halkçılık").length === 3, "Laiklik ve Halkçılık üç satırda birlikte geçer");
guard(womenRightsGaps235.map((g) => g.gap).join() === "4,3,1" && D.sanayiPlani - D.medeniKanun === 8, "kadın hakları aralıkları 4, 3, 1 ve toplam 8 yıldır");

export const inkilapSection235: GuideSection = {
  title: "Atatürk ilkeleri ve inkılap matrisi: alan, çoklu ilke ve kapsam",
  paragraphs: [
    `Tablo ${D.saltanatKaldirildi} ile ${D.ilkelerAnayasa} arasındaki ${inkilapRows235.length} temel adımı dört alan ve altı ilkeyle eşleştirir. Bir düzenleme tek bir ilkeye sıkıştırılmaz; örneğin ${reformsWithBoth235("Laiklik", "Halkçılık").length} satırda (${list(reformsWithBoth235("Laiklik", "Halkçılık").map((r) => r.short))}) Laiklik ile Halkçılık birlikte yer alır. Soruda hangi ilkenin seçileceğini, kökün vurguladığı açık amaç belirler.`,
    `Son satır ${D.ilkelerAnayasa} yılındadır; ${D.inkilapTbmm} TBMM’nin açılmasından sonra gelen tablodaki öteki ${preConstitutional235.length} düzenlemenin tamamı bu tarihten ${D.ilkelerAnayasa - D[preConstitutional235[preConstitutional235.length - 1].key]} ile ${D.ilkelerAnayasa - D[preConstitutional235[0].key]} yıl önce gerçekleşmiştir. Bu veri, ${D.ilkelerAnayasa}’nin inkılapların başlangıcı değil, altı ilkenin Anayasa’ya girdiği yıl olduğunu sayısal olarak gösterir.`,
    `Kapsam sınırı sütunu, düzenlemenin neyi değiştirmediğini not eder: ${D.medeniKanun} Medeni Kanun medeni hakları (kabul 17 Şubat, yürürlük 4 Ekim), ${D.belediyeHak}–${D.muhtarlikHak}–${D.sanayiPlani} adımları ise siyasal temsil haklarını getirir. Benzer biçimde ${D.cumhuriyetIlani} İzmir İktisat Kongresi ile ${D.sanayiPlani} Sanayi Planı, ${D.asarKaldirildi} aşarın kaldırılması ve ${D.harfInkilabi} Hıfzıssıhha Müessesesi (${D.belediyeHak} Umumi Hıfzıssıhha Kanunu) ayrı tarih ve araçlardır.`,
  ],
  table: inkilapTable,
};

export const laikHalkRows235 = reformsWithBoth235("Laiklik", "Halkçılık");
export const devletRows235 = reformsWithPrinciple235("Devletçilik");

export const inkilapExamples235: WorkedExample[] = [
  {
    title: "Çoklu ilke kesişimi ve 1937 öncesi sayımı",
    prompt: `Tablodaki ${inkilapRows235.length} düzenleme içinde hem Laiklik hem Halkçılık sütununda birlikte yer alan satırlar hangileridir? Devletçilik ilkesi kaç satırda geçer? ${D.ilkelerAnayasa}’de altı ilke Anayasa’ya girmeden önce tablodaki kaç düzenleme yapılmıştır; ilk düzenleme ile ${D.ilkelerAnayasa} arasında kaç yıl vardır?`,
    strategy: "Her ilkenin geçtiği satır kümelerini yaz, istenen ikilinin kesişimini al; yılları 1937 eşiğine göre say.",
    steps: [
      { label: "Laiklik ∩ Halkçılık", expression: laikHalkRows235.map((r) => `${D[r.key]} ${r.short}`).join(", "), explanation: `${laikHalkRows235.length} satır iki ilkeyi birlikte taşır; bir düzenleme tek ilkeyle sınırlı değildir.` },
      { label: "Devletçilik satırları", expression: devletRows235.map((r) => `${D[r.key]} ${r.short}`).join(", "), explanation: `Toplam ${devletRows235.length} satır; ${D.sanayiPlani} Sanayi Planı özel girişimi bütünüyle yasaklamaz.` },
      { label: "1937 öncesi sayım", expression: `${preConstitutional235.length} / ${inkilapRows235.length} satır; ${D.ilkelerAnayasa} − ${D.saltanatKaldirildi} = ${D.ilkelerAnayasa - D.saltanatKaldirildi} yıl`, explanation: `İlk satır (${D.saltanatKaldirildi}) Anayasa’ya girişten ${D.ilkelerAnayasa - D.saltanatKaldirildi} yıl öncedir.` },
    ],
    answer: `Laiklik ve Halkçılık birlikte ${laikHalkRows235.length} satırdadır (${and(laikHalkRows235.map((r) => `${D[r.key]} ${r.short}`))}). Devletçilik ${devletRows235.length} satırda geçer. ${D.ilkelerAnayasa} öncesinde ${preConstitutional235.length} düzenleme vardır; ilk düzenleme ile ${D.ilkelerAnayasa} arasında ${D.ilkelerAnayasa - D.saltanatKaldirildi} yıl geçmiştir.`,
    check: `Tablodaki ${inkilapRows235.length} satırın ${preConstitutional235.length} tanesi ${D.ilkelerAnayasa} öncesinde, yalnız 1 tanesi ${D.ilkelerAnayasa}’dedir: ${preConstitutional235.length} + 1 = ${inkilapRows235.length}.`,
    pitfall: "1937 Anayasa değişikliğini bütün inkılapların başladığı yıl sanmak ya da her inkılabı yalnızca tek bir ilkeye bağlamak.",
  },
  {
    title: "Kadın hakları basamakları: medeni hak, yerel ve genel temsil",
    prompt: `Dört adım veriliyor: ${WOMEN_RIGHTS235.map((w) => `${D[w.key]} ${w.step}`).join(" · ")}. Her adımı “medeni hak”, “yerel siyasal hak” veya “genel siyasal hak” olarak sınıfla. Ardışık adımlar arasındaki yıl farklarını ve ilk adımdan son adıma toplam süreyi bul. ${D.muhtarlikHak} Üniversite Reformu yılında yapılan bir konuşmada bu dört adımdan hangisi henüz gerçekleşmemiştir?`,
    strategy: "Önce her adımın hak alanını ayır, sonra yıl farklarını hesapla ve 1933 yılını zaman sınırı olarak uygula.",
    steps: [
      { label: "Hak sınıflaması", expression: WOMEN_RIGHTS235.map((w) => `${D[w.key]} → ${w.rightKind}`).join("; "), explanation: "Aile-miras hukuku medeni haktır; seçim hakları yerel ve genel olarak aşamalanır." },
      { label: "Aralıklar", expression: womenRightsGaps235.map((g) => `${D[g.to.key]} − ${D[g.from.key]} = ${g.gap}`).join("; "), explanation: `Toplam süre: ${D.sanayiPlani} − ${D.medeniKanun} = ${D.sanayiPlani - D.medeniKanun} yıl.` },
      { label: `${D.muhtarlikHak} zaman eşiği`, expression: `${D.medeniKanun}, ${D.belediyeHak}, ${D.muhtarlikHak} ≤ ${D.muhtarlikHak} < ${D.sanayiPlani}`, explanation: `${D.sanayiPlani} milletvekili seçme ve seçilme hakkı ${D.muhtarlikHak}’ten 1 yıl sonradır.` },
    ],
    answer: `${WOMEN_RIGHTS235.map((w) => `${D[w.key]}: ${lowerFirst(w.rightKind)}`).join("; ")}. Aralıklar ${womenRightsGaps235.map((g) => `${g.gap} yıl`).join(", ")} (toplam ${D.sanayiPlani - D.medeniKanun} yıl). ${D.muhtarlikHak} yılında henüz gerçekleşmemiş olan adım ${D.sanayiPlani} milletvekili seçme ve seçilme hakkıdır.`,
    check: `Farkların toplamı ${womenRightsGaps235.map((g) => g.gap).join(" + ")} = ${womenRightsGaps235.reduce((s, g) => s + g.gap, 0)} = ${D.sanayiPlani} − ${D.medeniKanun}. Ayrıca ${D.sanayiPlani} içinde 21 Haziran Soyadı Kanunu ile 24 Kasım Atatürk soyadının verilmesi de ayrı iki işlemdir.`,
    pitfall: "1926 Medeni Kanunu’nun kadınlara milletvekili seçme-seçilme hakkı verdiğini varsaymak.",
  },
];

export const inkilapSupplement235 = {
  title: inkilapSection235.title,
  figureTitle: inkilapSection235.title,
  paragraphs: inkilapSection235.paragraphs,
  summary: `${inkilapRows235.map((r) => `${D[r.key]} ${r.short}`).join(" → ")}. ${preConstitutional235.length} düzenleme ${D.ilkelerAnayasa} Anayasa tescilinden öncedir. Kadın hakları: ${D.medeniKanun} medeni, ${D.belediyeHak} belediye, ${D.muhtarlikHak} köy muhtarlığı, ${D.sanayiPlani} milletvekili (${D.sanayiPlani - D.medeniKanun} yıl).`,
  appendSection: true as const,
  table: inkilapTable,
  examples: inkilapExamples235,
};

/* =================================================================
 * 5 · İki savaş arası Türkiye: dış politika, paktlar ve partiler
 * ================================================================= */

export type ForeignLane235 = "Lozan sonrası" | "Güvenlik" | "Statü ve sınır";
export const FOREIGN_LANES235: readonly ForeignLane235[] = ["Lozan sonrası", "Güvenlik", "Statü ve sınır"];
export type ForeignPhase235 = "Lozan’dan kalan sorun (1923–1930)" | "Güvenlik ve iş birliği (1930–1938)" | "1938 sonrası tamamlanma";
export interface ForeignRow235 {
  key: DateKey235;
  name: string;
  short: string;
  parties: string;
  topic: string;
  outcome: string;
  lane: ForeignLane235;
}
const foreignRows235Raw: readonly ForeignRow235[] = [
  { key: "sadabat", name: "Sadabat Paktı", short: "Sadabat Paktı", parties: "Türkiye, İran, Irak, Afganistan", topic: "Doğu sınırında komşuluk ve saldırmazlık", outcome: "Dörtlü saldırmazlık çerçevesi; Suriye katılmadı", lane: "Güvenlik" },
  { key: "ankara1926", name: "Ankara Antlaşması (Musul)", short: "Ankara (Musul)", parties: "Türkiye ve İngiltere–Irak", topic: "Türkiye–Irak sınırı ve Musul", outcome: `${D.terakkiperver} Haliç ve Milletler Cemiyeti sonrası Musul Irak’ta kaldı`, lane: "Lozan sonrası" },
  { key: "hatayKatilim", name: "Hatay’ın Türkiye’ye katılması", short: "Hatay katılımı", parties: "Türkiye, Fransa ve Hatay süreci", topic: "Sınır ve statü tamamlanması", outcome: `${D.montro} gündem → ${D.hatayDevleti} Hatay Devleti → ${D.hatayKatilim} katılma`, lane: "Statü ve sınır" },
  { key: "mubadele1930", name: "Nüfus mübadelesi uzlaşması", short: "Mübadele", parties: "Türkiye ve Yunanistan", topic: "Yerleşik statüsü ve nüfus değişimi", outcome: "İlişkiler iyileşti; İstanbul Rumları ve Batı Trakya istisna", lane: "Lozan sonrası" },
  { key: "montro", name: "Montrö Boğazlar Sözleşmesi", short: "Montrö", parties: "Türkiye ve Boğazlar tarafları", topic: "Boğazların savunma ve geçiş rejimi", outcome: `${D.halkFirkasi} komisyonu kalktı, savunma Türkiye’de; savaş gemilerine koşul`, lane: "Statü ve sınır" },
  { key: "mcKatilim", name: "Milletler Cemiyetine katılım", short: "Milletler Cem.", parties: "Türkiye ve uluslararası örgüt", topic: "Barışçı diplomasi ve ortak güvenlik", outcome: "Örgüte üyelik gerçekleşti; tüm uyuşmazlıklar kendiliğinden bitmedi", lane: "Güvenlik" },
  { key: "balkanAntanti", name: "Balkan Antantı", short: "Balkan Antantı", parties: "Türkiye, Yunanistan, Yugoslavya, Romanya", topic: "Batı sınırında bölgesel güvenlik", outcome: "Dörtlü güvenlik iş birliği; Bulgaristan ve Arnavutluk katılmadı", lane: "Güvenlik" },
];
export const foreignRows235 = [...foreignRows235Raw].sort((a, b) => D[a.key] - D[b.key]);

/** Dış politika dönem ekseni: 1930 (Lozan sonrası eşiği) ve 1938 (Atatürk dönemi sınırı) ile kuralla çıkar. */
export const foreignPhaseOf235 = (year: number): ForeignPhase235 => {
  if (year <= D.mubadele1930) return "Lozan’dan kalan sorun (1923–1930)";
  if (year <= D.hatayDevleti) return "Güvenlik ve iş birliği (1930–1938)";
  return "1938 sonrası tamamlanma";
};

const foreignTable = {
  layout: "table" as const,
  headers: ["Yıl", "Süreç veya belge", "Taraf veya üyeler", "Sonuç ve sınır (ders)", "Dönem ekseni (kural)"],
  rows: foreignRows235.map((r) => [String(D[r.key]), r.name, r.parties, r.outcome, foreignPhaseOf235(D[r.key])]),
};

export const BALKAN_MEMBERS235 = ["Türkiye", "Yunanistan", "Yugoslavya", "Romanya"] as const;
export const BALKAN_EXCLUDED235 = ["Bulgaristan", "Arnavutluk"] as const;
export const SADABAT_MEMBERS235 = ["Türkiye", "İran", "Irak", "Afganistan"] as const;
export const SADABAT_EXCLUDED235 = ["Suriye"] as const;
export const commonPactMembers235 = BALKAN_MEMBERS235.filter((m) => (SADABAT_MEMBERS235 as readonly string[]).includes(m));
export const unionPactMembers235 = [...new Set([...BALKAN_MEMBERS235, ...SADABAT_MEMBERS235])];

/* Çok partili denemeler veri kümesi (örnek 2). */
export interface PartyTrial235 {
  name: string;
  foundedKey: DateKey235;
  endedKey: DateKey235;
  closureKind: string;
  context: string;
}
export const PARTY_TRIALS235: readonly PartyTrial235[] = [
  { name: "Terakkiperver Cumhuriyet Fırkası", foundedKey: "terakkiperver", endedKey: "seyhSaid", closureKind: "Kapatılma", context: `${D.seyhSaid} Şeyh Said İsyanı ve Takrir-i Sükûn ortamı` },
  { name: "Serbest Cumhuriyet Fırkası", foundedKey: "mubadele1930", endedKey: "mubadele1930", closureKind: "Kendi kendini fesih", context: `Fethi Okyar’ın ${D.mubadele1930}’da kurup aynı yıl feshetmesi` },
];

const lozanPhaseRows = foreignRows235.filter((r) => foreignPhaseOf235(D[r.key]) === "Lozan’dan kalan sorun (1923–1930)");
const securityPhaseRows = foreignRows235.filter((r) => foreignPhaseOf235(D[r.key]) === "Güvenlik ve iş birliği (1930–1938)");
const post1938Rows = foreignRows235.filter((r) => foreignPhaseOf235(D[r.key]) === "1938 sonrası tamamlanma");

guard(foreignRows235.every((r, i) => i === 0 || D[foreignRows235[i - 1].key] < D[r.key]), "dış politika satırları kesin tarih sırasındadır");
guard(lozanPhaseRows.length === 2 && securityPhaseRows.length === 4 && post1938Rows.length === 1, "dönem ekseni 2 Lozan sonrası, 4 güvenlik ve 1 1938 sonrası satır üretir");
guard(commonPactMembers235.join() === "Türkiye" && unionPactMembers235.length === 7, "Balkan ve Sadabat’ın tek ortak üyesi Türkiye’dir, toplam 7 devlet vardır");
guard(D.hatayKatilim - D.montro === 3 && D.hatayKatilim > D.hatayDevleti, "Hatay süreci 1936’dan 1939’a 3 yıl sürer ve 1938 sonrası tamamlanır");
guard(D.seyhSaid - D.terakkiperver === 1 && D.mubadele1930 - D.mubadele1930 === 0, "Terakkiperver 1924–1925, Serbest Fırka 1930 içinde kapanır");

export const foreignSection235: GuideSection = {
  title: `${D.ankara1926}–${D.hatayKatilim} dış politika tablosu: taraf, konu ve dönem ekseni`,
  paragraphs: [
    `Tablo Türkiye’nin ${D.ankara1926}–${D.hatayKatilim} arasındaki ${foreignRows235.length} temel dış politika adımını yıl sırasıyla ve taraf–konu–sonuç ayrımıyla toplar. Son sütun iki tarih eşiğinden kuralla çıkar: ${D.halkFirkasi}–${D.mubadele1930} arasında Lozan’dan kalan sorunlar (${lozanPhaseRows.length} satır: ${and(lozanPhaseRows.map((r) => r.short))}), ${D.mubadele1930}–${D.hatayDevleti} arasında güvenlik ve barış iş birliği (${securityPhaseRows.length} satır), ${D.hatayDevleti} sonrasında ise Hatay’ın Türkiye’ye katılması (${post1938Rows.length} satır).`,
    `Üye listeleri coğrafi yakınlıkla karıştırılmaz: ${D.balkanAntanti} Balkan Antantı’nda ${list(BALKAN_MEMBERS235)} yer alırken ${and([...BALKAN_EXCLUDED235])} katılmamıştır; ${D.sadabat} Sadabat Paktı’nda ${list(SADABAT_MEMBERS235)} yer alırken ${SADABAT_EXCLUDED235[0]} katılmamıştır. İki paktın tek ortak üyesi ${commonPactMembers235[0]}’dir. Ayrıca ${D.ankara1926} Ankara Antlaşması (İngiltere–Irak, Musul) ile ${D.ankara1921} Ankara Antlaşması (Fransa) ayrı belgelerdir.`,
    `İç siyasette ${D.halkFirkasi} Halk Fırkası sonrası iki çok partili deneme de hukuki kapanış türüyle ayrılır: ${D.terakkiperver} Terakkiperver Cumhuriyet Fırkası ${D.seyhSaid}’te kapatıldı; ${D.mubadele1930} Serbest Cumhuriyet Fırkası aynı yıl kendisini feshetti. Atatürk 10 Kasım ${D.hatayDevleti}’de öldü, 11 Kasım ${D.hatayDevleti}’de İsmet İnönü cumhurbaşkanı seçildi; Hatay Devleti ${D.hatayDevleti}’de kuruldu, Türkiye’ye katılma ${D.hatayKatilim}’da gerçekleşti.`,
  ],
  table: foreignTable,
};

export const foreignExamples235: WorkedExample[] = [
  {
    title: "Balkan ve Sadabat kümeleri ile 1938 sınırı",
    prompt: `Balkan Antantı (${D.balkanAntanti}): ${list(BALKAN_MEMBERS235)} (katılmayanlar: ${and([...BALKAN_EXCLUDED235])}). Sadabat Paktı (${D.sadabat}): ${list(SADABAT_MEMBERS235)} (katılmayan: ${SADABAT_EXCLUDED235[0]}). İki paktın kesişiminde hangi ülke vardır; iki paktta toplam kaç farklı ülke yer alır? Ayrıca ${D.montro} Montrö, ${D.hatayDevleti} Hatay Devleti ve ${D.hatayKatilim} Hatay’ın katılmasını 10 Kasım ${D.hatayDevleti} eşiğine göre yerleştir.`,
    strategy: "Üyeleri iki küme olarak yazıp kesişim ve birleşimi say; komşuluk bilgisini üyelik yerine koyma. Hatay’ın üç yılını 1938 sınırı etrafında diz.",
    steps: [
      { label: "Kesişim ve birleşim", expression: `Balkan ∩ Sadabat = {${commonPactMembers235[0]}}; |Balkan ∪ Sadabat| = ${unionPactMembers235.length}`, explanation: `4 + 4 − 1 = ${unionPactMembers235.length} farklı devlet; ${and([...BALKAN_EXCLUDED235])} ve ${SADABAT_EXCLUDED235[0]} küme dışındadır.` },
      { label: "Hatay süreci", expression: `${D.montro} (gündem) → ${D.hatayDevleti} (Hatay Devleti) → ${D.hatayKatilim} (katılma)`, explanation: `Başlangıçtan sonuca ${D.hatayKatilim} − ${D.montro} = ${D.hatayKatilim - D.montro} yıl geçer.` },
      { label: "1938 eşiği", expression: `${D.montro} Montrö ve ${D.hatayDevleti} Hatay Devleti ≤ ${D.hatayDevleti} < ${D.hatayKatilim} katılma`, explanation: `Atatürk 10 Kasım ${D.hatayDevleti}’de öldüğü için katılma kararı onun ölümünden sonradır.` },
    ],
    answer: `Kesişim yalnız ${commonPactMembers235[0]}’dir; toplam ${unionPactMembers235.length} farklı ülke vardır. Montrö (${D.montro}) ve Hatay Devleti (${D.hatayDevleti}) ${D.hatayDevleti} eşiğine kadar, Hatay’ın Türkiye’ye katılması (${D.hatayKatilim}) ${D.hatayDevleti} sonrasındadır.`,
    check: `Her paktta 4 üye ve 1 ortak üye vardır: 4 + 4 − 1 = ${unionPactMembers235.length}. Dönem ekseni kuralı da ${D.hatayKatilim}’u “${foreignPhaseOf235(D.hatayKatilim)}” olarak ayırır.`,
    pitfall: "Bulgaristan’ı Balkan Antantı’na, Suriye’yi Sadabat Paktı’na dâhil etmek ya da Hatay’ın katılmasını 1938’e taşımak.",
  },
  {
    title: "İki çok partili deneme: kuruluş, kapanış türü ve güvenlik olayları",
    prompt: `İki girişim veriliyor: ${PARTY_TRIALS235.map((p) => `${p.name} (kuruluş ${D[p.foundedKey]}, kapanış ${D[p.endedKey]}, tür: ${lowerFirst(p.closureKind)})`).join(" · ")}. Ayrıca ${D.ankara1926} İzmir suikast girişimi ve ${D.mubadele1930} Menemen Olayı veriliyor. İki partinin kapanış türleri aynı mıdır? Her partinin açık kaldığı yıl farkı nedir? ${D.ankara1926} İzmir suikast girişimi hangi partinin kapanışından sonradır?`,
    strategy: "Kuruluş–kapanış yıllarını ve kapanış biçimini ayrı sütunlarda karşılaştır; güvenlik olayını partiyle özdeşleştirme.",
    steps: [
      { label: "Kapanış türü", expression: `${PARTY_TRIALS235[0].name} → ${PARTY_TRIALS235[0].closureKind}; ${PARTY_TRIALS235[1].name} → ${PARTY_TRIALS235[1].closureKind}`, explanation: "Hükûmet/olağanüstü ortamda kapatılma ile kurucunun kendi kendini feshetmesi ayrı hukuki süreçlerdir." },
      { label: "Yıl farkları", expression: `${D.seyhSaid} − ${D.terakkiperver} = ${D.seyhSaid - D.terakkiperver}; ${D.mubadele1930} − ${D.mubadele1930} = ${D.mubadele1930 - D.mubadele1930}`, explanation: "İlk girişim 1924–1925 aralığında, ikinci girişim aynı yıl (1930) içinde sona ermiştir." },
      { label: `${D.ankara1926} olayı`, expression: `${D.seyhSaid} < ${D.ankara1926} < ${D.mubadele1930}`, explanation: `İzmir suikast girişimi Terakkiperver’in ${D.seyhSaid} kapanışından ${D.ankara1926 - D.seyhSaid} yıl sonra, Serbest Fırka’nın kuruluşundan ${D.mubadele1930 - D.ankara1926} yıl öncedir.` },
    ],
    answer: `Kapanış türleri aynı değildir: Terakkiperver kapatılmış (${D.seyhSaid} − ${D.terakkiperver} = ${D.seyhSaid - D.terakkiperver} yıl fark), Serbest Fırka aynı yıl (${D.mubadele1930}) kendisini feshetmiştir. ${D.ankara1926} İzmir suikast girişimi Terakkiperver’in kapanışından sonradır.`,
    check: `Kronoloji: ${D.halkFirkasi} Halk Fırkası → ${D.terakkiperver} Terakkiperver → ${D.seyhSaid} kapanış → ${D.ankara1926} İzmir suikast girişimi → ${D.mubadele1930} Serbest Fırka ve Menemen Olayı.`,
    pitfall: "İki partinin de aynı hukuki işlemle kapatıldığını sanmak veya bir güvenlik olayını tek başına bütün muhalefetle eşitlemek.",
  },
];

export const foreignSupplement235 = {
  title: foreignSection235.title,
  figureTitle: foreignSection235.title,
  paragraphs: foreignSection235.paragraphs,
  summary: `${foreignRows235.map((r) => `${D[r.key]} ${r.short}`).join(" → ")}. Balkan ∩ Sadabat = ${commonPactMembers235[0]}; Bulgaristan, Arnavutluk, Suriye dışarıda. Hatay: ${D.montro}→${D.hatayDevleti}→${D.hatayKatilim}. Terakkiperver (${D.terakkiperver}–${D.seyhSaid}) kapatıldı, Serbest Fırka (${D.mubadele1930}) feshedildi.`,
  appendSection: true as const,
  table: foreignTable,
  examples: foreignExamples235,
};

/* =================================================================
 * 6 · Küresel savaşlar arasında dünya: alan, sınır ve 1929 eşiği
 * ================================================================= */

export type InterwarLane235 = "Diplomasi" | "Ekonomi" | "Rejimler";
export const INTERWAR_LANES235: readonly InterwarLane235[] = ["Diplomasi", "Ekonomi", "Rejimler"];
export type CrisisRel235 = "1929 bunalımı öncesi" | "Küresel bunalım eşiği" | "1929 bunalımı sonrası";
export interface InterwarEvent235 {
  key: DateKey235;
  name: string;
  short: string;
  lane: InterwarLane235;
  feature: string;
  limit: string;
}
const interwarEvents235Raw: readonly InterwarEvent235[] = [
  { key: "hitler", name: "Almanya’da Nazizm (Hitler)", short: "Hitler iktidarı", lane: "Rejimler", feature: "Tek lider-parti, ırk üstünlüğü iddiası, antisemitizm, yayılmacılık", limit: "Faşizmle özdeş değil; ülke, tarih ve ideoloji ayrı" },
  { key: "milletlerCemiyeti", name: "Milletler Cemiyeti", short: "Milletler Cem.", lane: "Diplomasi", feature: `Merkez Cenevre, ortak güvenlik; Türkiye ${D.turkiyeMc1932}’de üye`, limit: `ABD katılmadı; yaptırım açığı; ${D.bm1945Kuresel} BM ile aynı değil` },
  { key: "bunalim1929", name: "Küresel ekonomik bunalım", short: "1929 bunalımı", lane: "Ekonomi", feature: "Borsa çöküşü, kredi daralması, üretim-talep düşüşü, korumacılık", limit: "Tek güne veya tek ülkede eşit etkiye indirgenmez" },
  { key: "rusya1917", name: "Rusya devrimleri", short: "Rusya devrimleri", lane: "Rejimler", feature: "Çarlık yıkıldı, Bolşevikler iktidara geldi; sonra NEP sınırlı piyasa", limit: "Tek anda bitmedi; NEP tam serbest piyasa değildir" },
  { key: "briandKellogg", name: "Briand-Kellogg Paktı", short: "Briand-Kellogg", lane: "Diplomasi", feature: "Savaşın ulusal politika aracı olarak reddi taahhüdü", limit: "Taahhüt yaptırım garantisi değildir" },
  { key: "mussolini", name: "İtalya’da Faşizm (Mussolini)", short: "Mussolini", lane: "Rejimler", feature: "Tek lider-parti, muhalefetin bastırılması ve yayılmacılık", limit: `${D.bunalim1929} krizinden önce iktidara geldi` },
  { key: "locarno", name: "Locarno düzenlemeleri", short: "Locarno", lane: "Diplomasi", feature: `Almanya ve komşularla güvenlik arayışı; ${D.almanyaMc}’da Cemiyete giriş`, limit: "Batı sınırları güvencesi bütün dünya sınırları değildir" },
];
export const interwarEvents235 = [...interwarEvents235Raw].sort((a, b) => D[a.key] - D[b.key]);

export const crisisRelation235 = (year: number): CrisisRel235 =>
  year < D.bunalim1929 ? "1929 bunalımı öncesi" : year === D.bunalim1929 ? "Küresel bunalım eşiği" : "1929 bunalımı sonrası";

const interwarTable = {
  layout: "table" as const,
  headers: ["Yıl", "Gelişme", "Alan", "Ayırt edici kanıt (ders)", "1929 eşiğine göre konum"],
  rows: interwarEvents235.map((e) => [String(D[e.key]), e.name, e.lane, e.feature, crisisRelation235(D[e.key])]),
};

const pre1929 = interwarEvents235.filter((e) => crisisRelation235(D[e.key]) === "1929 bunalımı öncesi");
const post1929 = interwarEvents235.filter((e) => crisisRelation235(D[e.key]) === "1929 bunalımı sonrası");
export const mussoliniToCrisis235 = D.bunalim1929 - D.mussolini;
export const crisisToHitler235 = D.hitler - D.bunalim1929;
export const regimeGap235 = D.hitler - D.mussolini;
export const mcToBmGap235 = D.bm1945Kuresel - D.milletlerCemiyeti;

/* Örnek 2 için kanıt türü sınıflayıcısı (niyet / veri / söylem ayrımı). */
export type SourceKind235 = "Niyet ve yükümlülük belgesi" | "Ölçülen ekonomik veri" | "İkna amaçlı propaganda söylemi";
export const SOURCE_CARDS235 = [
  { id: "A", text: `${D.briandKellogg} Briand-Kellogg Paktı metni savaşın reddedildiğini yazıyor.`, kind: "Niyet ve yükümlülük belgesi" as SourceKind235, limit: "Saldırıların fiilen önlendiğini tek başına kanıtlamaz" },
  { id: "B", text: `${D.bunalim1929} sonrası işsizlik ve dış ticaret daralması tablosu veriliyor.`, kind: "Ölçülen ekonomik veri" as SourceKind235, limit: "Bütün ülkelerde aynı oranda etki veya tek neden kanıtı değildir" },
  { id: "C", text: "Bir liderin yayılmacılığı savunan radyo konuşması aktarılıyor.", kind: "İkna amaçlı propaganda söylemi" as SourceKind235, limit: "Bağımsız tarihsel olgu veya bilimsel gerçek yerine geçmez" },
  { id: "D", text: `${D.milletlerCemiyeti} Milletler Cemiyeti kuruluş metni ortak güvenliği amaçlıyor.`, kind: "Niyet ve yükümlülük belgesi" as SourceKind235, limit: `ABD’nin üye olduğu veya ${D.bm1945Kuresel} BM ile aynı olduğu anlamı çıkmaz` },
] as const;

guard(interwarEvents235.every((e, i) => i === 0 || D[interwarEvents235[i - 1].key] < D[e.key]), "iki savaş arası satırlar kesin tarih sırasındadır");
guard(pre1929.length === 5 && post1929.length === 1, "1929 öncesinde 5, 1929 sonrasında 1 tablo satırı vardır");
guard(mussoliniToCrisis235 === 7 && crisisToHitler235 === 4 && regimeGap235 === 11, "Mussolini 1929’dan 7 yıl önce, Hitler 4 yıl sonradır; aralarında 11 yıl vardır");
guard(interwarEvents235.filter((e) => e.lane === "Diplomasi").every((e) => D[e.key] < D.bunalim1929), "üç diplomasi adımı da 1929 bunalımından öncedir");
guard(mcToBmGap235 === 25, "1920 Milletler Cemiyeti ile 1945 Birleşmiş Milletler arasında 25 yıl vardır");

export const interwarSection235: GuideSection = {
  title: `${D.rusya1917}–${D.hitler} küresel kırılmalar: alan, mekanizma ve ${D.bunalim1929} eşiği`,
  paragraphs: [
    `Tablo ${D.rusya1917} ile ${D.hitler} arasındaki ${interwarEvents235.length} küresel gelişmeyi üç alanda (Diplomasi, Ekonomi, Rejimler) toplar ve son sütunda her satırı ${D.bunalim1929} ekonomik bunalımına göre kuralla konumlandırır. Tablodaki üç barış ve diplomasi girişiminin tamamı (${list(interwarEvents235.filter((e) => e.lane === "Diplomasi").map((e) => `${D[e.key]} ${e.short}`))}) bunalımdan öncedir.`,
    `${D.bunalim1929} eşiği tek nedenli açıklamaları sınar: İtalya’da Mussolini ${D.mussolini}’de, yani ${D.bunalim1929} bunalımından ${mussoliniToCrisis235} yıl önce iktidara gelmiştir. Almanya’da Hitler ise ${D.hitler}’te, bunalımdan ${crisisToHitler235} yıl sonra yönetimi ele geçirmiştir. İki süreç arasında ${regimeGap235} yıl vardır; ortak otoriter özellikler ülke, tarih ve ideoloji farkını silmez.`,
    `Belgelerin gösterdiği şeyle gösteremediği şey ayrıdır: ${D.milletlerCemiyeti} Milletler Cemiyeti barış ve ortak güvenlik için kuruldu ama ABD katılmadı ve yaptırım açığı sürdü (Türkiye ${D.turkiyeMc1932}’de üye oldu; ${D.bm1945Kuresel} Birleşmiş Milletler ${mcToBmGap235} yıl sonra kurulan ayrı bir örgüttür). ${D.locarno} Locarno (${D.almanyaMc}’da Almanya’nın üyeliği) ve ${D.briandKellogg} Briand-Kellogg da 1930’lardaki Mançurya, Habeşistan ve Avrupa yayılmacılığını tek başına durduramadı.`,
  ],
  table: interwarTable,
};

export const interwarCardKeys235: readonly DateKey235[] = ["hitler", "mussolini", "bunalim1929", "briandKellogg", "turkiyeMc1932"];
export const interwarCardNames235: Record<string, string> = {
  mussolini: "İtalya’da Mussolini’nin iktidara gelmesi",
  briandKellogg: "Briand-Kellogg Paktı",
  bunalim1929: "New York Borsası çöküşü ve bunalım",
  turkiyeMc1932: "Türkiye’nin Milletler Cemiyetine girişi",
  hitler: "Almanya’da Hitler’in yönetimi ele geçirmesi",
};
export const interwarCardsSorted235 = [...interwarCardKeys235].sort((a, b) => D[a] - D[b]);

export const interwarExamples235: WorkedExample[] = [
  {
    title: `${D.bunalim1929} eşiğiyle kronoloji ve tek neden sınaması`,
    prompt: `Beş kart karışık verilmiştir: ${interwarCardKeys235.map((k) => `${interwarCardNames235[k]} (${D[k]})`).join(" · ")}. Kartları kronolojik sırala ve ${D.bunalim1929} eşiğine göre önce/sonra ayır. “${D.bunalim1929} bunalımı hem Mussolini’yi hem Hitler’i iktidara taşıdı” yargısı bu yıllarla uyumlu mudur? Mussolini ile Hitler’in iktidara gelişi arasında kaç yıl vardır?`,
    strategy: "Önce yılları sırala; bir nedenin sonucundan önce gelmesi gerektiğini kullanarak iddiayı kronolojiyle sına.",
    steps: [
      { label: "Sırala", expression: interwarCardsSorted235.map((k) => D[k]).join(" → "), explanation: interwarCardsSorted235.map((k) => interwarCardNames235[k]).join(" → ") + "." },
      { label: `${D.bunalim1929} eşiği`, expression: `Öncesi: ${D.mussolini}, ${D.briandKellogg}; sonrası: ${D.turkiyeMc1932}, ${D.hitler}`, explanation: `Mussolini ${D.bunalim1929}’dan ${mussoliniToCrisis235} yıl önce, Hitler ${crisisToHitler235} yıl sonradır.` },
      { label: "Süre ve sınama", expression: `${D.hitler} − ${D.mussolini} = ${regimeGap235} yıl; ${D.mussolini} < ${D.bunalim1929}`, explanation: "Sonraki bir ekonomik kriz, kendisinden yedi yıl önceki bir iktidar değişiminin nedeni olamaz." },
    ],
    answer: `Sıra: ${interwarCardsSorted235.map((k) => `${interwarCardNames235[k]} (${D[k]})`).join(" → ")}. Yargı kronolojiyle çelişir: Mussolini ${D.bunalim1929}’dan ${mussoliniToCrisis235} yıl önce iktidara gelmiştir. İki iktidar arasında ${regimeGap235} yıl vardır.`,
    check: `${mussoliniToCrisis235} + ${crisisToHitler235} = ${regimeGap235} = ${D.hitler} − ${D.mussolini}. Ayrıca tek bir ekonomik veri ${D.hitler} sonucunu da tek başına zorunlu kılmaz.`,
    pitfall: "İki otoriter lideri aynı tarihsel ana sıkıştırıp her ikisini de 1929 bunalımının doğrudan ürünü saymak.",
  },
  {
    title: "Dört kaynak kartı: niyet, ölçülen veri ve söylem sınırı",
    prompt: `Dört kaynak veriliyor: ${SOURCE_CARDS235.map((c) => `${c.id}) ${c.text}`).join(" ")} Her kartı “niyet ve yükümlülük belgesi”, “ölçülen ekonomik veri” veya “ikna amaçlı propaganda söylemi” olarak sınıfla. Hangileri niyet belgesidir ve neden başarı garantisi vermez? ${D.milletlerCemiyeti} Milletler Cemiyeti ile ${D.bm1945Kuresel} Birleşmiş Milletler arasında kaç yıl vardır?`,
    strategy: "Belgenin türünü içindeki iddiadan ayır; neyi gösterebildiği kadar neyi göstermediğini de yaz.",
    steps: [
      { label: "Tür sınıflaması", expression: SOURCE_CARDS235.map((c) => `${c.id} → ${c.kind}`).join("; "), explanation: "A ve D antlaşma/örgüt metni, B istatistiksel veri, C propaganda söylemidir." },
      { label: "Kanıt sınırı", expression: "A ve D: niyet ≠ yaptırım garantisi", explanation: "Briand-Kellogg savaşın reddini taahhüt eder, Milletler Cemiyeti ortak güvenliği amaçlar; fakat 1930’larda saldırıları durduramadılar." },
      { label: "İki örgüt farkı", expression: `${D.bm1945Kuresel} − ${D.milletlerCemiyeti} = ${mcToBmGap235} yıl`, explanation: "Milletler Cemiyeti ile Birleşmiş Milletler farklı tarihlerde kurulmuş ayrı kurumlardır." },
    ],
    answer: `A ve D: niyet ve yükümlülük belgesi; B: ölçülen ekonomik veri; C: ikna amaçlı propaganda söylemi. Niyet belgeleri yaptırım ve uygulama garantisi vermez. İki örgüt arasında ${mcToBmGap235} yıl vardır.`,
    check: `Dört karttan 2’si belge, 1’i ekonomik veri, 1’i propaganda söylemidir (2 + 1 + 1 = 4). ${D.milletlerCemiyeti} + ${mcToBmGap235} = ${D.bm1945Kuresel}.`,
    pitfall: "Bir barış paktının imzalanmasını barışın kesinleştiği kanıtı ya da bir propaganda konuşmasını tarafsız veri saymak.",
  },
];

export const interwarSupplement235 = {
  title: interwarSection235.title,
  figureTitle: interwarSection235.title,
  paragraphs: interwarSection235.paragraphs,
  summary: `${interwarEvents235.map((e) => `${D[e.key]} ${e.short}`).join(" → ")}. Üç diplomasi belgesi de ${D.bunalim1929} öncesidir; Mussolini ${mussoliniToCrisis235} yıl önce, Hitler ${crisisToHitler235} yıl sonra. ${D.milletlerCemiyeti} Cemiyet ≠ ${D.bm1945Kuresel} BM (${mcToBmGap235} yıl).`,
  appendSection: true as const,
  table: interwarTable,
  examples: interwarExamples235,
};

/* =================================================================
 * 7 · II. Dünya Savaşı ve sonrası: ölçek ve Türkiye’nin konumu
 * ================================================================= */

export type Ww2Lane235 = "Küresel cephe" | "Küresel düzen" | "Diplomasi" | "Ekonomi";
export const WW2_LANES235: readonly Ww2Lane235[] = ["Küresel cephe", "Küresel düzen", "Diplomasi", "Ekonomi"];
export interface Ww2Event235 {
  id: string;
  date: Ymd235;
  dateLabel: string;
  name: string;
  short: string;
  lane: Ww2Lane235;
  detail: string;
}
const ww2Events235Raw: readonly Ww2Event235[] = [
  { id: "bm", date: { year: D.bm1945, month: 10, day: 24 }, dateLabel: `24 Ekim ${D.bm1945}`, name: "BM Şartı’nın yürürlüğe girmesi", short: "BM kuruldu", lane: "Küresel düzen", detail: `San Francisco sonrası resmî kuruluş; ${D.bm1945} Millî Kalkınma, ${D.demokratParti} Demokrat Parti` },
  { id: "polonya", date: { year: D.polonya1939, month: 9, day: 1 }, dateLabel: `1 Eylül ${D.polonya1939}`, name: "Polonya’nın işgali", short: "Polonya işgali", lane: "Küresel cephe", detail: "Avrupa savaşının yakın tetikleyicisi; 3 Eylül’de İngiltere ve Fransa ilanı" },
  { id: "adana", date: { year: D.adanaKahire, month: 1, day: 30 }, dateLabel: String(D.adanaKahire), name: "Adana ve Kahire görüşmeleri", short: "Adana–Kahire", lane: "Diplomasi", detail: "Türkiye’nin savaşa katılım talepleri görüşüldü; cepheye asker gönderilmedi" },
  { id: "korunma", date: { year: D.milliKorunma, month: 1, day: 18 }, dateLabel: String(D.milliKorunma), name: "Millî Korunma Kanunu", short: "Millî Korunma", lane: "Ekonomi", detail: "Üretim, tüketim ve fiyat müdahale yetkisi genişledi; Fransa aynı yıl yenildi" },
  { id: "normandiya", date: { year: D.normandiya, month: 6, day: 6 }, dateLabel: `6 Haziran ${D.normandiya}`, name: "Normandiya Çıkarması", short: "Normandiya", lane: "Küresel cephe", detail: "Batı Avrupa’da yeni cephe açıldı; savaş henüz sona ermedi" },
  { id: "pearl", date: { year: D.pearlHarbor, month: 12, day: 7 }, dateLabel: `7 Aralık ${D.pearlHarbor}`, name: "Pearl Harbor (Haziran’da SSCB)", short: "Pearl Harbor", lane: "Küresel cephe", detail: "ABD savaşa girdi, coğrafya büyüdü; Atlantik Bildirisi aynı yıl" },
  { id: "ilan", date: { year: D.bm1945, month: 2, day: 23 }, dateLabel: `23 Şubat ${D.bm1945}`, name: "Türkiye’nin savaş ilanı", short: "Savaş ilanı", lane: "Diplomasi", detail: "Almanya ve Japonya’ya hukuki-siyasal ilan (BM kuruculuğu); fiilî muharebe yok" },
  { id: "karneVarlik", date: { year: D.varlikVergisi, month: 6, day: 15 }, dateLabel: String(D.varlikVergisi), name: "Ekmek karnesi ve Varlık Vergisi", short: "Karne ve Varlık", lane: "Ekonomi", detail: "Temel gıda paylaştırması ve servetten bir defalık vergi; Stalingrad başladı" },
];
export const ww2Events235 = [...ww2Events235Raw].sort((a, b) => ymdCode235(a.date) - ymdCode235(b.date));

export type TurkeyWw2Status235 = "Çatışma dışında, savaş ilanı yok" | "Hukuki ilan var, fiilî muharebe yok" | "Savaş bitti, savaş sonrası geçiş";
export const TR_DECLARATION_DATE235: Ymd235 = { year: D.bm1945, month: 2, day: 23 };
export const GLOBAL_END_DATE235: Ymd235 = { year: D.bm1945, month: 9, day: 2 };
export const turkeyStatusAt235 = (d: Ymd235): TurkeyWw2Status235 => {
  const c = ymdCode235(d);
  if (c >= ymdCode235(GLOBAL_END_DATE235)) return "Savaş bitti, savaş sonrası geçiş";
  if (c >= ymdCode235(TR_DECLARATION_DATE235)) return "Hukuki ilan var, fiilî muharebe yok";
  return "Çatışma dışında, savaş ilanı yok";
};

const ww2Table = {
  layout: "table" as const,
  headers: ["Tarih", "Olay veya düzenleme", "Ölçek", "Ayırt edici kapsam (ders)", "Türkiye’nin konumu (kural)"],
  rows: ww2Events235.map((e) => [e.dateLabel, e.name, e.lane, e.detail, turkeyStatusAt235(e.date)]),
};

/* 1945’in beş aşamalı takvimi (örnek 1). */
export const steps1945Raw235 = [
  { name: "Japonya’nın teslimi (küresel bitiş)", date: { year: D.bm1945, month: 9, day: 2 }, label: `Eylül ${D.bm1945}` },
  { name: "Türkiye’nin Almanya ve Japonya’ya savaş ilanı", date: { year: D.bm1945, month: 2, day: 23 }, label: `23 Şubat ${D.bm1945}` },
  { name: "BM Şartı’nın yürürlüğe girmesi", date: { year: D.bm1945, month: 10, day: 24 }, label: `24 Ekim ${D.bm1945}` },
  { name: "Almanya’nın teslimi (Avrupa bitişi)", date: { year: D.bm1945, month: 5, day: 8 }, label: `Mayıs ${D.bm1945}` },
  { name: "Hiroşima–Nagasaki ve Sovyetlerin Japonya’ya savaşa girişi", date: { year: D.bm1945, month: 8, day: 6 }, label: `Ağustos ${D.bm1945}` },
] as const;
export const steps1945Sorted235 = [...steps1945Raw235].sort((a, b) => ymdCode235(a.date) - ymdCode235(b.date));
export const europeToPacificMonths235 = 9 - 5;
export const globalWarYears235 = D.bm1945 - D.polonya1939;

/* Savaş ekonomisi araçları (örnek 2 — Toprak Mahsulleri Vergisine yıl uydurulmaz). */
export const WAR_TOOLS235 = [
  { name: `Millî Korunma Kanunu (${D.milliKorunma})`, kind: "Ekonomik müdahale yetkisi", target: "Üretim, tüketim ve fiyat denetimi" },
  { name: `Ekmek karnesi (${D.varlikVergisi})`, kind: "Temel gıda paylaştırması", target: "Kıtlık ortamında temel ihtiyacın dağıtımı" },
  { name: `Varlık Vergisi (${D.varlikVergisi})`, kind: "Servetten bir defalık vergi", target: "Uygulamada gayrimüslim yurttaşlar üzerinde ağır eşitsizlik" },
  { name: "Toprak Mahsulleri Vergisi (savaş dönemi)", kind: "Tarımsal üretim yükümlülüğü", target: `${D.asar1925Kiyas}’te kaldırılan aşarla aynı düzenleme değildir` },
] as const;

const beforeDeclRows = ww2Events235.filter((e) => turkeyStatusAt235(e.date) === "Çatışma dışında, savaş ilanı yok");
guard(ww2Events235.every((e, i) => i === 0 || ymdCode235(ww2Events235[i - 1].date) < ymdCode235(e.date)), "II. Dünya Savaşı tablosu kesin tarih sırasındadır");
guard(beforeDeclRows.length === 6 && turkeyStatusAt235(ww2Events235[6].date) === "Hukuki ilan var, fiilî muharebe yok" && turkeyStatusAt235(ww2Events235[7].date) === "Savaş bitti, savaş sonrası geçiş", "Türkiye konumu kuralı 6 ilan öncesi, 1 ilan ve 1 savaş sonrası satır verir");
guard(europeToPacificMonths235 === 4 && globalWarYears235 === 6, "Avrupa ve Pasifik bitişi arasında 4 ay, küresel savaşta 6 yıl vardır");
guard(D.demokratParti - D.bm1945 === 1 && D.bm1945 - D.mc1920Kiyas === 25, "Demokrat Parti 1945 MKP’den 1 yıl sonra, BM 1920 Cemiyetten 25 yıl sonradır");

export const ww2Section235: GuideSection = {
  title: `${D.polonya1939}–${D.demokratParti} savaş ve geçiş kronolojisi: ölçek ve Türkiye’nin konumu`,
  paragraphs: [
    `Tablo ${D.polonya1939}–${D.bm1945} arasındaki ${ww2Events235.length} gelişmeyi küresel cephe, küresel düzen, Türkiye diplomasisi ve Türkiye ekonomisi ölçeklerinde birlikte izler. Son sütun iki eşikle kuralla hesaplanır: 23 Şubat ${D.bm1945} (Türkiye’nin hukuki savaş ilanı) ve Eylül ${D.bm1945} (Japonya’nın teslimiyle küresel bitiş). İlk ${beforeDeclRows.length} satırda Türkiye hem çatışma dışındadır hem savaş ilanı yoktur.`,
    `Fiilî çatışmaya katılmamak savaş ekonomisinden etkilenmemek değildir: ${D.milliKorunma} Millî Korunma Kanunu, ${D.varlikVergisi} ekmek karnesi, ${D.varlikVergisi} Varlık Vergisi ve Toprak Mahsulleri Vergisi ayrı amaç ve etkileri olan savaş dönemi araçlarıdır. Aynı biçimde ${D.adanaKahire} Adana ve Kahire görüşmeleri diplomasi baskısını gösterir; cepheye asker gönderildiği anlamına gelmez.`,
    `Küresel düzen ${D.pearlHarbor} Atlantik Bildirisi ve ${D.varlikVergisi} Birleşmiş Milletler Bildirisi’nden 24 Ekim ${D.bm1945} BM Şartı’nın yürürlüğüne ilerler; Güvenlik Konseyindeki beş daimi üyenin vetosu bütün Genel Kurul üyelerine yayılmaz. Türkiye’de ${D.bm1945} Millî Kalkınma Partisi ve ${D.demokratParti} Demokrat Parti savaş sonrası çoğulculuk geçişinin farklı kuruluşlarıdır.`,
  ],
  table: ww2Table,
};

export const ww2Examples235: WorkedExample[] = [
  {
    title: `${D.bm1945}’in beş aşaması: iki bitiş ve Türkiye’nin hukuki ilanı`,
    prompt: `${D.bm1945} yılına ait beş kart karışık verilmiştir: ${steps1945Raw235.map((s) => `${s.name} (${s.label})`).join(" · ")}. Kartları ay sırasına koy. Avrupa’daki bitiş ile küresel bitiş arasında kaç ay vardır; 1 Eylül ${D.polonya1939}’dan küresel bitişe kaç yıl geçmiştir? 23 Şubat ${D.bm1945} ilanı Avrupa ve Pasifik savaşlarının bitişinden önce midir, sonra mıdır?`,
    strategy: "Aynı yıldaki kartları aylara göre sırala. Savaş ilanının hukuki düzeyini, fiilî muharebeden ve iki cephenin bitiş aylarından ayrı tut.",
    steps: [
      { label: "Ay sırası", expression: steps1945Sorted235.map((s) => s.label).join(" → "), explanation: steps1945Sorted235.map((s) => s.name).join(" → ") + "." },
      { label: "Süreler", expression: `9 − 5 = ${europeToPacificMonths235} ay; ${D.bm1945} − ${D.polonya1939} = ${globalWarYears235} yıl`, explanation: "Mayıs Avrupa bitişi, Eylül Pasifik ve küresel bitiştir; savaş iki aşamada kapanır." },
      { label: "İlanın yeri", expression: `23 Şubat ${D.bm1945} < Mayıs ${D.bm1945} < Eylül ${D.bm1945}`, explanation: "Türkiye savaş ilanı kararını her iki cephe de sürerken BM kuruculuğu sürecinde almış, fiilî muharebeye katılmamıştır." },
    ],
    answer: `Sıra: ${steps1945Sorted235.map((s) => `${s.name} (${s.label})`).join(" → ")}. İki bitiş arasında ${europeToPacificMonths235} ay, küresel savaşta ${globalWarYears235} yıl vardır. 23 Şubat ${D.bm1945} ilanı her iki bitişten de öncedir; hukuki-siyasal adımdır, fiilî muharebe değildir.`,
    check: `Aylar kesin artandır: 2 < 5 < 8 < 9 < 10. BM Şartı’nın 24 Ekim yürürlüğü, Eylül’deki küresel bitişten sonradır.`,
    pitfall: "Almanya’nın Mayıs 1945 teslimini küresel bitiş saymak ya da Türkiye’nin 23 Şubat 1945 ilanını fiilî cephe savaşına eşitlemek.",
  },
  {
    title: "Dört savaş ekonomisi aracı ve 1945–1946 parti geçişi",
    prompt: `Dört araç veriliyor: ${WAR_TOOLS235.map((t) => `${t.name} — ${t.kind}`).join(" · ")}. Bu dört aracın hangisi paylaştırma, hangisi servet vergisi, hangisi müdahale yetkisi, hangisi tarımsal üretim yükümlülüğüdür? Ayrıca “${D.demokratParti} Demokrat Parti, Türkiye’de kurulan ilk muhalefet partisidir” yargısı neden geçersizdir?`,
    strategy: "Her aracı hedeflediği nesne ve mekanizmayla eşleştir; yılsız bırakılan vergiye yıl uydurma. Parti iddiasını önceki kuruluş yıllarıyla sına.",
    steps: [
      { label: "Araç–işlev eşlemesi", expression: WAR_TOOLS235.map((t) => `${t.name} → ${t.kind}`).join("; "), explanation: "Karne paylaştırma, Varlık Vergisi servet vergisi, Millî Korunma müdahale yetkisi, Toprak Mahsulleri tarımsal yükümlülüktür." },
      { label: "Uygulama ve kapsam sınırı", expression: `Varlık Vergisi (${D.varlikVergisi}): ağır eşitsizlik; Toprak Mahsulleri ≠ ${D.asar1925Kiyas} aşar`, explanation: "Varlık Vergisinde özellikle gayrimüslim yurttaşlar ağır yük altında kalmıştır; Toprak Mahsulleri Vergisi ise 1925’te kaldırılan aşarla aynı düzenleme değildir." },
      { label: "İlk muhalefet sınaması", expression: `1920’lerdeki denemeler ve ${D.bm1945} Millî Kalkınma Partisi < ${D.demokratParti} Demokrat Parti`, explanation: `Millî Kalkınma Partisi Demokrat Parti’den ${D.demokratParti - D.bm1945} yıl önce kurulmuştur.` },
    ],
    answer: `Müdahale yetkisi: Millî Korunma (${D.milliKorunma}); paylaştırma: ekmek karnesi (${D.varlikVergisi}); servet vergisi: Varlık Vergisi (${D.varlikVergisi}); tarımsal yükümlülük: Toprak Mahsulleri Vergisi. Demokrat Parti ilk muhalefet partisi değildir; 1920’lerdeki denemeler ve ${D.bm1945} Millî Kalkınma Partisi daha öncedir.`,
    check: `Dört araç dört ayrı nesneye yönelir (yetki, gıda paylaştırması, servet, tarımsal ürün). ${D.bm1945} < ${D.demokratParti}.`,
    pitfall: "Ekmek karnesi, Millî Korunma ve Varlık Vergisini tek araç sanmak ya da Demokrat Parti’yi ilk muhalefet partisi diye koşulsuz yazmak.",
  },
];

export const ww2Supplement235 = {
  title: ww2Section235.title,
  figureTitle: ww2Section235.title,
  paragraphs: ww2Section235.paragraphs,
  summary: `${ww2Events235.map((e) => `${e.dateLabel} ${e.short}`).join(" → ")}. 23 Şubat ${D.bm1945} hukuki ilan, fiilî muharebe yok; Mayıs Avrupa, Eylül Pasifik bitişi. Araçları ayır: ${D.milliKorunma} Millî Korunma, ${D.varlikVergisi} karne ve Varlık Vergisi, Toprak Mahsulleri. ${D.bm1945} Millî Kalkınma Partisi < ${D.demokratParti} Demokrat Parti.`,
  appendSection: true as const,
  table: ww2Table,
  examples: ww2Examples235,
};

/* ---------- Dışa aktarım (tüm 7 ders için yeni ekler) ---------- */

export const depth235Supplements = {
  "degisen-sosyoekonomik-hayat": [socioSupplement235],
  "yirminci-yuzyil-baslarinda-osmanli": [frontsSupplement235],
  "milli-mucadele": [milliSupplement235],
  "ataturkculuk-inkilap": [inkilapSupplement235],
  "iki-savas-arasi-turkiye-dunya": [foreignSupplement235],
  "kuresel-savaslar-arasinda-turkiye-dunya": [interwarSupplement235],
  "ikinci-dunya-savasi-sonrasi": [ww2Supplement235],
};
