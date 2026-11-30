import type { GuideSection, WorkedExample } from "./guides/types";

/*
 * TYT Felsefe derinleştirmesi (0.236): İlk Çağ felsefesi, Orta Çağ felsefesi,
 * Rönesans felsefesi ve Aydınlanma felsefesi. Kabul edilmiş rehber içeriği
 * değişmez; tablo bölümü, iki özgün çözümlü örnek ve bölüm çizimi görüntüleme
 * katmanında eklenir. Terimler, görüş adları, düşünür eşleştirmeleri ve
 * dönem aralıkları yalnız ilgili dersin kendi anlatımından alınır; ders bir
 * satır için ad veya yüzyıl vermiyorsa tabloda da eklenmez. Sınıflamalar ve
 * çıkarım denetimleri kodda kuralla üretilir; paragraflar, tablo hücreleri,
 * çizim okumaları ve Kopya Kâğıdı özetleri aynı dışa aktarılmış verilerden
 * gelir. Genel yargıları modül yüklenirken korumalar denetler.
 */

const guard = (ok: boolean, message: string) => {
  if (!ok) throw new Error(`depth236: ${message}`);
};
const joinTr = (xs: readonly string[]) =>
  xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ve ${xs.at(-1)}`;
const yesNo = (b: boolean) => (b ? "Evet" : "Hayır");

/* ======================================================================
 * 1. İlk Çağ felsefesi: doğadan insana sekiz çizgi ve iyi yaşam ölçütleri
 * ==================================================================== */

export const ancientDomains236 = ["Arkhe", "Değişim", "Bilgi", "Sistem"] as const;
export type AncientDomain236 = (typeof ancientDomains236)[number];
export type AncientCenter236 = "doğa" | "insan";
export type AncientClue236 =
  | "tek-temel"
  | "coklu-duzen"
  | "duzenli-degisim"
  | "degismez-birlik"
  | "goreceli-ayrim"
  | "karsi-ornek"
  | "ayri-idea"
  | "tekilde-form";

export interface AncientRow236 {
  id: string;
  short: string;
  label: string;
  domain: AncientDomain236;
  center: AncientCenter236;
  clue: AncientClue236;
  mechShort: string;
  thinkers: readonly string[];
  core: string;
  caution: string;
}

/** Düşünür adları ve ayrımlar dersin kendi bölümlerindeki anlatımla; tarih eklenmez. */
export const ancientRows236: readonly AncientRow236[] = [
  {
    id: "tek-arkhe",
    short: "Tek arkhe",
    label: "Tek arkhe: madde ve apeiron",
    domain: "Arkhe",
    center: "doğa",
    clue: "tek-temel",
    mechShort: "Su, apeiron, hava",
    thinkers: ["Thales", "Anaksimandros", "Anaksimenes"],
    core: "Thales suyu, Anaksimandros sınırsız–belirsiz apeironu, Anaksimenes havayı ve yoğunlaşma–seyrekleşmeyi temel alır.",
    caution: "Apeiron belirli bir maddeyle eşitlenmez; bu ilkeler bugünkü kimya element listesi değildir.",
  },
  {
    id: "cokcu-oge",
    short: "Çokçu öğe",
    label: "Çokçu öğeler ve atom",
    domain: "Arkhe",
    center: "doğa",
    clue: "coklu-duzen",
    mechShort: "Kök, nous, atom",
    thinkers: ["Empedokles", "Anaksagoras", "Demokritos"],
    core: "Empedokles dört kök ile sevgi–nefret güçlerini, Anaksagoras çoklu öğe ile nousu, Demokritos atom ile boşluğu kullanır.",
    caution: "Öğelerin kendisi ile onları birleştiren veya düzenleyen ilke ayrı tutulur; atom modern deney modeli değildir.",
  },
  {
    id: "degisim-logos",
    short: "Değişim–logos",
    label: "Değişim ve logos",
    domain: "Değişim",
    center: "doğa",
    clue: "duzenli-degisim",
    mechShort: "Ateş ve logos",
    thinkers: ["Herakleitos"],
    core: "Sürekli değişimi ve karşıtların ilişkisini ateşle simgeler; logos değişimin başıboş karmaşa olmadığını gösterir.",
    caution: "Her şey değişir ifadesi hiçbir düzen veya ilişki düşünülemez demek değildir.",
  },
  {
    id: "degismez-varlik",
    short: "Değişmez varlık",
    label: "Varlığın birliği ve değişmezlik",
    domain: "Değişim",
    center: "doğa",
    clue: "degismez-birlik",
    mechShort: "Birlik ve akıl",
    thinkers: ["Parmenides"],
    core: "Varlığın birliği ve değişmezliği öne çıkar; yokluktan varlık çıkması sorgulanır, duyusal oluş ile akılsal varlık ayrılır.",
    caution: "Herakleitos ile mantıksal karşılaştırma, birinin diğerine belgeli yanıt yazdığını kanıtlamaz.",
  },
  {
    id: "sofist-olcu",
    short: "Sofistler",
    label: "Göreceli ölçü ve üçlü sav",
    domain: "Bilgi",
    center: "insan",
    clue: "goreceli-ayrim",
    mechShort: "Ölçü ve üç düzey",
    thinkers: ["Protagoras", "Gorgias"],
    core: "Protagoras insanı ölçü sayar; Gorgias’a atfedilen üçlü sav varlık, bilme ve bildirme düzeylerini ayrı ayrı sorgular.",
    caution: "Sofist başlığı birden çok düşünürü kapsar; bütün sofistler aynı savı aynı güçte savunmaz.",
  },
  {
    id: "sokrates-tanim",
    short: "Sokrates",
    label: "Tanım sorgulama ve bilgi–erdem",
    domain: "Bilgi",
    center: "insan",
    clue: "karsi-ornek",
    mechShort: "İroni ve doğurtma",
    thinkers: ["Sokrates"],
    core: "Önerilen tanımı karşı örnekle sınar (ironi ve doğurtma); iyiyi bilmek ile iyi eylem arasında güçlü bağ kurar.",
    caution: "Sorgulama alay ederek küçük düşürmek değildir; Platon’un idealar öğretisi doğrudan Sokrates’in sözü sayılmaz.",
  },
  {
    id: "platon-idea",
    short: "Platon",
    label: "İdealar, episteme ve bütün uyumu",
    domain: "Sistem",
    center: "insan",
    clue: "ayri-idea",
    mechShort: "İdea ve episteme",
    thinkers: ["Platon"],
    core: "Değişmeyen idealar ile duyusal nesneyi, episteme ile doxayı ayırır; mağara benzetmesi ve adalette bütün uyumunu kurar.",
    caution: "İdea anlık özel fikir değildir; mağara çizimi idealar öğretisinin deneysel ispatı sayılmaz.",
  },
  {
    id: "aristoteles-form",
    short: "Aristoteles",
    label: "Tekilde form, dört neden ve orta",
    domain: "Sistem",
    center: "insan",
    clue: "tekilde-form",
    mechShort: "Madde–form, orta",
    thinkers: ["Aristoteles"],
    core: "Tekil varlıkta madde–form birliğini, potansiyel–aktüel oluşu ve dört nedeni açıklar; erdemi alışkanlık ve akıllı seçimle orta sayar.",
    caution: "Form yalnız dış çizgi değildir; orta her durumda iki sayının aritmetik ortalaması demek değildir.",
  },
];

/** Sorun alanı ve açıklama yapısından ilgili satırı kuralla bulur. */
export const classifyAncient236 = (domain: AncientDomain236, clue: AncientClue236) =>
  ancientRows236.find((r) => r.domain === domain && r.clue === clue);

const natureRows236 = ancientRows236.filter((r) => r.center === "doğa");
const humanRows236 = ancientRows236.filter((r) => r.center === "insan");
{
  guard(ancientRows236.length === 8, "İlk Çağ tablosu sekiz satır olmalı");
  guard(natureRows236.length === 4 && humanRows236.length === 4, "doğa ve insan ekseni dörder satır olmalı");
  guard(ancientDomains236.every((d) => ancientRows236.filter((r) => r.domain === d).length === 2), "her sorun alanında iki satır olmalı");
  guard(new Set(ancientRows236.map((r) => `${r.domain}:${r.clue}`)).size === ancientRows236.length, "alan ve ipucu çifti benzersiz olmalı");
  guard(new Set(ancientRows236.flatMap((r) => r.thinkers)).size === ancientRows236.flatMap((r) => r.thinkers).length, "her İlk Çağ düşünürü tek satırda anılmalı");
  guard(ancientRows236.every((r) => r.thinkers.length <= 3), "her satırda en çok üç düşünür olmalı");
}

const ancientTable = {
  layout: "table" as const,
  headers: ["Alan", "Çizgi", "Derste anılan", "Açıklama yapısı", "Okurken dikkat"],
  rows: ancientRows236.map((r) => [r.domain, r.label, r.thinkers.join(", "), r.core, r.caution]),
};

export const ancientSection236: GuideSection = {
  title: "Sekiz çizgi, iki eksen: doğadan insana ilk soruları ayır",
  paragraphs: [
    `Tablo İlk Çağ felsefesindeki ${ancientRows236.length} ana çizgiyi dört sorun alanında toplar: ${joinTr(ancientDomains236.map((d) => d.toLocaleLowerCase("tr-TR")))}. İlk ${natureRows236.length} satır doğa ekseninde çokluğun ilk ilkesini (arkhe) ve değişimin nasıl düşünülebileceğini araştırır; sonraki ${humanRows236.length} satır insanın yargı ölçülerine, tanım sorgulamasına, bilgi–varlık ayrımına ve ortak yaşama yönelir.`,
    `Doğa ekseninde yalnız madde adını ezberlemek yetmez. Tek ilke arayanlarda belirli madde (Thales, Anaksimenes) ile sınırsız–belirsiz apeiron (Anaksimandros) ayrılır; çokçu çizgide öğeler ile onları birleştiren veya düzenleyen ilke (sevgi–nefret, nous, boşlukta hareket) ayrı okunur. Herakleitos değişimi düzenleyen logosu, Parmenides ise değişmez varlığın akılla kavranışını öne çıkarır.`,
    `İnsan ekseninde sofistleri tek savda toplamak hatalıdır: Protagoras göreceli ölçüyü, Gorgias varlık–bilme–bildirme ayrımını gündeme getirir. Sokrates karşı örnekle tanım ararken Platon değişmez ideaları duyusal nesneden ayırır; Aristoteles ise formu tekil nesnede maddeyle birlikte kurar ve erdemi akıllı seçimle belirlenen orta olarak açıklar. İyi yaşam sorusunda Lao Tzu’nun doğal akış, Konfüçyüs’ün ilişkilerde kendini yetiştirme ve Epiktetos’un denetim alanı ayrımları da aynı başlığı zenginleştirir.`,
  ],
  table: ancientTable,
  figureTitle: "Sekiz çizgi, iki eksen: doğadan insana ilk soruları ayır",
};

/** Örnek 1: tabloyu kuralla uygulayan dört özgün pasaj. */
export const ancientProbe236 = ([
  {
    key: "A",
    text: "Çeşitliliği tek bir maddeyle açıklamak yerine çok sayıda temel öğe ile bunları düzenleyen ayrı bir ilke birlikte düşünülüyor.",
    domain: "Arkhe",
    clue: "coklu-duzen",
  },
  {
    key: "B",
    text: "Evrendeki her şey karşıtlıklar içinde sürekli dönüşür; ancak bu akış gelişigüzel bir karmaşa değil, akla uygun bir düzen izler.",
    domain: "Değişim",
    clue: "duzenli-degisim",
  },
  {
    key: "C",
    text: "Yokluktan varlık çıkması düşünülemez; duyular hareket gösterse de akıl varlığı bir ve değişmez olarak kavrar.",
    domain: "Değişim",
    clue: "degismez-birlik",
  },
  {
    key: "D",
    text: "Bir meşe tohumunu meşe ağacı yapan düzen, ağaçtan ayrı bir alanda değil tekil ağacın kendi madde–form birliğinde gerçekleşir.",
    domain: "Sistem",
    clue: "tekilde-form",
  },
] as const).map((p) => ({ ...p, row: classifyAncient236(p.domain, p.clue)! }));
{
  for (const p of ancientProbe236) guard(p.row !== undefined, `${p.key} bir İlk Çağ satırıyla eşleşmeli`);
  guard(new Set(ancientProbe236.map((p) => p.row.id)).size === ancientProbe236.length, "dört pasaj dört ayrı satıra gitmeli");
}

/** Örnek 2: dersteki iyi yaşam ve uyum ölçütleri (Lao Tzu, Konfüçyüs, Epiktetos, Aristoteles, Sokrates). */
export type LifeCriterion236 = "dogal-akis" | "iliski-ictenlik" | "denetim-alani" | "akilli-orta" | "bilgi-erdem";
export interface LifeRule236 {
  thinker: string;
  criterion: LifeCriterion236;
  principle: string;
  boundary: string;
}
export const ancientLifeRules236: readonly LifeRule236[] = [
  {
    thinker: "Lao Tzu",
    criterion: "dogal-akis",
    principle: "Zorlama ve yapay müdahale yerine Tao’nun doğal akışıyla uyum.",
    boundary: "Mutlak anlamda hiçbir şey yoktur savına indirgenmez.",
  },
  {
    thinker: "Konfüçyüs",
    criterion: "iliski-ictenlik",
    principle: "Kendini yetiştirme ve toplumsal ilişkilerde saygı, içtenlik ve ölçülü davranma.",
    boundary: "Başkasının görmesi için sergilenen dış görünüşle içtenlik aynı değildir.",
  },
  {
    thinker: "Epiktetos",
    criterion: "denetim-alani",
    principle: "Kendi yargı ve tutumlarımız ile doğrudan denetimimizde olmayan dış koşulları ayırma.",
    boundary: "Hiçbir eylemde bulunma veya hiçbir sorunu değiştirme buyruğu değildir.",
  },
  {
    thinker: "Aristoteles",
    criterion: "akilli-orta",
    principle: "Alışkanlık ve akıllı seçimle koşula ve kişiye uygun ortayı belirleme.",
    boundary: "Her durumda iki sayının basit ortalaması değildir.",
  },
  {
    thinker: "Sokrates",
    criterion: "bilgi-erdem",
    principle: "İyiyi gerçekten bilmek ile iyi eylem arasındaki bağ; kötülüğün bilgisizlikle açıklanması.",
    boundary: "Yalnız birkaç cümleyi ezberlemekle aynı tutulmaz.",
  },
];
export const classifyLife236 = (c: LifeCriterion236) => ancientLifeRules236.find((r) => r.criterion === c);

export const ancientLifeProbe236 = ([
  {
    key: "1",
    text: "Hava durumunu değiştiremem; ama planım bozulduğunda öfkeyle mi yoksa soğukkanlılıkla mı tepki vereceğime ilişkin yargımı gözden geçirebilirim.",
    criterion: "denetim-alani",
  },
  {
    key: "2",
    text: "Büyüklere yalnız başkaları izlerken saygılı görünmek yetmez; kendini yetiştirme, ilişkilerde içtenlik ve ölçülü tutumu birlikte sürdürmektir.",
    criterion: "iliski-ictenlik",
  },
  {
    key: "3",
    text: "Doğal düzeni yapay zorlamalarla eğip bükmek yerine akışla uyumlu bir yol izlemek yaşamı daha dengeli kılar.",
    criterion: "dogal-akis",
  },
  {
    key: "4",
    text: "Cömertlik ne cimrilik ne de savurganlıktır; kime, ne zaman ve ne ölçüde verileceğini akıllı seçim ve alışkanlıkla belirlemektir.",
    criterion: "akilli-orta",
  },
] as const).map((p) => ({ ...p, rule: classifyLife236(p.criterion)! }));
{
  for (const p of ancientLifeProbe236) guard(p.rule !== undefined, `iyi yaşam ${p.key} eşleşmeli`);
  guard(new Set(ancientLifeProbe236.map((p) => p.rule.thinker)).size === ancientLifeProbe236.length, "dört iyi yaşam pasajı dört ayrı düşünürü göstermeli");
}

export const ancientExamples236: WorkedExample[] = [
  {
    title: "Dört pasajda doğa ve varlık çizgisini kuralla ayır",
    prompt: `Aşağıdaki özgün açıklamaların her birini İlk Çağ tablosundaki sorun alanı ve düşünür çizgisiyle eşleştir. ${ancientProbe236.map((p) => `${p.key}) ${p.text}`).join(" ")}`,
    strategy: "Önce pasajın hangi soruna yanıt verdiğini (arkhe, değişim, bilgi ya da varlık–form) bul; sonra öğe, düzen ve formun yerini gösteren ipucunu eşleştir.",
    steps: ancientProbe236.map((p) => ({
      label: p.key,
      expression: `${p.domain} → ${p.row.label} (${p.row.thinkers.join(", ")})`,
      explanation: `${p.row.core} Dikkat: ${p.row.caution}`,
    })),
    answer: ancientProbe236.map((p) => `${p.key}: ${p.row.label} (${p.row.thinkers.join(", ")})`).join("; ") + ".",
    check: "B’de değişim ile düzen birlikte verildiği için Herakleitos seçilir; D’de form tekil nesnenin içinde kurulduğu için Platon’un ayrı idealarından ayrılıp Aristoteles’e gider.",
    pitfall: "Değişim geçen her metni düzensizlik sanmak ya da form sözcüğünü görür görmez Platon ile Aristoteles’i karıştırmak.",
  },
  {
    title: "Dört iyi yaşam ölçütünü düşünürüyle eşleştir",
    prompt: `İyi yaşam ve uyum sorusuna verilen şu dört özgün örneği dersteki düşünürlerle (Lao Tzu, Konfüçyüs, Epiktetos, Aristoteles) eşleştir ve her birinin sınırını belirt. ${ancientLifeProbe236.map((p) => `${p.key}) ${p.text}`).join(" ")}`,
    strategy: "Her ifadede eylemi düzenleyen temel ölçütü çıkar: denetim alanı ayrımı mı, ilişkilerde içtenlik mi, doğal akışla uyum mu, alışkanlık ve akıllı seçimle orta mı?",
    steps: ancientLifeProbe236.map((p) => ({
      label: `${p.key}. ifade`,
      expression: `${p.rule.thinker} → ${p.rule.principle}`,
      explanation: `Sınır: ${p.rule.boundary}`,
    })),
    answer: ancientLifeProbe236.map((p) => `${p.key}: ${p.rule.thinker}`).join("; ") + ".",
    check: "1’de dış olay ile kendi yargımız ayrılır (edilgenlik buyruğu değil); 2’de dış görünüş ile içtenlik ayrılır; 4’te orta aritmetik bölme değil koşula uygun akıllı seçimdir.",
    pitfall: "Epiktetos’un denetim ayrımını hiçbir şey yapmama buyruğu ya da Lao Tzu’nun Tao anlayışını mutlak hiçlik savı sanmak.",
  },
];

export const ancientSupplement236 = {
  title: ancientSection236.title,
  figureTitle: ancientSection236.title,
  paragraphs: ancientSection236.paragraphs,
  summary: `İlk Çağ’da dört sorun alanı: Arkhe (tek ilke: Thales, Anaksimandros, Anaksimenes; çokçu: Empedokles, Anaksagoras, Demokritos), Değişim (Herakleitos logosla değişim, Parmenides değişmez birlik), Bilgi (Protagoras, Gorgias; Sokrates karşı örnekle tanım), Sistem (Platon ayrı idea, Aristoteles tekilde madde–form ve orta). İyi yaşamda Lao Tzu, Konfüçyüs ve Epiktetos ayrı ölçütler kurar.`,
  appendSection: true as const,
  table: ancientTable,
  examples: ancientExamples236,
};

/* ======================================================================
 * 2. Orta Çağ felsefesi: iki gelenek, yöntemler, varlık dayanağı ve irade
 * ==================================================================== */

export const medievalTraditions236 = ["Patristik", "Skolastik", "İslam"] as const;
export type MedievalTradition236 = (typeof medievalTraditions236)[number];
/** Ders metnindeki yaklaşık dönem aralıkları (tek kaynak). */
export const MEDIEVAL_PERIODS236 = {
  genel: "MS 2–15. yüzyıl",
  patristik: "2–8. yüzyıl",
  skolastik: "8–15. yüzyıl",
  ceviri: "8–12. yüzyıl",
} as const;

export interface MedievalRow236 {
  id: string;
  short: string;
  label: string;
  tradition: MedievalTradition236;
  problem: string;
  problemShort: string;
  methodShort: string;
  thinkers: readonly string[];
  thinkerLines: readonly string[];
  core: string;
  caution: string;
  limitShort: string;
}

/** Düşünür adları, ekoller ve ayrımlar dersin kendi anlatımıyla; fazladan ad veya tarih eklenmez. */
export const medievalRows236: readonly MedievalRow236[] = [
  {
    id: "augustinus",
    short: "Aydınlanma",
    label: "İnançtan anlamaya ve eksiklik",
    tradition: "Patristik",
    problem: "İnanç–akıl ve kötülük",
    problemShort: "İnanç ve kötülük",
    methodShort: "İçe yöneliş, yoksunluk",
    thinkers: ["Augustinus"],
    thinkerLines: ["Augustinus"],
    core: "İnanç anlamaya yönelişin başlangıcıdır; kesinlik içe yöneliş ve tanrısal aydınlanmayla, kötülük iyinin eksikliğiyle açıklanır.",
    caution: "Kötülük bağımsız töz değildir; aydınlanma fiziksel ışık modeli gibi okunmaz.",
    limitShort: "Bağımsız töz değil",
  },
  {
    id: "anselmus",
    short: "Ontolojik",
    label: "Kavramdan varlığa argüman",
    tradition: "Skolastik",
    problem: "Varlık dayanağı",
    problemShort: "Tanrı’nın varlığı",
    methodShort: "En yetkin kavramdan",
    thinkers: ["Anselmus"],
    thinkerLines: ["Anselmus"],
    core: "Gözlenen olay dizisinden değil, kendisinden daha yetkini düşünülemeyen varlık kavramından hareket eder.",
    caution: "Kozmolojik argümanla karıştırılmaz; kavramdan dış varlığa geçiş tartışmaya açıktır.",
    limitShort: "Kozmolojik değil",
  },
  {
    id: "thomas",
    short: "Akıl ve sınır",
    label: "Akıl–vahiy uyumu ve tekilde form",
    tradition: "Skolastik",
    problem: "İnanç–akıl ve tümeller",
    problemShort: "Akıl sınırı, tümel",
    methodShort: "Hareket, tekilde doğa",
    thinkers: ["Aquinolu Thomas"],
    thinkerLines: ["Aquinolu Thomas"],
    core: "Bazı Tanrı bilgilerine akılla (hareket, neden, mümkün varlık), bazı inanç sırlarına vahiyle ulaşılır; tümel tekilde ortak doğadır.",
    caution: "Zamansal başlangıç ile varlığın ontolojik dayanağı farklı sorunlardır.",
    limitShort: "Takvim sorusu değil",
  },
  {
    id: "ockham",
    short: "Adcılık",
    label: "Tümellerde ortak ad vurgusu",
    tradition: "Skolastik",
    problem: "Tümeller",
    problemShort: "Tümeller",
    methodShort: "Ortak ad ve dil",
    thinkers: ["Ockhamlı William"],
    thinkerLines: ["Ockhamlı William"],
    core: "Tekillerden ayrı evrensel varlıkları reddeder; ortak ad ve dil kullanımını öne çıkarır.",
    caution: "Tekilde ortak doğa (ılımlı gerçekçilik), zihinsel kavram (kavramcılık) ve ortak ad (adcılık) ayrı tutulur.",
    limitShort: "Kavramcılık ayrı",
  },
  {
    id: "kindi-ibnsina",
    short: "Hudûs–varlık",
    label: "Hudûs ile mümkün–zorunlu ayrımı",
    tradition: "İslam",
    problem: "Varlık dayanağı",
    problemShort: "Varlık dayanağı",
    methodShort: "Sonradan oluş, öz",
    thinkers: ["El Kindî", "İbn Sînâ"],
    thinkerLines: ["El Kindî", "İbn Sînâ"],
    core: "El Kindî evrenin sonradan oluşundan (hudûs) var ediciye ulaşır; İbn Sînâ özde mümkün varlıkla zorunlu varlığı ayırır.",
    caution: "Fiilen var olmak zorunlu olmak değildir; İbn Sînâ ile İbn Tufeyl’in aynı adlı metinleri karıştırılmaz.",
    limitShort: "İlk gün sorusu değil",
  },
  {
    id: "gazzali-ibnrusd",
    short: "Sezgi ve uyum",
    label: "Aklın sınırı ile akıl–vahiy uyumu",
    tradition: "İslam",
    problem: "İnanç–akıl",
    problemShort: "İnanç ve akıl",
    methodShort: "Kalp–sezgi, yorum",
    thinkers: ["Gazzâlî", "İbn Rüşd"],
    thinkerLines: ["Gazzâlî", "İbn Rüşd"],
    core: "Gazzâlî bazı metafizik savları eleştirip kalp ve sezgiye yer açar; İbn Rüşd akıl yürütme ile vahyin doğru yorumunu uzlaştırır.",
    caution: "Gazzâlî bütün mantık ve bilimi reddetmez; İbn Rüşd basit bir çifte doğruluk savunmaz.",
    limitShort: "Çifte doğruluk değil",
  },
  {
    id: "irade-ekolleri",
    short: "Özgür irade",
    label: "İrade ve sorumluluk ekolleri",
    tradition: "İslam",
    problem: "Özgür irade",
    problemShort: "Özgür irade",
    methodShort: "Seçim, kesb, zorunlu",
    thinkers: ["Mu‘tezile", "Cebriyye", "Eş‘arî", "Mâtürîdî"],
    thinkerLines: ["Mu‘tezile, Cebriyye", "Eş‘arî, Mâtürîdî"],
    core: "Mu‘tezile özgür iradeyi, Cebriyye zorunluluğu, Eş‘arî seçim ve kesb ile ilahi yaratılış ayrımını, Mâtürîdî akıl ve iradeyi vurgular.",
    caution: "Aynı sorumluluk sözcüğünü kullanan görüşler özdeş değildir; Eş‘arî değişimden dayanak örneğinde de anılır.",
    limitShort: "Tek çizgi değil",
  },
  {
    id: "farabi-ibnhaldun",
    short: "Şehir–asabiyet",
    label: "Erdemli şehir ve asabiyet",
    tradition: "İslam",
    problem: "Toplum ve devlet",
    problemShort: "Toplum ve devlet",
    methodShort: "Ortak amaç, dayanışma",
    thinkers: ["Fârâbî", "İbn Haldun"],
    thinkerLines: ["Fârâbî", "İbn Haldun"],
    core: "Fârâbî yetkinlik ve mutluluk için erdemli şehri, İbn Haldun dayanışma, asabiyet ve devletin tarihsel dönüşümünü inceler.",
    caution: "Devleti canlıya benzetmek bütün devletlerin değişmez biyolojik takvimle çökeceğini kanıtlamaz.",
    limitShort: "Biyolojik takvim değil",
  },
];

const christianRows236 = medievalRows236.filter((r) => r.tradition !== "İslam");
const islamicRows236 = medievalRows236.filter((r) => r.tradition === "İslam");
{
  guard(medievalRows236.length === 8, "Orta Çağ tablosu sekiz satır olmalı");
  guard(christianRows236.length === 4 && islamicRows236.length === 4, "Hristiyan ve İslam geleneği dörder satır olmalı");
  guard(medievalRows236.every((r) => r.thinkerLines.length >= 1 && r.thinkerLines.length <= 2), "çizimde en çok iki düşünür satırı olmalı");
  guard(new Set(medievalRows236.flatMap((r) => r.thinkers)).size === medievalRows236.flatMap((r) => r.thinkers).length, "her Orta Çağ düşünürü tek satırda anılmalı");
}

const medievalTable = {
  layout: "table" as const,
  headers: ["Gelenek", "Problem", "Derste anılan", "Başlangıç ve yöntem", "Okurken dikkat"],
  rows: medievalRows236.map((r) => [r.tradition, r.problem, r.thinkers.join(", "), r.core, r.caution]),
};

export const medievalSection236: GuideSection = {
  title: "Sekiz başlık, iki gelenek: Orta Çağ problemlerini yöntemle ayır",
  paragraphs: [
    `Ders kaynaklarında ${MEDIEVAL_PERIODS236.genel} aralığıyla çerçevelenen dönem tek bir kalıba sığmaz. Tablo Hristiyan ve İslam düşüncesinden dörder başlığı yan yana koyar. Hristiyan geleneğinde erken savunma (apoloji) ve kavramsal kuruluşla anılan Patristik dönem yaklaşık ${MEDIEVAL_PERIODS236.patristik}, okul geleneği içinde inanç ile aklın sistemli incelendiği Skolastik dönem yaklaşık ${MEDIEVAL_PERIODS236.skolastik} sınırıyla ayrılır.`,
    `Aynı problem iki gelenekte farklı başlangıç noktalarıyla ele alınır. Varlık dayanağı sorusunda Anselmus en yetkin varlık kavramından hareket ederken El Kindî evrenin sonradan oluşuna (hudûs), İbn Sînâ özde mümkünlük ile zorunlu varlık ayrımına, Aquinolu Thomas hareket ve neden gibi başlangıçlara yönelir. Özellikle ${MEDIEVAL_PERIODS236.ceviri} çeviri çalışmaları Yunanca, Süryanice, Arapça ve Latince arasında kavramların yeniden yorumlanmasını beslemiştir.`,
    `Dönemi aklın hiç kullanılmadığı çağ diye özetlemek yanlıştır. Augustinus, Aquinolu Thomas, Gazzâlî ve İbn Rüşd inanç–akıl ilişkisini farklı sınır ve yöntemlerle kurar. Özgür irade tartışmasında Mu‘tezile, Cebriyye, Eş‘arî ve Mâtürîdî seçimin rolünü ayrı tanımlar; toplum ve devlette Fârâbî ortak amaçlı erdemli şehri, İbn Haldun asabiyet ve tarihsel koşulları inceler.`,
  ],
  table: medievalTable,
  figureTitle: "Sekiz başlık, iki gelenek: Orta Çağ problemlerini yöntemle ayır",
};

/** Örnek 1 kural motoru: varlık dayanağı argümanını başlangıç noktasından sınıflandırır. */
export type GroundStart236 = "kavram" | "sonradan-olus" | "ozde-mumkunluk" | "degisim-bagimliligi";
export interface GroundRule236 {
  start: GroundStart236;
  approach: string;
  thinker: string;
  distinction: string;
}
export const groundRules236: readonly GroundRule236[] = [
  {
    start: "kavram",
    approach: "Ontolojik argüman",
    thinker: "Anselmus",
    distinction: "Gözlenen olay dizisinden değil, en yetkin varlık kavramından başlar.",
  },
  {
    start: "sonradan-olus",
    approach: "Hudûs yaklaşımı",
    thinker: "El Kindî",
    distinction: "Evrenin sonradan oluşu üzerinden bir var ediciye ulaşır; başlangıç, sonradan olan ve neden geçişi kurulur.",
  },
  {
    start: "ozde-mumkunluk",
    approach: "Mümkün–zorunlu varlık ayrımı",
    thinker: "İbn Sînâ",
    distinction: "Şu anda var olanın kendi özü bakımından mümkün ve dayanağa bağlı oluşundan zorunlu varlığa geçer.",
  },
  {
    start: "degisim-bagimliligi",
    approach: "Değişimden dayanak örneği",
    thinker: "Eş‘arî",
    distinction: "Doğumdan olgunluğa gözlenen değişimin kendi başına yetersizliği üzerinden yaratıcı sonucuna bağlanır.",
  },
];
export const classifyGroundArg236 = (start: GroundStart236) => groundRules236.find((r) => r.start === start);

export const groundProbe236 = ([
  {
    key: "A",
    text: "Evrendeki gözlemlerle başlamadan, kendisinden daha yetkini düşünülemeyen varlık kavramının yalnız zihinde kalıp kalamayacağı inceleniyor.",
    start: "kavram",
  },
  {
    key: "B",
    text: "Evrenin sonradan meydana geldiği öncülünden yola çıkılarak sonradan olan her şeyin bir var ediciye muhtaç olduğu savunuluyor.",
    start: "sonradan-olus",
  },
  {
    key: "C",
    text: "Geçmişteki ilk günden bağımsız olarak, şu anda bulunan bir varlığın özü gereği var olmaması da düşünülebildiği için kendi başına zorunlu bir dayanağa bağlı olduğu belirtiliyor.",
    start: "ozde-mumkunluk",
  },
  {
    key: "D",
    text: "İnsanın doğumdan olgunluğa uzanan değişiminin kendi kendisine yetmediği gözleminden, değişimin dayanağına ilişkin ek bir kabulle yaratıcı sonucuna geçiliyor.",
    start: "degisim-bagimliligi",
  },
] as const).map((p) => ({ ...p, rule: classifyGroundArg236(p.start)! }));
{
  for (const p of groundProbe236) guard(p.rule !== undefined, `varlık argümanı ${p.key} eşleşmeli`);
  guard(new Set(groundProbe236.map((p) => p.rule.thinker)).size === 4, "dört varlık argümanı dört ayrı düşünürü göstermeli");
}

/** Örnek 2 kural motoru: özgür irade yaklaşımlarını seçimin rolüyle sınıflandırır. */
export type WillMode236 = "guclu-ozgur" | "zorunluluk" | "kesb-ayri" | "akil-irade-sinirli";
export interface WillRule236 {
  mode: WillMode236;
  school: string;
  allowsChoice: boolean;
  summary: string;
}
export const willRules236: readonly WillRule236[] = [
  {
    mode: "guclu-ozgur",
    school: "Mu‘tezile",
    allowsChoice: true,
    summary: "İnsana verilen özgür iradeyi ve eyleminden sorumlu oluşunu güçlü biçimde öne çıkarır.",
  },
  {
    mode: "zorunluluk",
    school: "Cebriyye",
    allowsChoice: false,
    summary: "İnsanın özgür iradesini kabul etmeyen zorunluluk çizgisidir.",
  },
  {
    mode: "kesb-ayri",
    school: "Eş‘arî",
    allowsChoice: true,
    summary: "İnsanın seçimi ve fiili kazanması (kesb) ile fiilin ilahi yaratılışını ayrı ele alır; irade mutlak bağımsız sayılmaz.",
  },
  {
    mode: "akil-irade-sinirli",
    school: "Mâtürîdî",
    allowsChoice: true,
    summary: "İnsanın seçiminde aklın ve iradenin rolünü vurgular; iradeyi tanrısal iradeden bağımsız sınırsız yaratma gücü saymaz.",
  },
];
export const classifyWill236 = (mode: WillMode236) => willRules236.find((r) => r.mode === mode);

export const willProbe236 = ([
  {
    key: "1",
    text: "İnsan kendi eylemini özgürce seçer ve seçtiği bu eylemin sorumluluğunu doğrudan üstlenir.",
    mode: "guclu-ozgur",
  },
  {
    key: "2",
    text: "İnsanın kendi başına özgür iradesi yoktur; eylemler zorunluluk içinde gerçekleşir.",
    mode: "zorunluluk",
  },
  {
    key: "3",
    text: "Fiilin ilahi yaratılışı ayrıdır; insanın payı yönelme, seçme ve fiili kazanma (kesb) düzeyindedir.",
    mode: "kesb-ayri",
  },
  {
    key: "4",
    text: "Seçimde insanın aklı ve iradesi etkilidir; ancak bu irade tanrısal iradeden bağımsız sınırsız bir yaratma gücü değildir.",
    mode: "akil-irade-sinirli",
  },
] as const).map((p) => ({ ...p, rule: classifyWill236(p.mode)! }));
{
  guard(willProbe236.filter((p) => !p.rule.allowsChoice).map((p) => p.rule.school).join() === "Cebriyye", "yalnız Cebriyye özgür seçimi reddetmeli");
  guard(new Set(willProbe236.map((p) => p.rule.school)).size === 4, "dört irade ifadesi dört ayrı ekole gitmeli");
}

export const medievalExamples236: WorkedExample[] = [
  {
    title: "Dört varlık argümanını başlangıç noktasından ayır",
    prompt: `Aşağıdaki dört özgün akıl yürütmeyi başlangıç noktasına göre dersteki düşünür ve yaklaşımla (Anselmus, El Kindî, İbn Sînâ, Eş‘arî) eşleştir. ${groundProbe236.map((p) => `${p.key}) ${p.text}`).join(" ")}`,
    strategy: "Sonucun Tanrı veya yaratıcı olmasına değil, argümanın nereden başladığına bak: kavram mı, evrenin sonradan oluşu mu, şu anki özde mümkünlük mü, gözlenen değişim mi?",
    steps: groundProbe236.map((p) => ({
      label: p.key,
      expression: `${p.rule.thinker} · ${p.rule.approach}`,
      explanation: p.rule.distinction,
    })),
    answer: groundProbe236.map((p) => `${p.key}: ${p.rule.thinker} (${p.rule.approach})`).join("; ") + ".",
    check: "A gözlenen olay dizisiyle değil kavramla başladığı için kozmolojik değil ontolojiktir. C ile B aynı değildir: B sonradan oluşa, C şu anki ontolojik dayanağa odaklanır.",
    pitfall: "Varlık dayanağı kuran bütün argümanları aynı ad altında toplamak ya da Eş‘arî adını yalnız irade tartışmasına hapsetmek.",
  },
  {
    title: "Dört irade yaklaşımını seçimin rolüyle karşılaştır",
    prompt: `İnsanın eylemi ve sorumluluğu hakkında verilen dört özgün özeti dersteki kelam ekolleriyle (Mu‘tezile, Cebriyye, Eş‘arî, Mâtürîdî) eşleştir. Hangisi özgür iradeyi kabul etmez? ${willProbe236.map((p) => `${p.key}) ${p.text}`).join(" ")}`,
    strategy: "Önce insanın seçimine yer açıp açmadığına, sonra seçimin ve fiilin yaratılışının nasıl ayrıldığına bak.",
    steps: willProbe236.map((p) => ({
      label: `${p.key}. özet`,
      expression: `${p.rule.school} · özgür seçim: ${yesNo(p.rule.allowsChoice)}`,
      explanation: p.rule.summary,
    })),
    answer: `${willProbe236.map((p) => `${p.key}: ${p.rule.school}`).join("; ")}. Özgür iradeyi kabul etmeyen yalnız ${willProbe236.filter((p) => !p.rule.allowsChoice).map((p) => p.rule.school).join(", ")} çizgisidir.`,
    check: "1, 3 ve 4’ün üçü de insanın seçimine yer verir; fakat kesb ayrımı 3’ü (Eş‘arî), akıl ve sınırlı irade vurgusu 4’ü (Mâtürîdî), güçlü özgür irade vurgusu 1’i (Mu‘tezile) ayırır.",
    pitfall: "Sorumluluk veya irade sözcüğü geçen bütün ekolleri aynı görüş saymak.",
  },
];

export const medievalSupplement236 = {
  title: medievalSection236.title,
  figureTitle: medievalSection236.title,
  paragraphs: medievalSection236.paragraphs,
  summary: `Orta Çağ (${MEDIEVAL_PERIODS236.genel}) tek kalıp değildir. Hristiyan geleneğinde Patristik (${MEDIEVAL_PERIODS236.patristik}: Augustinus) ve Skolastik (${MEDIEVAL_PERIODS236.skolastik}: Anselmus, Aquinolu Thomas, Ockhamlı William); İslam düşüncesinde El Kindî, İbn Sînâ, Gazzâlî, İbn Rüşd, kelam ekolleri (Mu‘tezile, Cebriyye, Eş‘arî, Mâtürîdî), Fârâbî ve İbn Haldun problemleri farklı yöntemlerle kurar.`,
  appendSection: true as const,
  table: medievalTable,
  examples: medievalExamples236,
};

/* ======================================================================
 * 3. Rönesans felsefesi: sekiz dönüşüm ekseni, hümanizm ve çıkarım sınırı
 * ==================================================================== */

export const renaissanceAreas236 = ["Metin erişimi", "Yöntem", "İnsan ve kültür", "Toplumsal koşul"] as const;
export type RenaissanceArea236 = (typeof renaissanceAreas236)[number];
/** Ders metnindeki dönem vurguları (tek kaynak). */
export const RENAISSANCE_PERIODS236 = {
  ronesans: "14–16. yüzyıl",
  ceviriUyarisi: "12. yüzyıl",
  sonrakiBaslik: "15–17. yüzyıl",
} as const;

export interface RenaissanceRow236 {
  id: string;
  short: string;
  label: string;
  area: RenaissanceArea236;
  names: readonly string[];
  namesShort: string;
  evidenceShort: string;
  supportsShort: string;
  overclaimShort: string;
  supports: string;
  overclaim: string;
}

/** Bütün adlar ve ayrımlar yalnız ronesans-felsefesi ders metninden gelir. */
export const renaissanceRows236: readonly RenaissanceRow236[] = [
  {
    id: "ceviri",
    short: "Çeviri",
    label: "Çeviri ve kültür aktarımı",
    area: "Metin erişimi",
    names: ["Toledo", "Sicilya", "Salerno"],
    namesShort: "Toledo, Sicilya, Salerno",
    evidenceShort: "Diller arası çeviri",
    supportsShort: "Metne erişim artar",
    overclaimShort: "Her görüş doğru",
    supports: "Farklı dillerdeki birikime erişim ve yeni kavramsal tartışma alanı açar.",
    overclaim: `Çevrilen her görüşün doğru sayılması ya da hareketin yalnız ${RENAISSANCE_PERIODS236.ceviriUyarisi} içinde tek kişiye indirgenmesi.`,
  },
  {
    id: "yeni-yorum",
    short: "Yeni yorum",
    label: "Antik mirasın yeni yorumu",
    area: "Metin erişimi",
    names: ["Platon", "Aristoteles"],
    namesShort: "Platon, Aristoteles",
    evidenceShort: "Klasiklere yeni soru",
    supportsShort: "Eleştirel malzeme",
    overclaimShort: "Aynen tekrar",
    supports: "Klasik kaynakları yeni sorularla okuma, karşılaştırma ve dönüştürme imkânı verir.",
    overclaim: "Eski görüşleri değiştirmeden tekrarlama veya eski bağlamın bütünüyle aynı kalması.",
  },
  {
    id: "filoloji",
    short: "Filoloji",
    label: "Filoloji: dil, nüsha, bağlam",
    area: "Yöntem",
    names: [],
    namesShort: "Bölümde ad verilmez",
    evidenceShort: "Dil ve nüsha kıyaslama",
    supportsShort: "Gerçek metin kapsamı",
    overclaimShort: "Otomatik doğruluk",
    supports: "Sözcüğün tarihsel anlamını ve nüsha farklarını saptayarak metnin gerçekten ne dediğini netleştirir.",
    overclaim: "Eski veya düzeltilmiş nüshadaki savın kendiliğinden doğru kanıtlanması.",
  },
  {
    id: "humanizm",
    short: "Hümanizm",
    label: "Hümanizm ve etkin eğitim",
    area: "İnsan ve kültür",
    names: ["Petrarca"],
    namesShort: "Petrarca",
    evidenceShort: "Eğitim + klasik kültür",
    supportsShort: "Etkin özne ve yargı",
    overclaimShort: "İnancın zorunlu reddi",
    supports: "İnsanın gelişebilirliğini, ifade–değerlendirme yetisini ve klasik kültür eğitimini öne çıkarır.",
    overclaim: "Dinî inancın her biçiminin mantıken reddi ya da insanı anan her teknik ölçümün hümanizm sayılması.",
  },
  {
    id: "otorite",
    short: "Otorite",
    label: "Otoriteyi eleştirel okuma",
    area: "Yöntem",
    names: [],
    namesShort: "Bölümde ad verilmez",
    evidenceShort: "İddia ve kanıt ayrımı",
    supportsShort: "Gerekçeli inceleme",
    overclaimShort: "Ün = doğru veya yanlış",
    supports: "Kaynağın iddiasını, kanıtını ve yeni soruyla ilişkisini yazarın ününden ayırır.",
    overclaim: "Eski veya ünlü bir yazarın bütün görüşlerinin otomatik kabulü ya da otomatik reddi.",
  },
  {
    id: "matbaa",
    short: "Matbaa",
    label: "Matbaa ve fikir dolaşımı",
    area: "Toplumsal koşul",
    names: [],
    namesShort: "Bölümde ad verilmez",
    evidenceShort: "Çok nüsha basım",
    supportsShort: "Geniş tartışma ortamı",
    overclaimShort: "Tek yeterli neden",
    supports: "Metinlerin daha çok okura ulaşmasını ve farklı yorumların karşılaştırılmasını kolaylaştırır.",
    overclaim: "Çok basılan metnin kesin doğru sayılması ya da matbaanın tek zorunlu ve yeterli neden görülmesi.",
  },
  {
    id: "sanat-himaye",
    short: "Sanat–himaye",
    label: "Kent ekonomisi, himaye, sanat",
    area: "Toplumsal koşul",
    names: ["Dante", "Leonardo da Vinci", "Michelangelo", "Brunelleschi", "Cervantes", "Shakespeare"],
    namesShort: "6 sanatçı ve yazar",
    evidenceShort: "Kent, himaye ve sanat",
    supportsShort: "Üretim koşulu ve alan",
    overclaimShort: "Yalnız kazanç belirler",
    supports: "Kent yaşamı, himaye ve sanat–edebiyat eserleri yeni mekân, duygu ve anlatım imkânı açar.",
    overclaim: "Her eserin bütün ayrıntılarının yalnız ekonomik kazançla açıklanması veya dönemin mutlak kopuş sayılması.",
  },
  {
    id: "doga-yonelis",
    short: "Doğa yönelişi",
    label: "Doğaya yöneliş ve süreklilik",
    area: "İnsan ve kültür",
    names: [],
    namesShort: "Bölümde ad verilmez",
    evidenceShort: "Beden, doğa, süreklilik",
    supportsShort: "Yeni sorulara zemin",
    overclaimShort: "Yöntem bir anda bitti",
    supports: `Dünyevi yaşam ve doğa incelemesi sonraki ${RENAISSANCE_PERIODS236.sonrakiBaslik} yöntem tartışmalarına kültürel zemin hazırlar.`,
    overclaim: "Modern bilimsel yöntemin bir anda tamamlanması ya da Orta Çağ’da hiç akıl yürütülmemesi.",
  },
];

const namedRen236 = renaissanceRows236.filter((r) => r.names.length > 0);
const unnamedRen236 = renaissanceRows236.filter((r) => r.names.length === 0);
{
  guard(renaissanceRows236.length === 8, "Rönesans tablosu sekiz satır olmalı");
  guard(renaissanceAreas236.every((a) => renaissanceRows236.filter((r) => r.area === a).length === 2), "her Rönesans alanında iki satır olmalı");
  guard(namedRen236.length === 4 && unnamedRen236.length === 4, "dört satır ad, dört satır ilke/yöntem vermeli");
}

const renaissanceTable = {
  layout: "table" as const,
  headers: ["Alan", "Dönüşüm ekseni", "Derste anılan", "Desteklediği imkân", "Desteklemediği sıçrama"],
  rows: renaissanceRows236.map((r) => [
    r.area,
    r.label,
    r.names.length ? r.names.join(", ") : "Bölümde ad verilmez",
    r.supports,
    r.overclaim,
  ]),
};

export const renaissanceSection236: GuideSection = {
  title: "Sekiz dönüşüm ekseni: Rönesans kanıtı ile sıçramayı ayır",
  paragraphs: [
    `Avrupa’da özellikle ${RENAISSANCE_PERIODS236.ronesans} aralığında güçlenen yeniden doğuş, tek bir günde gerçekleşen mutlak bir kopuş değildir. Tablo bu dersin odaklandığı ${renaissanceRows236.length} dönüşüm eksenini dört alanda toplar: ${joinTr(renaissanceAreas236.map((a) => a.toLocaleLowerCase("tr-TR")))}. Her satır, eldeki tarihsel veya metinsel kanıtın gerçekten hangi imkânı desteklediğini ve hangi aşırı sıçramayı desteklemediğini yan yana gösterir.`,
    `Erişim ve yöntem eksenlerinde aşamaları ayırmak belirleyicidir. Toledo, Sicilya ve Salerno gibi merkezlerdeki çeviriler metne erişimi artırır; filoloji dil ve nüsha farkıyla metnin gerçekten ne söylediğini saptar; eleştirel okuma ise savın gerekçesini yazarın ününden ayırır. Bunların hiçbiri bir görüşe tek başına otomatik doğruluk ya da otomatik yanlışlık vermez.`,
    `Hümanizm satırında tek sözcükle karar verilmez: insanı konu alan bir anatomi ölçümü tek başına hümanizm sayılmaz; insanın eğitimi ve değerlendirme yetisi ile klasik kültürün yeniden yorumlanması birlikte aranır. Petrarca örneğinin gösterdiği gibi bu yönelim dinî bağlılığı mantıken dışlamaz. Matbaa, kent ekonomisi, himaye, sanat–edebiyat ve doğaya yöneliş de çoklu etkenli bir süreçte birbirini destekler.`,
  ],
  table: renaissanceTable,
  figureTitle: "Sekiz dönüşüm ekseni: Rönesans kanıtı ile sıçramayı ayır",
};

/** Örnek 1 kural motoru: iki dayanaklı hümanizm ölçütü (insan eğitimi + klasik kültür; dinî bağlılık engel değildir). */
export const humanismMarks236 = {
  insanKonusu: "insan bedenini veya yaşamını konu alıyor",
  insanEgitimi: "insanın gelişebilirliğini, ifade ve yargı yetisini eğitiyor",
  klasikKultur: "klasik kaynakları veya kültürel mirası yeni sorularla yorumluyor",
  diniBaglilik: "dinî inancını koruyor",
  ezberAktarim: "eski metni soru sormadan harfi harfine ezberletiyor",
  teknikOlcum: "yalnız teknik veya anatomik ölçüm yapıyor",
} as const;
export type HumanismMark236 = keyof typeof humanismMarks236;

export const isHumanism236 = (ms: readonly HumanismMark236[]) =>
  ms.includes("insanEgitimi") && ms.includes("klasikKultur") && !ms.includes("ezberAktarim");

export const humanismProbe236 = ([
  {
    key: "P1",
    text: "Bir hekim insan bileğinin kemik uzunluklarını ölçüp çizimlerle kaydediyor; metinde eğitim veya klasik metin yorumu yer almıyor.",
    marks: ["insanKonusu", "teknikOlcum"] as readonly HumanismMark236[],
  },
  {
    key: "P2",
    text: "Bir bilgin antik diyalogları yeni sorularla okutup öğrencilerin kendi yargı ve ifade becerisini geliştirmeyi amaçlıyor; dinî inancını da koruduğunu belirtiyor.",
    marks: ["insanKonusu", "insanEgitimi", "klasikKultur", "diniBaglilik"] as readonly HumanismMark236[],
  },
  {
    key: "P3",
    text: "Bir okulda klasik bir şiir hiçbir anlam ve bağlam sorusu sorulmadan harfi harfine ezberletiliyor; farklı yorumlara izin verilmiyor.",
    marks: ["klasikKultur", "ezberAktarim"] as readonly HumanismMark236[],
  },
  {
    key: "P4",
    text: "Bir çalışma programı dil, tarih, edebiyat ve klasik metinleri karşılaştırarak insanın ahlaki ve düşünsel yetilerini geliştirmeyi hedefliyor.",
    marks: ["insanKonusu", "insanEgitimi", "klasikKultur"] as readonly HumanismMark236[],
  },
]).map((p) => ({ ...p, fits: isHumanism236(p.marks) }));
{
  guard(humanismProbe236.filter((p) => p.fits).map((p) => p.key).join(",") === "P2,P4", "hümanizm ölçütü yalnız P2 ve P4’ü seçmeli");
  guard(isHumanism236(["insanEgitimi", "klasikKultur", "diniBaglilik"]), "dinî bağlılık hümanizmi dışlamamalı");
  guard(!isHumanism236(["insanKonusu", "teknikOlcum"]), "teknik insan ölçümü tek başına hümanizm olmamalı");
}

/** Örnek 2 kural motoru: Rönesans verisinden çıkan desteklenen sonuç ile sıçramayı ayırır. */
export type RenInferenceStatus236 = "desteklenir" | "aşırı sıçrama";
export interface RenClaimCase236 {
  key: string;
  rowId: (typeof renaissanceRows236)[number]["id"];
  given: string;
  claim: string;
  hasMechanismLink: boolean;
  leapsToAbsolute: boolean;
}
export const evalRenClaim236 = (c: Pick<RenClaimCase236, "hasMechanismLink" | "leapsToAbsolute">): RenInferenceStatus236 =>
  c.hasMechanismLink && !c.leapsToAbsolute ? "desteklenir" : "aşırı sıçrama";

export const renaissanceClaimProbe236 = ([
  {
    key: "Ç1",
    rowId: "matbaa",
    given: "Bir risale matbaada kısa sürede binlerce nüsha basılıp farklı kentlere ulaştı.",
    claim: "Bu metin çok basıldığı için savunduğu görüşler kesinlikle doğrudur.",
    hasMechanismLink: true,
    leapsToAbsolute: true,
  },
  {
    key: "Ç2",
    rowId: "ceviri",
    given: "Toledo ve Sicilya’daki çevirilerle Arapça ve Yunanca metinler Latince okurlara açıldı.",
    claim: "Çeviriler farklı bilgi alanlarına erişimi ve yeni kavramsal tartışma imkânını artırdı.",
    hasMechanismLink: true,
    leapsToAbsolute: false,
  },
  {
    key: "Ç3",
    rowId: "filoloji",
    given: "Aynı eserin iki eski nüshasında bir yargıyı sınırlayan koşul sözcüğü farklı yazılmış.",
    claim: "Yazarın gerçek kapsamını belirlemek için dil, bağlam ve nüsha incelemesi gerekir.",
    hasMechanismLink: true,
    leapsToAbsolute: false,
  },
  {
    key: "Ç4",
    rowId: "otorite",
    given: "Bir felsefi görüş Antik Çağ’da yaşamış çok ünlü bir yazara aittir.",
    claim: "Eski bir otoriteye dayandığı için bu görüş incelenmeden doğrudan yanlış sayılmalıdır.",
    hasMechanismLink: false,
    leapsToAbsolute: true,
  },
] as readonly RenClaimCase236[]).map((c) => ({
  ...c,
  status: evalRenClaim236(c),
  row: renaissanceRows236.find((r) => r.id === c.rowId)!,
}));
{
  guard(renaissanceClaimProbe236.filter((c) => c.status === "desteklenir").map((c) => c.key).join(",") === "Ç2,Ç3", "desteklenen çıkarımlar Ç2 ve Ç3 olmalı");
  guard(renaissanceClaimProbe236.filter((c) => c.status === "aşırı sıçrama").map((c) => c.key).join(",") === "Ç1,Ç4", "aşırı sıçramalar Ç1 ve Ç4 olmalı");
}

export const renaissanceExamples236: WorkedExample[] = [
  {
    title: "Dört metinde hümanizm ölçütünü iki dayanakla sına",
    prompt: `Rönesans bağlamında hümanizmi belirlemek için iki dayanak birlikte aranır: insanın eğitimi–değerlendirme yetisi ve klasik kültürün yeniden yorumlanması; ezberci tekrar bu ölçütü karşılamaz, dinî bağlılık ise onu dışlamaz. Aşağıdaki dört özgün parçadan hangileri hümanizm ölçütüne uyar? ${humanismProbe236.map((p) => `${p.key}) ${p.text}`).join(" ")}`,
    strategy: "Yalnız insan veya klasik sözcüğünün geçmesine bakma. İki dayanağın birlikte bulunup bulunmadığını ve etkin okuma koşulunun korunup korunmadığını ayrı denetle.",
    steps: humanismProbe236.map((p) => ({
      label: p.key,
      expression: `${p.fits ? "Uyar (Hümanizm)" : "Uymaz"} · işaretler: ${p.marks.map((m) => humanismMarks236[m]).join("; ")}`,
      explanation: p.fits
        ? "İki dayanak birlikte vardır; P2’de dinî bağlılık bulunması hümanizmle mantıken çelişmez."
        : "İki dayanak birlikte karşılanmaz: P1 yalnız teknik ölçüm yapar, P3 etkin yorum yerine sorgusuz ezber uygular.",
    })),
    answer: `Yalnız ${humanismProbe236.filter((p) => p.fits).map((p) => p.key).join(" ve ")} hümanizm ölçütüne uyar; ${humanismProbe236.filter((p) => !p.fits).map((p) => p.key).join(" ve ")} uymaz.`,
    check: "P2 Petrarca çizgisiyle uyumludur: dinî inancı korumak insan eğitimi ve klasik yorumla çelişmez. P1’de insan bedeni geçer ama yapılan iş teknik ölçümdür.",
    pitfall: "İnsan sözcüğü geçen her metni hümanizm saymak ya da dinî bağlılık görünce hümanizmi otomatik elemek.",
  },
  {
    title: "Dört Rönesans çıkarımında desteklenen sonuç ile sıçramayı ayır",
    prompt: `Aşağıdaki dört özgün veri–çıkarım çiftinden hangileri eldeki verinin desteklediği sonuçtur, hangileri aşırı sıçramadır? ${renaissanceClaimProbe236.map((c) => `${c.key}) Veri: ${c.given} Çıkarım: ${c.claim}`).join(" ")}`,
    strategy: "Her çiftte verinin gerçekte hangi imkânı açtığını yaz. Erişim, dolaşım veya nüsha farkından otomatik doğruluk ya da otomatik yanlışlık çıkarılıyorsa sıçrama vardır.",
    steps: renaissanceClaimProbe236.map((c) => ({
      label: c.key,
      expression: `${c.row.short} → ${c.status}`,
      explanation: c.status === "desteklenir" ? `Desteklenen imkân: ${c.row.supports}` : `Aşırı sıçrama: ${c.row.overclaim}`,
    })),
    answer: `Desteklenir: ${renaissanceClaimProbe236.filter((c) => c.status === "desteklenir").map((c) => c.key).join(" ve ")}. Aşırı sıçrama: ${renaissanceClaimProbe236.filter((c) => c.status === "aşırı sıçrama").map((c) => c.key).join(" ve ")}.`,
    check: "Ç1 basım sayısını doğruluk garantisine çevirir; Ç4 yalnız eski olmayı ret gerekçesi yapar. Ç2 ve Ç3 verinin açtığı imkân sınırında kalır.",
    pitfall: "Eski otoriteye kör itaati eleştirirken eski olan her görüşü gerekçesiz reddetmek.",
  },
];

export const renaissanceSupplement236 = {
  title: renaissanceSection236.title,
  figureTitle: renaissanceSection236.title,
  paragraphs: renaissanceSection236.paragraphs,
  summary: `Rönesans (${RENAISSANCE_PERIODS236.ronesans}) çoklu etkenli bir yeniden yorumlama sürecidir: çeviri erişimi (Toledo, Sicilya, Salerno), filoloji metin kapsamını, matbaa dolaşımı, kent ve himaye üretim koşulunu artırır; hiçbiri otomatik doğruluk veya tek neden değildir. Hümanizmde insan eğitimi ve klasik yorum birlikte aranır; dinî inancı zorunlu dışlamaz (Petrarca).`,
  appendSection: true as const,
  table: renaissanceTable,
  examples: renaissanceExamples236,
};

/* ======================================================================
 * 4. Aydınlanma felsefesi: özerklik, kamusal denetim kapıları ve sınırlar
 * ==================================================================== */

export const enlightenmentAreas236 = ["Özerklik", "Kamusal", "Dolaşım", "Bilgi–çağ"] as const;
export type EnlightenmentArea236 = (typeof enlightenmentAreas236)[number];
/** Ders metnindeki dönem vurguları (tek kaynak). */
export const ENLIGHTENMENT_PERIODS236 = {
  genisOrtam: "18–19. yüzyıl",
  aydinlanma: "18. yüzyıl",
  edebiRealizm: "19. yüzyıl",
} as const;

export interface EnlightenmentRow236 {
  id: string;
  short: string;
  label: string;
  area: EnlightenmentArea236;
  names: readonly string[];
  namesShort: string;
  measureShort: string;
  trapShort: string;
  checkA: string;
  checkB: string;
  criterion: string;
  boundary: string;
}

/** Bütün adlar, eserler ve ayrımlar yalnız aydinlanma-felsefesi ders metninden gelir. */
export const enlightenmentRows236: readonly EnlightenmentRow236[] = [
  {
    id: "ergin-olmayis",
    short: "Ergin olmayış",
    label: "Özerklik ve ergin olmayış",
    area: "Özerklik",
    names: ["Kant"],
    namesShort: "Kant",
    measureShort: "Kendi gerekçeli yargısı",
    trapShort: "Destek = bağımlılık",
    checkA: "Destek alabilir",
    checkB: "Yargı kendisinin",
    criterion: "Başkasının kılavuzluğuna teslim olmadan kendi anlama yetisiyle gerekçe kurmak.",
    boundary: "Öğretmen veya kitap desteği özerkliği bozmaz; yaş veya öğrenme güçlüğü ahlaki kusur sayılmaz.",
  },
  {
    id: "keyfilik",
    short: "Özerk–keyfî",
    label: "Özerklik ve keyfîlik ayrımı",
    area: "Özerklik",
    names: [],
    namesShort: "Bölümde ad verilmez",
    measureShort: "Tartışılabilir neden",
    trapShort: "İstediğim için yaptım",
    checkA: "Ortak gerekçe var",
    checkB: "Kuralsızlık değil",
    criterion: "Eylem ve yargı ilkesini başkalarının da değerlendirebileceği akılsal gerekçeye bağlamak.",
    boundary: "Yalnız istediğini yapmak özerklik değildir; kuralı eleştirmek bütün düzeni reddetmek değildir.",
  },
  {
    id: "uzman-otorite",
    short: "Uzman–otorite",
    label: "Uzmanlık, delil ve otorite",
    area: "Özerklik",
    names: [],
    namesShort: "Bölümde ad verilmez",
    measureShort: "Neye dayanıyor sorusu",
    trapShort: "Refleks karşıtlık",
    checkA: "Delil incelenir",
    checkB: "Kişi ünü yetmez",
    criterion: "Kim söyledi yerine hangi delile dayandığını incelemek; kabulü de reddi de gerekçelendirmek.",
    boundary: "Uzmandan yararlanmak kör itaat değildir; bir kurumun otorite olması her savını yanlış kılmaz.",
  },
  {
    id: "kamusal-akil",
    short: "Kamusal akıl",
    label: "Kamusal akıl ve haklılık",
    area: "Kamusal",
    names: [],
    namesShort: "Bölümde ad verilmez",
    measureShort: "Neden, kaynak, itiraz",
    trapShort: "Açık kaynak = yanılmaz",
    checkA: "Denetim yolu açık",
    checkB: "Yanılmazlık: hayır",
    criterion: "Kararın gerekçesinin, kaynağının ve itiraz yolunun herkesçe erişilebilir ve tartışılabilir olması.",
    boundary: "Mevcut usule uymak (yasallık) haklılığı otomatik tamamlamaz; denetlenebilirlik yanılmazlık değildir.",
  },
  {
    id: "hak-hosgoru",
    short: "Hak–hoşgörü",
    label: "Haklar, eşitlik ve hoşgörü",
    area: "Kamusal",
    names: [],
    namesShort: "Bölümde ad verilmez",
    measureShort: "Hak ve ifade güvencesi",
    trapShort: "Hak = savı onaylamak",
    checkA: "İfade hakkı korunur",
    checkB: "Sav eleştirilebilir",
    criterion: "Hakların güçlü olanın tercihine bırakılmaması; farklı inanç ve görüşlerin ortak yaşamda yer alması.",
    boundary: "Bir kişinin haklarını savunmak, savunduğu iddiayı doğru saymak ya da herkesi aynı düşünür yapmak değildir.",
  },
  {
    id: "yayin-yazin",
    short: "Yayın–yazın",
    label: "Eğitim, yayın ve edebiyat",
    area: "Dolaşım",
    names: ["Voltaire", "Swift", "Rousseau"],
    namesShort: "Voltaire, Swift, Rousseau",
    measureShort: "Erişim ve karşılaştırma",
    trapShort: "Dolaşım = doğruluk",
    checkA: "Görüşler dolaşır",
    checkB: "Doğruluk ayrı sınanır",
    criterion: "Eğitim, ansiklopedi, yayın ve kurgu–yergi eserleri (Candide, Gulliver’in Gezileri, Emile) fikirleri tartışmaya açar.",
    boundary: "Yazınsal tür savın içeriğini tek başına belirlemez; dolaşımın artması doğruluğu kendiliğinden kanıtlamaz.",
  },
  {
    id: "etkin-zihin",
    short: "Etkin zihin",
    label: "Bilgi çeşitliliği ve etkin zihin",
    area: "Bilgi–çağ",
    names: ["Kant"],
    namesShort: "Kant",
    measureShort: "Veri + ortak biçimler",
    trapShort: "Keyfî evren üretimi",
    checkA: "Deneyim malzeme verir",
    checkB: "Zihin ortak düzenler",
    criterion: "Akılcı, deneyci ve eleştirici görüşler ayrıdır; Kant’ta deneyim malzeme verir, ortak zihinsel biçimler düzenler.",
    boundary: "Akıl Çağı herkesin yalnız akılcı olduğu demek değildir; etkin zihin kişisel keyfî kural üretmez.",
  },
  {
    id: "coklu-neden",
    short: "Çoklu neden",
    label: "Çoklu neden, dönem, yanılabilirlik",
    area: "Bilgi–çağ",
    names: ["Fransız Devrimi", "Sanayi Devrimi", "Tolstoy", "Dostoyevski"],
    namesShort: "18–19. yy ve devrimler",
    measureShort: "Çok etken ve düzeltme",
    trapShort: "Tek eser = tek neden",
    checkA: "Karşılıklı etki var",
    checkB: "Hata düzeltilir",
    criterion: "Fikirler ile Fransız Devrimi ve Sanayi Devrimi gibi süreçler karşılıklı etkileşir; akla güven hata düzeltmeyle sürer.",
    boundary: `Tek kitap zorunlu tek neden değildir; Tolstoy ve Dostoyevski’nin ${ENLIGHTENMENT_PERIODS236.edebiRealizm} eserleri ${ENLIGHTENMENT_PERIODS236.aydinlanma} eseri sayılmaz.`,
  },
];

{
  guard(enlightenmentRows236.length === 8, "Aydınlanma tablosu sekiz satır olmalı");
  guard(enlightenmentAreas236.every((a) => enlightenmentRows236.some((r) => r.area === a)), "her Aydınlanma alanı en az bir satır taşımalı");
}

const enlightenmentTable = {
  layout: "table" as const,
  headers: ["Alan", "Başlık", "Derste anılan", "Ayırt edici ölçüt", "Karıştırılmayacak sınır"],
  rows: enlightenmentRows236.map((r) => [
    r.area,
    r.label,
    r.names.length ? r.names.join(", ") : "Bölümde ad verilmez",
    r.criterion,
    r.boundary,
  ]),
};

export const enlightenmentSection236: GuideSection = {
  title: "Sekiz ayrım, iki denetim: Aydınlanma özerkliğini kuralla sına",
  paragraphs: [
    `Aydınlanma başlığı tek bir bilgi öğretisinin değil, düşünsel özerklik ile kamusal gerekçelendirme sorularının çevresinde kurulur. Tablo dersteki ${enlightenmentRows236.length} temel ayrımı dört alanda toplar: ${joinTr(enlightenmentAreas236.map((a) => a.toLocaleLowerCase("tr-TR")))}. Her satırda kavramın ölçütü ile en sık yapılan genelleme hatası yan yana verilir.`,
    `Özerklik ekseninde üç tutumu ayırmak gerekir: başkasının buyruğuna gerekçesiz teslim olmak ergin olmayış, hiçbir gerekçe göstermeden yalnız istediğini yapmak keyfîlik, bir kuruma kanıtına bakmadan karşı çıkmak ise refleks itirazdır. Özerk yargıda kişi uzman veya kitaptan destek alabilir; belirleyici olan, kararın gerekçesini kendisinin tartmasıdır.`,
    `Kamusal yaşamda bir kararın nedeni, kaynağı ve itiraz yolu açıldıkça denetlenebilirlik artar; ancak üç kapının da açık olması kararın yanılmazlığını kanıtlamaz. Benzer biçimde ifade hakkını korumak savı onaylamak, dolaşımın artması doğruluğu ispatlamak, Kant’taki ortak zihinsel biçimler kişisel keyfî evren üretmek demek değildir. Tarihsel dönüşümde de ${ENLIGHTENMENT_PERIODS236.genisOrtam} ortamı çoklu etkenlerle ve dönem sınırlarına dikkat edilerek okunur.`,
  ],
  table: enlightenmentTable,
  figureTitle: "Sekiz ayrım, iki denetim: Aydınlanma özerkliğini kuralla sına",
};

/** Örnek 1 kural motoru: karar tutumunda özerklik, bağımlılık, keyfîlik ve refleks karşıtlık. */
export interface AutonomyProfile236 {
  hasOwnReason: boolean;
  usesSupport: boolean;
  obeysBlindly: boolean;
  arbitraryPreference: boolean;
  reflexReject: boolean;
}
export const assessAutonomy236 = (p: AutonomyProfile236) => {
  if (p.obeysBlindly) return { autonomous: false, verdict: "Ergin olmayış (gerekçesiz otorite)" };
  if (p.arbitraryPreference) return { autonomous: false, verdict: "Keyfî tercih (gerekçesiz öznellik)" };
  if (p.reflexReject) return { autonomous: false, verdict: "Gerekçesiz refleks karşıtlık" };
  if (p.hasOwnReason) return { autonomous: true, verdict: p.usesSupport ? "Özerk yargı (destekli)" : "Özerk yargı" };
  return { autonomous: false, verdict: "Gerekçesi eksik yargı" };
};

export const autonomyProbe236 = ([
  {
    key: "D1",
    text: "Bir öğrenci iki uzmanın verilerini ve gerekçelerini okuyup karşılaştırdıktan sonra kendi sonucunu nedenleriyle yazıyor.",
    profile: { hasOwnReason: true, usesSupport: true, obeysBlindly: false, arbitraryPreference: false, reflexReject: false },
  },
  {
    key: "D2",
    text: "Bir kişi “Bu kararı saygın bir kurul verdi, hangi kanıta dayandığına bakmama gerek yok.” diyerek kuralı sorgusuz kabul ediyor.",
    profile: { hasOwnReason: false, usesSupport: false, obeysBlindly: true, arbitraryPreference: false, reflexReject: false },
  },
  {
    key: "D3",
    text: "Bir kişi “Hiçbir gerekçe sunmam gerekmez, canım öyle istediği için bütün kuralları tanımıyorum.” diyor.",
    profile: { hasOwnReason: false, usesSupport: false, obeysBlindly: false, arbitraryPreference: true, reflexReject: false },
  },
  {
    key: "D4",
    text: "Bir kişi “Bu kurum otorite olduğu için yayımladığı her açıklama kanıtına bakılmadan yanlıştır.” diyor.",
    profile: { hasOwnReason: false, usesSupport: false, obeysBlindly: false, arbitraryPreference: false, reflexReject: true },
  },
] as const).map((d) => ({ ...d, result: assessAutonomy236(d.profile) }));
{
  guard(autonomyProbe236.filter((d) => d.result.autonomous).map((d) => d.key).join() === "D1", "yalnız D1 özerk yargı olmalı");
  guard(assessAutonomy236({ hasOwnReason: true, usesSupport: false, obeysBlindly: false, arbitraryPreference: false, reflexReject: false }).autonomous, "desteksiz gerekçeli yargı da özerk olmalı");
}

/** Örnek 2 kural motoru: kamusal kararın üç denetim kapısı (neden, kaynak, itiraz) ve yanılmazlık sınırı. */
export interface PublicityProfile236 {
  publicReason: boolean;
  openSource: boolean;
  appealPath: boolean;
}
export const assessPublicity236 = (p: PublicityProfile236) => {
  const gates = [
    ["açık gerekçe", p.publicReason],
    ["erişilebilir kaynak", p.openSource],
    ["itiraz yolu", p.appealPath],
  ] as const;
  const open = gates.filter(([, ok]) => ok).map(([name]) => name);
  const missing = gates.filter(([, ok]) => !ok).map(([name]) => name);
  const level =
    open.length === 0
      ? "Yalnız buyruk (denetime kapalı)"
      : open.length === 3
        ? "Tam kamusal denetim (yanılmazlık değil)"
        : `Kısmi denetim (${open.length}/3 kapı açık)`;
  return { openCount: open.length, open, missing, level, infallible: false as const };
};

export const publicityProbe236 = ([
  {
    key: "K1",
    text: "Yönetim “Kural budur, uyulacaktır.” duyurusu yapıyor; neden, kaynak ve itiraz yolu kapalı.",
    profile: { publicReason: false, openSource: false, appealPath: false },
  },
  {
    key: "K2",
    text: "Kararın gerekçesi ilan ediliyor; fakat dayandığı veriler gizli tutuluyor ve itiraz yolu bulunmuyor.",
    profile: { publicReason: true, openSource: false, appealPath: false },
  },
  {
    key: "K3",
    text: "Kararın gerekçesi ve kullanılan kaynaklar herkesçe okunabiliyor; ancak karara itiraz mekanizması yok.",
    profile: { publicReason: true, openSource: true, appealPath: false },
  },
  {
    key: "K4",
    text: "Kararın gerekçesi, kullandığı kaynaklar ve itiraz yolu herkesin erişimine açık.",
    profile: { publicReason: true, openSource: true, appealPath: true },
  },
] as const).map((k) => ({ ...k, audit: assessPublicity236(k.profile) }));
{
  guard(publicityProbe236.map((k) => k.audit.openCount).join(",") === "0,1,2,3", "dört düzenleme 0’dan 3’e artmalı");
  guard(publicityProbe236.every((k) => !k.audit.infallible), "hiçbir düzenleme yanılmazlık kanıtlamamalı");
}

export const enlightenmentExamples236: WorkedExample[] = [
  {
    title: "Dört karar tutumunda özerklik, bağımlılık ve keyfîliği ayır",
    prompt: `Aydınlanma bağlamında aşağıdaki dört özgün tutumdan hangisi özerk yargıyı örnekler, ötekiler hangi nedenle özerklikten ayrılır? ${autonomyProbe236.map((d) => `${d.key}) ${d.text}`).join(" ")}`,
    strategy: "Önce kişinin kararını incelenebilir bir gerekçeye bağlayıp bağlamadığına bak. Uzman desteği almak bağımlılık değildir; kanıtına bakmadan onaylamak da refleksle reddetmek de gerekçesizdir.",
    steps: autonomyProbe236.map((d) => ({
      label: d.key,
      expression: `${d.result.verdict} · özerk mi: ${yesNo(d.result.autonomous)}`,
      explanation: d.result.autonomous
        ? "Uzman bilgisinden yararlanıyor ama değerlendirmeyi ve sonucu kendi gerekçeleriyle kuruyor."
        : d.profile.obeysBlindly
          ? "Kanıt yerine kurulun adını dayanak yaparak yargı sorumluluğunu devrediyor."
          : d.profile.arbitraryPreference
            ? "Tartışılabilir bir gerekçe yerine yalnız kişisel isteğini öne sürüyor."
            : "Otorite olmayı otomatik yanlışlık kanıtı sayarak delil incelemesini atlıyor.",
    })),
    answer: `Yalnız ${autonomyProbe236.filter((d) => d.result.autonomous).map((d) => d.key).join(", ")} özerk yargıyı örnekler (${autonomyProbe236.map((d) => `${d.key}: ${d.result.verdict}`).join("; ")}).`,
    check: "D1’de uzman kullanımı özerkliği ortadan kaldırmaz; D4’te otoriteye karşı çıkılması tek başına eleştirel gerekçelendirme yerine geçmez.",
    pitfall: "Otoriteye her durumda karşı çıkmayı özerklik sanmak ya da destek almayı bağımlılıkla eşitlemek.",
  },
  {
    title: "Dört düzenlemede kamusal denetim kapılarını ve yanılmazlık sınırını ölç",
    prompt: `Aşağıdaki dört kurgu yönetim düzenlemesini üç denetim kapısına (açık gerekçe, erişilebilir kaynak, itiraz yolu) göre sınıflandır. Hangi düzenleme tam denetim sağlar, K2’de hangi kapılar eksiktir ve K4 kararın kesin yanılmaz olduğunu kanıtlar mı? ${publicityProbe236.map((k) => `${k.key}) ${k.text}`).join(" ")}`,
    strategy: "Her düzenleme için açık ve eksik kapıları ayrı say. Ardından denetlenebilirlik düzeyi ile kararın yanılmazlığı arasındaki ayrımı uygula.",
    steps: publicityProbe236.map((k) => ({
      label: k.key,
      expression: `${k.audit.openCount}/3 kapı → ${k.audit.level}`,
      explanation: k.audit.missing.length
        ? `Eksik: ${k.audit.missing.join(", ")}. Sav bütünüyle denetlenemez.`
        : "Üç kapı da açık olduğu için sav incelemeye ve düzeltmeye açıktır; ancak yanılmazlık (kesin doğruluk) garanti edilmez.",
    })),
    answer: `Tam kamusal denetim yalnız K4’te (3/3 kapı) sağlanır; K2’de erişilebilir kaynak ve itiraz yolu eksiktir. K4 kararın kesin yanılmaz olduğunu kanıtlamaz; yalnızca denetlenebilir olduğunu gösterir.`,
    check: "K1’den K4’e açılan her kapı yeni bir inceleme imkânı ekler, ama bütün düzenlemelerde yanılmazlık sonucu hayırdır; yeni itirazla hata düzeltilebilir.",
    pitfall: "Gerekçe ve kaynak yayımlandığında kararın artık eleştirilemez ve kesin doğru hâle geldiğini varsaymak.",
  },
];

export const enlightenmentSupplement236 = {
  title: enlightenmentSection236.title,
  figureTitle: enlightenmentSection236.title,
  paragraphs: enlightenmentSection236.paragraphs,
  summary: `Aydınlanma’da özerklik = destek alabilse de gerekçeyi kendisi tartmak (ne ergin olmayış ne keyfîlik ne refleks karşıtlık). Kamusal akılda gerekçe, kaynak ve itiraz yolu denetlenebilirliği artırır, yanılmazlık kanıtlamaz. Hak tanımak savı onaylamak, dolaşım doğruluk, Kant’ta etkin zihin keyfîlik değildir.`,
  appendSection: true as const,
  table: enlightenmentTable,
  examples: enlightenmentExamples236,
};

/** Dört dersin hiçbirinin theorySupplements.ts içinde önceki eki yoktur. */
export const depth236Supplements = {
  "ilk-cag-felsefesi": [ancientSupplement236],
  "orta-cag-felsefesi": [medievalSupplement236],
  "ronesans-felsefesi": [renaissanceSupplement236],
  "aydinlanma-felsefesi": [enlightenmentSupplement236],
};
