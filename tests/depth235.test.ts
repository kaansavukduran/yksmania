import { cyprusMapSupplement } from "../src/learning/cyprusMap346";
import { cyprusTimelineSupplement } from "../src/learning/cyprusTimeline345";
import { iranIraqMapSupplement } from "../src/learning/iranIraqMap344";
import { regionalMapSupplement } from "../src/learning/regionalMap343";
import { describe, expect, it } from "vitest";
import { electionProceduresSupplement } from "../src/learning/electionProcedures338";
import { postwarAlignmentSupplement, postwarEconomySupplement } from "../src/learning/postwarPolicy339";
import { regionalConflictSupplements } from "../src/learning/regionalConflicts342";
import { lessonGuides, studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { lessonTopic } from "../src/domain/studyPlan";
import { theorySupplements } from "../src/learning/theorySupplements";
import { sectionFigures } from "../src/learning/sectionFigures/registry";
import { sectionFigureGuideIds } from "../src/learning/sectionFigures/figureGuideIds";
import {
  BALKAN_EXCLUDED235,
  BALKAN_MEMBERS235,
  FRONT_CLUES235,
  HISTORY_DATES235,
  MILLI_FRONT_CLUES235,
  PRINCIPLES235,
  SADABAT_EXCLUDED235,
  SADABAT_MEMBERS235,
  SOCIO_CLUES235,
  SOURCE_CARDS235,
  WAR_TOOLS235,
  WOMEN_RIGHTS235,
  depth235Supplements,
  foreignExamples235,
  foreignSupplement235,
  fronts235,
  frontsExamples235,
  frontsSupplement235,
  inkilapExamples235,
  inkilapRows235,
  inkilapSupplement235,
  interwarExamples235,
  interwarSupplement235,
  milliEvents235,
  milliExamples235,
  milliSupplement235,
  powerStatusAt235,
  socioExamples235,
  socioSupplement235,
  ww2Events235,
  ww2Examples235,
  ww2Supplement235,
  ymdCode235,
} from "../src/learning/depth235";
import { depthFigures235 } from "../src/learning/sectionFigures/depthFigures235";

const lessons235 = {
  "degisen-sosyoekonomik-hayat": [socioSupplement235, socioExamples235],
  "yirminci-yuzyil-baslarinda-osmanli": [frontsSupplement235, frontsExamples235],
  "milli-mucadele": [milliSupplement235, milliExamples235],
  "ataturkculuk-inkilap": [inkilapSupplement235, inkilapExamples235],
  "iki-savas-arasi-turkiye-dunya": [foreignSupplement235, foreignExamples235],
  "kuresel-savaslar-arasinda-turkiye-dunya": [interwarSupplement235, interwarExamples235],
  "ikinci-dunya-savasi-sonrasi": [ww2Supplement235, ww2Examples235],
} as const;
const rawText = (id: string) => JSON.stringify(lessonGuides.get(id));

/** Her yıl, dersin kendi metnindeki bir ifadeyle eşleşir (tırnak biçimi dersin yazımıyla). */
const DATE_PHRASES: Record<keyof typeof HISTORY_DATES235, [string, string]> = {
  // 1 · Değişen sosyoekonomik hayat
  sayim1831: ["degisen-sosyoekonomik-hayat", "1831 sayımı"],
  baltaLimani: ["degisen-sosyoekonomik-hayat", "1838 Balta Limanı"],
  disBorc: ["degisen-sosyoekonomik-hayat", "1854'te dış borçlanmaya"],
  odemeKrizi: ["degisen-sosyoekonomik-hayat", "1875 ödeme krizi"],
  duyunUmumiye: ["degisen-sosyoekonomik-hayat", "1881 Düyûn-ı Umûmiye"],
  tesvikSanayi: ["degisen-sosyoekonomik-hayat", "1913 Teşvik-i Sanayi"],
  // 2 · 20. yüzyıl başlarında Osmanlı ve dünya
  ucluIttifak: ["yirminci-yuzyil-baslarinda-osmanli", "1882 Üçlü İttifak"],
  mesrutiyet1908: ["yirminci-yuzyil-baslarinda-osmanli", "1908'de II. Meşrutiyet"],
  otuzBirMart: ["yirminci-yuzyil-baslarinda-osmanli", "1909'daki31 Mart Olayı"],
  trablusgarp: ["yirminci-yuzyil-baslarinda-osmanli", "1911–1912 Trablusgarp"],
  usi: ["yirminci-yuzyil-baslarinda-osmanli", "1912 Uşi Antlaşması"],
  londra1913: ["yirminci-yuzyil-baslarinda-osmanli", "1913 Londra Antlaşması"],
  dunyaSavasiGiris: ["yirminci-yuzyil-baslarinda-osmanli", "29 Ekim 1914'te Osmanlı donanmasının"],
  canakkale1915: ["yirminci-yuzyil-baslarinda-osmanli", "1915 deniz harekâtı"],
  kutulAmare: ["yirminci-yuzyil-baslarinda-osmanli", "1916 Kutü'l-Amâre"],
  rusyaDevrim1917: ["yirminci-yuzyil-baslarinda-osmanli", "Rusya'da 1917 devrimleri"],
  mondros: ["yirminci-yuzyil-baslarinda-osmanli", "30 Ekim 1918 Mondros"],
  sevr1920: ["yirminci-yuzyil-baslarinda-osmanli", "1920 Sevr"],
  lozan1923: ["yirminci-yuzyil-baslarinda-osmanli", "1923 Lozan"],
  // 3 · Millî Mücadele
  milliBaslangic: ["milli-mucadele", "22 Haziran 1919 Amasya Genelgesi"],
  tbmmAcilis: ["milli-mucadele", "23 Nisan 1920’de Ankara’da açılan TBMM"],
  teskilatEsasiye: ["milli-mucadele", "20 Ocak 1921 Teşkilat-ı Esasiye Kanunu"],
  buyukTaarruz: ["milli-mucadele", "11 Ekim 1922 Mudanya"],
  lozanBaris: ["milli-mucadele", "24 Temmuz 1923 Lozan"],
  // 4 · Atatürkçülük ve Türk inkılabı
  inkilapTbmm: ["ataturkculuk-inkilap", "TBMM’nin açılması 1920"],
  saltanatKaldirildi: ["ataturkculuk-inkilap", "saltanatın kaldırılması 1 Kasım 1922"],
  cumhuriyetIlani: ["ataturkculuk-inkilap", "cumhuriyetin ilanı 29 Ekim 1923"],
  ucMart: ["ataturkculuk-inkilap", "3 Mart 1924’te halifelik kaldırıldı"],
  asarKaldirildi: ["ataturkculuk-inkilap", "1925’te aşarın kaldırılması"],
  medeniKanun: ["ataturkculuk-inkilap", "17 Şubat 1926’da kabul edildi"],
  harfInkilabi: ["ataturkculuk-inkilap", "1 Kasım 1928’de yeni Türk harflerinin kabulü"],
  milletMektepleri: ["ataturkculuk-inkilap", "1929 Millet Mektepleri"],
  belediyeHak: ["ataturkculuk-inkilap", "Belediye 1930"],
  ttkKurulus: ["ataturkculuk-inkilap", "Türk Tarih Kurumu 1931"],
  tdkKurulus: ["ataturkculuk-inkilap", "Türk Dil Kurumu 1932"],
  muhtarlikHak: ["ataturkculuk-inkilap", "köy muhtarlığı ve ihtiyar heyeti 1933"],
  sanayiPlani: ["ataturkculuk-inkilap", "1934 Birinci Beş Yıllık Sanayi Planı"],
  ilkelerAnayasa: ["ataturkculuk-inkilap", "İlkeler 1937’de Anayasa’ya girdi"],
  // 5 · İki savaş arası Türkiye ve dünya
  ankara1921: ["iki-savas-arasi-turkiye-dunya", "Ankara 1921"],
  halkFirkasi: ["iki-savas-arasi-turkiye-dunya", "1923 Halk Fırkası"],
  terakkiperver: ["iki-savas-arasi-turkiye-dunya", "1924 Terakkiperver Cumhuriyet Fırkası"],
  seyhSaid: ["iki-savas-arasi-turkiye-dunya", "1925 Şeyh Said İsyanı"],
  ankara1926: ["iki-savas-arasi-turkiye-dunya", "1926 Ankara Antlaşması"],
  mubadele1930: ["iki-savas-arasi-turkiye-dunya", "1930 uzlaşması"],
  mcKatilim: ["iki-savas-arasi-turkiye-dunya", "Türkiye 1932’de Milletler Cemiyetine katıldı"],
  balkanAntanti: ["iki-savas-arasi-turkiye-dunya", "1934 Balkan Antantı"],
  montro: ["iki-savas-arasi-turkiye-dunya", "20 Temmuz 1936 Montrö Boğazlar Sözleşmesi"],
  sadabat: ["iki-savas-arasi-turkiye-dunya", "1937 Sadabat Paktı"],
  hatayDevleti: ["iki-savas-arasi-turkiye-dunya", "1938 Hatay Devleti’nin kurulması"],
  hatayKatilim: ["iki-savas-arasi-turkiye-dunya", "1939 Türkiye’ye katılma kararı"],
  // 6 · İki küresel savaş arasında Türkiye ve dünya
  rusya1917: ["kuresel-savaslar-arasinda-turkiye-dunya", "1917 Rusya devrimleri"],
  milletlerCemiyeti: ["kuresel-savaslar-arasinda-turkiye-dunya", "Milletler Cemiyeti 1920’de"],
  mussolini: ["kuresel-savaslar-arasinda-turkiye-dunya", "İtalya’da Mussolini’nin 1922’de iktidara gelmesi"],
  locarno: ["kuresel-savaslar-arasinda-turkiye-dunya", "1925 Locarno düzenlemeleri"],
  almanyaMc: ["kuresel-savaslar-arasinda-turkiye-dunya", "Almanya 1926’da Milletler Cemiyetine girdi"],
  briandKellogg: ["kuresel-savaslar-arasinda-turkiye-dunya", "1928 Briand-Kellogg Paktı"],
  bunalim1929: ["kuresel-savaslar-arasinda-turkiye-dunya", "1929’da New York Borsasındaki çöküş"],
  turkiyeMc1932: ["kuresel-savaslar-arasinda-turkiye-dunya", "Türkiye 1932’de üye oldu"],
  hitler: ["kuresel-savaslar-arasinda-turkiye-dunya", "Almanya’da Hitler’in 1933’te yönetimi ele geçirmesi"],
  bm1945Kuresel: ["kuresel-savaslar-arasinda-turkiye-dunya", "1945 Birleşmiş Milletler"],
  // 7 · II. Dünya Savaşı ve sonrası
  mc1920Kiyas: ["ikinci-dunya-savasi-sonrasi", "Milletler Cemiyeti 1920"],
  asar1925Kiyas: ["ikinci-dunya-savasi-sonrasi", "1925’te kaldırılan aşar"],
  polonya1939: ["ikinci-dunya-savasi-sonrasi", "1 Eylül 1939’da Almanya’nın Polonya’yı işgali"],
  milliKorunma: ["ikinci-dunya-savasi-sonrasi", "1940 Millî Korunma Kanunu"],
  pearlHarbor: ["ikinci-dunya-savasi-sonrasi", "7 Aralık 1941’de Pearl Harbor"],
  varlikVergisi: ["ikinci-dunya-savasi-sonrasi", "1942 Varlık Vergisi"],
  adanaKahire: ["ikinci-dunya-savasi-sonrasi", "1943 Adana ve Kahire görüşmeleri"],
  normandiya: ["ikinci-dunya-savasi-sonrasi", "6 Haziran 1944 Normandiya Çıkarması"],
  bm1945: ["ikinci-dunya-savasi-sonrasi", "24 Ekim 1945’te yürürlüğe giren Şart"],
  demokratParti: ["ikinci-dunya-savasi-sonrasi", "1946 Demokrat Parti"],
};

describe("TYT Tarih depth 0.235 (final 7 Tarih lessons)", () => {
  it("appends a table section, a figure and two examples without touching the raw guide", () => {
    expect(Object.keys(depth235Supplements).sort()).toEqual(Object.keys(lessons235).sort());
    expect(Object.keys(depthFigures235).sort()).toEqual(Object.keys(lessons235).sort());
    for (const [id, [added, examples]] of Object.entries(lessons235)) {
      expect(sectionFigureGuideIds, id).toContain(id);
      const raw = lessonGuides.get(id)!;
      const shown = studyGuide(id)!;
      expect(raw.sections.some(({ title }) => title === added.title), id).toBe(false);
      expect(raw.examples.some(({ title }) => examples.some((e) => e.title === title)), id).toBe(false);
      expect(shown.sections.slice(0, raw.sections.length).map(({ title }) => title)).toEqual(raw.sections.map(({ title }) => title));
      expect(shown.sections.filter(({ table }) => table === added.table)).toHaveLength(1);
      const additions = id === "ikinci-dunya-savasi-sonrasi"
        ? [added, electionProceduresSupplement, postwarAlignmentSupplement, postwarEconomySupplement, ...regionalConflictSupplements, regionalMapSupplement, iranIraqMapSupplement, cyprusTimelineSupplement, cyprusMapSupplement]
        : [added];
      expect(theorySupplements[id]).toEqual(additions);
      expect(shown.sections.slice(raw.sections.length).map(({ title }) => title)).toEqual(additions.map(({ title }) => title));
      const last = shown.sections[raw.sections.length];
      expect(last.title).toBe(added.title);
      expect(last.figureTitle).toBe(added.title);
      expect(added.figureTitle).toBe(added.title);
      expect(last.paragraphs).toEqual(added.paragraphs);
      expect(last.table?.layout).toBe("table");
      expect(last.table!.rows.length).toBeGreaterThanOrEqual(5);
      expect(last.table!.rows.length).toBeLessThanOrEqual(8);
      expect(last.table!.headers.length).toBeLessThanOrEqual(5);
      expect(last.table!.rows.every((row) => row.length === last.table!.headers.length)).toBe(true);
      const addedExamples = additions.flatMap(({ examples: items }) => items);
      expect(addedExamples.slice(0, examples.length)).toEqual(examples);
      expect(shown.examples.slice(raw.examples.length)).toEqual(addedExamples);
      expect(shown.examples.slice(0, raw.examples.length)).toEqual(raw.examples);
      const sheet = studyCheatSheet(lessonTopic[id])!;
      expect(sheet.lessonId).toBe(id);
      expect(sheet.sections.slice(-additions.length).map(({ title }) => title)).toEqual(additions.map(({ title }) => title));
      const sheetSection = sheet.sections[sheet.sections.length - additions.length];
      expect(sheetSection.title).toBe(added.title);
      expect(sheetSection.table).toBe(last.table);
      expect(sheetSection.text).toEqual([added.summary]);
      expect(sheetSection.figureTitle).toBe(added.figureTitle);
      expect(JSON.stringify(sheet)).toContain(added.table.rows[0][1]);
      expect(sheet.examples.slice(-addedExamples.length).map(({ title }) => title)).toEqual(addedExamples.map(({ title }) => title));
      expect(sheet.cautions.slice(-addedExamples.length)).toEqual(addedExamples.map(({ pitfall }) => pitfall));
      for (const example of examples) {
        expect(example.steps.length).toBeGreaterThanOrEqual(3);
        for (const field of [example.title, example.prompt, example.strategy, example.answer, example.check, example.pitfall])
          expect(field.trim().length).toBeGreaterThan(10);
        expect(JSON.stringify(example)).not.toMatch(/ÖSYM|resmî sınav|resmi sınav/i);
        expect(JSON.stringify(example)).not.toMatch(/undefined|\bNaN\b|Infinity|\[object/);
      }
      const dumped = JSON.stringify(added);
      const visible = JSON.stringify([added.title, added.paragraphs, added.summary, added.table, added.examples]);
      expect(dumped).not.toMatch(/undefined|NaN|Infinity|\[object/);
      expect(visible).not.toMatch(/\b(the|and|yes|true|false|valid|scale|node|treaty|century)\b/i);
      expect(dumped).not.toMatch(/-\d/);
      expect(dumped).not.toMatch(/\.\.\./);
      const figure = sectionFigures[id]?.[added.title];
      expect(figure, id).toBeDefined();
      expect(figure!.steps!.length).toBe(added.table.rows.length);
      for (let step = 0; step < figure!.steps!.length; step++) {
        const frame = figure!.draw(0, step);
        expect(frame.readout!.length).toBeGreaterThanOrEqual(2);
        expect(JSON.stringify(frame)).not.toMatch(/\bNaN\b|Infinity|null|undefined/);
        expect(JSON.stringify(frame.readout)).not.toMatch(/-\d/);
      }
    }
  });

  it("takes every year from the lessons' own text and invents none", () => {
    for (const [key, [id, phrase]] of Object.entries(DATE_PHRASES)) {
      expect(rawText(id), `${key}: ${phrase}`).toContain(phrase);
      expect(phrase).toContain(String(HISTORY_DATES235[key as keyof typeof HISTORY_DATES235]));
    }
    expect(Object.keys(DATE_PHRASES).sort()).toEqual(Object.keys(HISTORY_DATES235).sort());
    for (const [id, [added, examples]] of Object.entries(lessons235)) {
      const fig = depthFigures235[id][added.title];
      const frames = fig.steps!.map((_, s) => fig.draw(0, s));
      const allText = JSON.stringify([added, examples, fig.caption, fig.alt, fig.steps, frames]);
      const years = new Set(allText.match(/\b1[5-9]\d\d\b/g) ?? []);
      for (const y of years) expect(rawText(id), `${id}: ${y}`).toContain(y);
    }
  });

  it("derives the XIX-XX. century fiscal debt state and classifies untimed institutions by function", () => {
    const rows = socioSupplement235.table.rows;
    expect(rows.map((r) => Number(r[0]))).toEqual([1831, 1838, 1854, 1875, 1881, 1913]);
    const state = (y: number) =>
      y >= 1881 ? "Alacaklı gelir denetimi" : y >= 1875 ? "Ödeme güçlüğü" : y >= 1854 ? "Dış borç ve faiz yükü" : "Henüz dış borç yok";
    for (const r of rows) expect(r[4], r[0]).toBe(state(Number(r[0])));
    expect(socioExamples235[0].answer).toContain(`16 yıl (1838→1854), 21 yıl (1854→1875) ve 6 yıl (1875→1881); ilk borçtan gelir denetimine toplam 27 yıl.`);
    const pick = (clues: string[]) =>
      Object.values(SOCIO_CLUES235)
        .flat()
        .filter((v, i, a) => a.indexOf(v) === i)
        .filter((n) => clues.every((c) => SOCIO_CLUES235[c].includes(n)));
    expect(pick(["ekonomi"])).toHaveLength(3);
    expect(pick(["ekonomi", "teknik iş gücü"])).toEqual(["Sanayi mektebi (Islah-ı Sanayi)"]);
    expect(pick(["eğitim", "sivil yönetici"])).toEqual(["Mülkiye"]);
    expect(socioExamples235[1].answer).toContain("B: Sanayi mektebi (Islah-ı Sanayi). C: Mülkiye. D: Düyûn-ı Umûmiye.");
    const text = rawText("degisen-sosyoekonomik-hayat");
    for (const phrase of ["Balta Limanı Ticaret Antlaşması", "Muharrem Kararnamesi", "Memleket Sandıkları", "Ziraat Bankası", "Islah-ı Sanayi", "Darülaceze"])
      expect(text, phrase).toContain(phrase);
  });

  it("classifies WWI fronts by border/initiative rule and evaluates year-indexed bloc alignments", () => {
    const rows = frontsSupplement235.table.rows;
    expect(rows).toHaveLength(7);
    const kind = (inB: boolean, off: boolean) => (!inB ? "Sınır dışı yardım" : off ? "İleri harekât" : "Savunma");
    fronts235.forEach((f, i) => expect(rows[i][1]).toBe(kind(f.inBorders, f.offensive)));
    expect(rows.filter((r) => r[1] === "İleri harekât").map((r) => r[0])).toEqual(["Kafkas", "Kanal"]);
    expect(rows.filter((r) => r[1] === "Savunma").map((r) => r[0])).toEqual(["Çanakkale", "Irak", "Suriye-Filistin", "Hicaz-Yemen"]);
    expect(rows.filter((r) => r[1] === "Sınır dışı yardım").map((r) => r[0])).toEqual(["Galiçya, Romanya, Makedonya"]);
    const pick = (clues: string[]) => fronts235.map((f) => f.name).filter((n) => clues.every((c) => FRONT_CLUES235[c].includes(n)));
    expect(pick(["1916 başarısı"])).toEqual(["Kafkas", "Irak"]);
    expect(pick(["1916 başarısı", "İngiltere"])).toEqual(["Irak"]);
    expect(frontsExamples235[0].answer).toContain("A: kesin seçilemez; 2 aday (Kafkas ve Irak). B: Irak (savunma).");
    expect(powerStatusAt235("İtalya", 1914)).toBe("Tarafsız");
    expect(powerStatusAt235("İtalya", 1915)).toBe("İtilaf (savaşan)");
    expect(powerStatusAt235("Bulgaristan", 1915)).toBe("İttifak (savaşan)");
    expect(powerStatusAt235("ABD", 1917)).toBe("İtilaf (savaşan)");
    expect(powerStatusAt235("Rusya", 1918)).toBe("Brest-Litovsk ile resmî çekiliş");
    expect(frontsExamples235[1].answer).toContain("Aralıklar: 3 yıl, 1 yıl, 2 yıl, 4 yıl (toplam 10 yıl).");
  });

  it("orders Milli Mücadele events by exact calendar day and computes TBMM/1921 Constitution stage", () => {
    const rows = milliSupplement235.table.rows;
    expect(rows).toHaveLength(8);
    expect(milliEvents235.every((e, i) => i === 0 || ymdCode235(milliEvents235[i - 1].date) < ymdCode235(e.date))).toBe(true);
    const stage = (code: number) =>
      code >= 19210120 ? "TBMM ve 1921 Anayasası var" : code >= 19200423 ? "TBMM açık, anayasa öncesi" : "TBMM henüz açılmadı";
    milliEvents235.forEach((e, i) => expect(rows[i][4], e.name).toBe(stage(ymdCode235(e.date))));
    expect(rows.find((r) => r[1] === "Misak-ı Millî")![4]).toBe("TBMM henüz açılmadı");
    expect(rows.find((r) => r[1] === "Gümrü Antlaşması")![4]).toBe("TBMM açık, anayasa öncesi");
    expect(milliExamples235[0].answer).toContain("Misak-ı Millî’nin kabulü (28 Ocak 1920 — TBMM henüz açılmadı)");
    expect(milliExamples235[0].answer).toContain("Ateşkes: Mudanya; TBMM’nin reddettiği imza: Sevr.");
    const frontPick = (clues: string[]) =>
      (["Doğu Cephesi", "Güney Cephesi", "Batı Cephesi"] as const).filter((f) => clues.every((c) => MILLI_FRONT_CLUES235[c].includes(f)));
    expect(frontPick(["düzenli birlik"])).toEqual(["Doğu Cephesi", "Batı Cephesi"]);
    expect(frontPick(["düzenli birlik", "Ermenistan"])).toEqual(["Doğu Cephesi"]);
    expect(milliExamples235[1].answer).toBe("A: kesin seçilemez; 2 aday (Doğu Cephesi ve Batı Cephesi). B: Doğu Cephesi. C: Güney Cephesi. D: Batı Cephesi.");
  });

  it("checks the multi-principle reform matrix, 1937 threshold, and stepped women's rights", () => {
    const rows = inkilapSupplement235.table.rows;
    expect(rows.map((r) => Number(r[0]))).toEqual([1922, 1923, 1924, 1926, 1928, 1931, 1934, 1937]);
    for (const p of PRINCIPLES235) expect(inkilapRows235.filter((r) => r.principles.includes(p)).length, p).toBeGreaterThanOrEqual(2);
    const laikHalk = rows.filter((r) => r[3].includes("Laiklik") && r[3].includes("Halkçılık"));
    expect(laikHalk).toHaveLength(3);
    expect(rows.filter((r) => Number(r[0]) < 1937)).toHaveLength(7);
    expect(inkilapExamples235[0].answer).toContain("1937 öncesinde 7 düzenleme vardır; ilk düzenleme ile 1937 arasında 15 yıl geçmiştir.");
    const wYears = WOMEN_RIGHTS235.map((w) => HISTORY_DATES235[w.key]);
    expect(wYears).toEqual([1926, 1930, 1933, 1934]);
    expect(wYears.slice(1).map((y, i) => y - wYears[i])).toEqual([4, 3, 1]);
    expect(inkilapExamples235[1].answer).toContain("Aralıklar 4 yıl, 3 yıl, 1 yıl (toplam 8 yıl). 1933 yılında henüz gerçekleşmemiş olan adım 1934 milletvekili seçme ve seçilme hakkıdır.");
  });

  it("derives interwar Turkish foreign policy phases, pact sets, and party closure types", () => {
    const rows = foreignSupplement235.table.rows;
    expect(rows.map((r) => Number(r[0]))).toEqual([1926, 1930, 1932, 1934, 1936, 1937, 1939]);
    const phase = (y: number) =>
      y <= 1930 ? "Lozan’dan kalan sorun (1923–1930)" : y <= 1938 ? "Güvenlik ve iş birliği (1930–1938)" : "1938 sonrası tamamlanma";
    for (const r of rows) expect(r[4], r[0]).toBe(phase(Number(r[0])));
    const common = BALKAN_MEMBERS235.filter((m) => (SADABAT_MEMBERS235 as readonly string[]).includes(m));
    const union = new Set([...BALKAN_MEMBERS235, ...SADABAT_MEMBERS235]);
    expect(common).toEqual(["Türkiye"]);
    expect(union.size).toBe(7);
    expect([...BALKAN_EXCLUDED235, ...SADABAT_EXCLUDED235]).toEqual(["Bulgaristan", "Arnavutluk", "Suriye"]);
    expect(foreignExamples235[0].answer).toContain("Kesişim yalnız Türkiye’dir; toplam 7 farklı ülke vardır.");
    expect(foreignExamples235[1].answer).toContain("Terakkiperver kapatılmış (1925 − 1924 = 1 yıl fark), Serbest Fırka aynı yıl (1930) kendisini feshetmiştir.");
  });

  it("evaluates the 1929 crisis threshold and distinguishes source evidence types", () => {
    const rows = interwarSupplement235.table.rows;
    expect(rows.map((r) => Number(r[0]))).toEqual([1917, 1920, 1922, 1925, 1928, 1929, 1933]);
    const rel = (y: number) => (y < 1929 ? "1929 bunalımı öncesi" : y === 1929 ? "Küresel bunalım eşiği" : "1929 bunalımı sonrası");
    for (const r of rows) expect(r[4], r[0]).toBe(rel(Number(r[0])));
    expect(1929 - 1922).toBe(7);
    expect(1933 - 1929).toBe(4);
    expect(1933 - 1922).toBe(11);
    expect(interwarExamples235[0].answer).toContain("Mussolini 1929’dan 7 yıl önce iktidara gelmiştir. İki iktidar arasında 11 yıl vardır.");
    expect(SOURCE_CARDS235.filter((c) => c.kind === "Niyet ve yükümlülük belgesi").map((c) => c.id)).toEqual(["A", "D"]);
    expect(interwarExamples235[1].answer).toContain(`İki örgüt arasında ${1945 - 1920} yıl vardır.`);
  });

  it("computes WWII Turkey legal/field status, 1945 five-stage calendar, and wartime economic tools", () => {
    const rows = ww2Supplement235.table.rows;
    expect(rows).toHaveLength(8);
    expect(ww2Events235.every((e, i) => i === 0 || ymdCode235(ww2Events235[i - 1].date) < ymdCode235(e.date))).toBe(true);
    const trStatus = (code: number) =>
      code >= 19450902
        ? "Savaş bitti, savaş sonrası geçiş"
        : code >= 19450223
          ? "Hukuki ilan var, fiilî muharebe yok"
          : "Çatışma dışında, savaş ilanı yok";
    ww2Events235.forEach((e, i) => expect(rows[i][4], e.name).toBe(trStatus(ymdCode235(e.date))));
    expect(ww2Examples235[0].answer).toContain(`İki bitiş arasında ${9 - 5} ay, küresel savaşta ${1945 - 1939} yıl vardır.`);
    expect(WAR_TOOLS235).toHaveLength(4);
    expect(ww2Examples235[1].answer).toContain("Demokrat Parti ilk muhalefet partisi değildir; 1920’lerdeki denemeler ve 1945 Millî Kalkınma Partisi daha öncedir.");
  });

  it("builds figure labels and readouts from the table data", () => {
    const frame = (id: string, title: string, step: number) => depthFigures235[id][title].draw(0, step);
    const labels = (f: ReturnType<typeof frame>) => f.els.flatMap((el) => (el.k === "text" ? [el.s] : []));
    socioSupplement235.table.rows.forEach((row, step) => {
      const f = frame("degisen-sosyoekonomik-hayat", socioSupplement235.title, step);
      expect(labels(f).some((s) => s.startsWith(row[0]))).toBe(true);
      expect(f.readout![0]).toBe(`${row[0]} · ${row[1]} · ${row[2]}.`);
      expect(f.readout![2]).toContain(row[4]);
    });
    frontsSupplement235.table.rows.forEach((row, step) => {
      const f = frame("yirminci-yuzyil-baslarinda-osmanli", frontsSupplement235.title, step);
      expect(labels(f)).toContain(fronts235[step].short);
      expect(labels(f)).toContain(row[1]);
      expect(f.readout![0]).toContain(row[0]);
      expect(f.readout![0]).toContain(row[1]);
      expect(f.els.filter((el) => el.k === "vec")).toHaveLength(1);
    });
    milliSupplement235.table.rows.forEach((row, step) => {
      const f = frame("milli-mucadele", milliSupplement235.title, step);
      expect(f.readout![0]).toBe(`${row[0]} · ${row[1]} · ${row[2]}.`);
      expect(f.readout![2]).toContain(row[4]);
    });
    inkilapSupplement235.table.rows.forEach((row, step) => {
      const f = frame("ataturkculuk-inkilap", inkilapSupplement235.title, step);
      expect(labels(f)).toContain(`${row[0]} ${inkilapRows235[step].short}`);
      expect(f.readout![1]).toContain(row[3]);
      expect(f.els.filter((el) => el.k === "vec")).toHaveLength(inkilapRows235[step].principles.length);
    });
    foreignSupplement235.table.rows.forEach((row, step) => {
      const f = frame("iki-savas-arasi-turkiye-dunya", foreignSupplement235.title, step);
      expect(labels(f).some((s) => s.startsWith(row[0]))).toBe(true);
      expect(f.readout![0]).toContain(row[1]);
      expect(f.readout![2]).toContain(row[4]);
    });
    interwarSupplement235.table.rows.forEach((row, step) => {
      const f = frame("kuresel-savaslar-arasinda-turkiye-dunya", interwarSupplement235.title, step);
      expect(labels(f).some((s) => s.startsWith(row[0]))).toBe(true);
      expect(f.readout![0]).toBe(`${row[0]} · ${row[1]} · ${row[2]}.`);
      expect(f.readout![2]).toContain(row[4]);
    });
    ww2Supplement235.table.rows.forEach((row, step) => {
      const f = frame("ikinci-dunya-savasi-sonrasi", ww2Supplement235.title, step);
      expect(f.readout![0]).toBe(`${row[0]} · ${row[1]} · ${row[2]}.`);
      expect(f.readout![2]).toContain(row[4]);
    });
  });
});
