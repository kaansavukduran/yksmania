import type { GuideSection, WorkedExample } from "./guides/types";

/*
 * TYT Felsefe 2 derinleştirmesi (0.233): ahlak felsefesi, din felsefesi,
 * siyaset felsefesi, sanat felsefesi ve felsefi okuma ve yazma. Kabul
 * edilmiş rehber içeriği değişmez; tablo bölümü, iki özgün çözümlü örnek ve
 * bölüm çizimi görüntüleme katmanında eklenir. Terimler, yaklaşım adları ve
 * düşünür eşleştirmeleri yalnız ilgili dersin kendi anlatımından alınır;
 * ders bir yaklaşıma düşünür adı vermiyorsa tabloda da ad verilmez.
 * Sınıflamalar ve denetim kararları kodda kuralla üretilir; paragraflar,
 * tablo hücreleri, çizim okumaları ve Kopya Kâğıdı özetleri aynı dışa
 * aktarılmış verilerden gelir. Modül yüklenirken korumalar genel yargıları
 * denetler.
 */

const guard = (ok: boolean, message: string) => {
  if (!ok) throw new Error(`depth233: ${message}`);
};
const yesNo = (b: boolean) => (b ? "Evet" : "Hayır");
const joinTr = (xs: readonly string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ve ${xs.at(-1)}`);
const lowerTr = (s: string) => s.toLocaleLowerCase("tr-TR");
const capTr = (s: string) => `${s[0].toLocaleUpperCase("tr-TR")}${s.slice(1)}`;

/* ======================================================================
 * 1. Ahlak felsefesi: ölçüt ekseni, yaklaşım ve özgürlük ayrımları
 * ==================================================================== */

export const ethicsAxes233 = ["karakter", "sonuc", "niyet", "sezgi"] as const;
export type EthicsAxis233 = (typeof ethicsAxes233)[number];
export const ethicsAxisLabel233: Record<EthicsAxis233, string> = {
  karakter: "Karakter ve bilgi",
  sonuc: "Sonuç ve yaşantı",
  niyet: "Niyet ve ilke",
  sezgi: "Sezgi ve kavrayış",
};
export const ethicsAxisShort233: Record<EthicsAxis233, string> = {
  karakter: "Karakter-bilgi",
  sonuc: "Sonuç-yaşantı",
  niyet: "Niyet-ilke",
  sezgi: "Sezgi-kavrayış",
};

export type EthicsCriterion233 =
  | "iyi-bilgisi"
  | "olculu-orta"
  | "haz-dinginlik"
  | "kendi-cikari"
  | "etkilenen-yarari"
  | "odev-ilkesi"
  | "acik-sezgi";

export interface EthicsRow233 {
  approach: string;
  short: string;
  names: readonly string[];
  axis: EthicsAxis233;
  criterionKey: EthicsCriterion233;
  criterionShort: string;
  scopeShort: string;
  criterion: string;
  caution: string;
}

/** Yaklaşımlar, ölçütler ve düşünür adları yalnız ahlak-felsefesi dersinin anlatımından alınır. */
export const ethicsRows233: readonly EthicsRow233[] = [
  {
    approach: "Bilgi ve erdem",
    short: "Bilgi-erdem",
    names: ["Sokrates"],
    axis: "karakter",
    criterionKey: "iyi-bilgisi",
    criterionShort: "İyiyi kavrama",
    scopeShort: "Yaşam sorgusu",
    criterion: "İyi olanı gerçekten kavramak ve savunulan değerleri sorgulamak.",
    caution: "Çok bilgi ezberlemekle erdemli yaşamı aynı sayma.",
  },
  {
    approach: "Erdem ve ölçülü seçim",
    short: "Erdem-ölçü",
    names: ["Aristoteles"],
    axis: "karakter",
    criterionKey: "olculu-orta",
    criterionShort: "Ölçülü orta",
    scopeShort: "Karakter alışkısı",
    criterion: "Alışkanlıkla gelişen karakter ve iki uç arasında akla uygun ölçü.",
    caution: "Orta, aritmetik ortalama değildir; her eylemin erdemli yarısı yoktur.",
  },
  {
    approach: "Haz yaklaşımı (hedonizm)",
    short: "Hedonizm",
    names: ["Aristippos", "Epikuros"],
    axis: "sonuc",
    criterionKey: "haz-dinginlik",
    criterionShort: "Haz ve dinginlik",
    scopeShort: "Kişisel yaşantı",
    criterion: "İyi yaşamı hazla kurma; Epikuros’ta ölçülülük ve ruh dinginliği.",
    caution: "Epikuros’un dinginlik vurgusunu sınırsız tüketimle eşitleme.",
  },
  {
    approach: "Etik egoizm",
    short: "Egoizm",
    names: [],
    axis: "sonuc",
    criterionKey: "kendi-cikari",
    criterionShort: "Öz çıkar ölçütü",
    scopeShort: "Kendi çıkarı",
    criterion: "Kişinin kendi çıkarını ahlaki değerlendirmede öne çıkaran normatif görüş.",
    caution: "İnsanların fiilen bencil olduğunu söyleyen psikolojik betimlemeden ayır.",
  },
  {
    approach: "Faydacı yaklaşım",
    short: "Faydacılık",
    names: ["Bentham", "Mill"],
    axis: "sonuc",
    criterionKey: "etkilenen-yarari",
    criterionShort: "Geniş yarar",
    scopeShort: "Etkilenenler",
    criterion: "Yalnız yapanın değil etkilenen kişilerin yarar ve zarar sonuçları.",
    caution: "Hangi kişilerin ve sonuçların hesaba katıldığını açık tut.",
  },
  {
    approach: "Ödev ahlakı",
    short: "Ödev ahlakı",
    names: ["Kant"],
    axis: "niyet",
    criterionKey: "odev-ilkesi",
    criterionShort: "Ödevden eylem",
    scopeShort: "Evrensel kural",
    criterion: "Ödevden dolayı eyleme, evrensellik ve insanı yalnız araç görmeme.",
    caution: "Ödevden yapılmayan her eylemi otomatik kötü sayma; dış uygunluğu ayır.",
  },
  {
    approach: "Etik sezgi",
    short: "Etik sezgi",
    names: ["Bergson"],
    axis: "sezgi",
    criterionKey: "acik-sezgi",
    criterionShort: "Aracısız kavrayış",
    scopeShort: "Açık ahlak",
    criterion: "Kapalı alışkanlığa karşı yaratıcı ve aracısız ahlaki kavrayış.",
    caution: "Anlık her hoşlanma duygusunu yanılmaz ahlak kuralı sayma.",
  },
];

/** İki aşamalı sınıflama: önce birincil odak, sonra ayırt edici ölçüt eşlenir. */
export const classifyEthics233 = (q: { axis: EthicsAxis233; criterionKey: EthicsCriterion233 }) =>
  ethicsRows233.find((r) => r.axis === q.axis && r.criterionKey === q.criterionKey);

const characterEthics = ethicsRows233.filter((r) => r.axis === "karakter");
const outcomeEthics = ethicsRows233.filter((r) => r.axis === "sonuc");
const unnamedEthics = ethicsRows233.filter((r) => r.names.length === 0);
{
  guard(ethicsRows233.length >= 5 && ethicsRows233.length <= 8, "ahlak tablosu 5–8 satır olmalı");
  guard(new Set(ethicsRows233.map((r) => `${r.axis}:${r.criterionKey}`)).size === ethicsRows233.length, "ahlak ölçüt anahtarları benzersiz olmalı");
  guard(new Set(ethicsRows233.map((r) => r.short)).size === ethicsRows233.length, "ahlak kısa adları benzersiz olmalı");
  guard(characterEthics.length === 2 && outcomeEthics.length === 3, "karakter ve sonuç eksenleri birden fazla yaklaşımı ayırmalı");
  guard(unnamedEthics.length === 1 && unnamedEthics[0].approach === "Etik egoizm", "dersin ad vermediği tek satır etik egoizm olmalı");
  const allNames = ethicsRows233.flatMap((r) => r.names);
  guard(new Set(allNames).size === allNames.length, "ahlak tablosunda bir düşünür tek satırda anılmalı");
}

const ethicsTable = {
  layout: "table" as const,
  headers: ["Yaklaşım", "Derste anılan", "Birincil odak", "Ayırt edici ölçüt", "Okurken dikkat"],
  rows: ethicsRows233.map((r) => [
    r.approach,
    r.names.length ? r.names.join(", ") : "Derste ad verilmez",
    ethicsAxisLabel233[r.axis],
    r.criterion,
    r.caution,
  ]),
};

export const ethicsSection233: GuideSection = {
  title: "Yedi ahlak yaklaşımı: odak ve ayırt edici ölçütü eşle",
  paragraphs: [
    `Tablo dersteki ${ethicsRows233.length} ahlak yaklaşımını iki adımlı bir kuralla ayırır: önce eylemin hangi öğesinin öne çıktığı (${joinTr(ethicsAxes233.map((a) => lowerTr(ethicsAxisLabel233[a])))}), ardından aynı odakta yer alan görüşleri ayıran ölçüt belirlenir. Etik egoizm satırında ders belirli bir düşünür adı vermediği için tabloda da ad yazılmaz.`,
    `Tek başına odak adını söylemek yaklaşımı belirlemeye yetmez. ${ethicsAxisLabel233.karakter} odağında ${joinTr(characterEthics.map((r) => `${r.names[0]} (${lowerTr(r.approach)})`))} ayrılır. ${ethicsAxisLabel233.sonuc} odağında ise ${outcomeEthics.length} ayrı görüş bulunur: ${joinTr(outcomeEthics.map((r) => lowerTr(r.approach)))}. Faydacı yaklaşım etkilenen kişilerin geniş yararını tartarken etik egoizm kişinin kendi çıkarını ölçüt yapar; hedonizm ise haz ve ruh dinginliği sorusunu açar.`,
    `Aynı görünür eylem bu ölçütlerin her biriyle farklı gerekçelerle savunulabilir. Bir pasajı sınıflandırırken eylemin adına değil, iyi olma gerekçesinde neyin belirleyici tutulduğuna bak. Ödev ahlakında dış uygunlukla ödevden dolayı eyleme, erdem ahlakında ise aritmetik ortalamayla koşula uygun ölçü dikkatle ayrılır.`,
  ],
  table: ethicsTable,
  figureTitle: "Yedi ahlak yaklaşımı: odak ve ayırt edici ölçütü eşle",
};

/** Örnek 1: mahalle okuma odasına kitap bağışı için dört farklı gerekçe. */
export const ethicsProbe233 = ([
  {
    key: "A",
    text: "Bağış yapmayı, herkesin uyabileceği bir yükümlülük ve ödev bildiği için seçti.",
    axis: "niyet",
    criterionKey: "odev-ilkesi",
  },
  {
    key: "B",
    text: "Kitapların mahalledeki bütün öğrencilerin toplam yararını artırıp eşitsizliği azaltması nedeniyle bu eylem iyidir.",
    axis: "sonuc",
    criterionKey: "etkilenen-yarari",
  },
  {
    key: "C",
    text: "Ne cimriliğe ne savurganlığa düşen cömert bir karakter alışkanlığını sürdürdüğü için eylem erdemlidir.",
    axis: "karakter",
    criterionKey: "olculu-orta",
  },
  {
    key: "D",
    text: "Bağış kendisine çevre itibarı ve kişisel avantaj sağladığı için onun açısından doğru eylemdir.",
    axis: "sonuc",
    criterionKey: "kendi-cikari",
  },
] as const).map((p) => ({ ...p, row: classifyEthics233({ axis: p.axis, criterionKey: p.criterionKey })! }));
{
  guard(ethicsProbe233.every((p) => p.row !== undefined), "ahlak örneği 1 tüm maddeler eşleşmeli");
  guard(new Set(ethicsProbe233.map((p) => p.row.approach)).size === ethicsProbe233.length, "dört gerekçe dört farklı yaklaşıma gitmeli");
}

/** Örnek 2: özgürlük yaklaşımları için dört koşul profili ve kurallı sınıflama. */
export interface FreedomProfile233 {
  causallyDetermined: boolean;
  allowsFreeWill: boolean;
  selfRational: boolean;
  outcomeInevitable: boolean;
}
export const classifyFreedom233 = (p: FreedomProfile233): string => {
  if (p.outcomeInevitable) return "Kadercilik";
  if (p.selfRational) return "Otodeterminizm";
  if (!p.causallyDetermined) return "Belirlenimsizlik";
  return p.allowsFreeWill ? "Bağdaşırcı yorum" : "Katı belirlenimci yorum";
};
export const freedomProbe233 = ([
  {
    key: "F1",
    text: "Önceki bütün fiziksel ve toplumsal koşullar seçimi eksiksiz belirler; bu yüzden insanın özgür iradesi yoktur.",
    profile: { causallyDetermined: true, allowsFreeWill: false, selfRational: false, outcomeInevitable: false },
  },
  {
    key: "F2",
    text: "Seçimlerin önceki nedenleri vardır; yine de dış baskı olmadan kendi akıl yürütmesiyle karar veren kişi belirli bir anlamda özgür sayılabilir.",
    profile: { causallyDetermined: true, allowsFreeWill: true, selfRational: false, outcomeInevitable: false },
  },
  {
    key: "F3",
    text: "Bazı kararlar önceki koşullarca tam belirlenmez ve rastlantı payı taşır; ancak rastgelelik tek başına denetimli özgürlüğü kanıtlamaz.",
    profile: { causallyDetermined: false, allowsFreeWill: true, selfRational: false, outcomeInevitable: false },
  },
  {
    key: "F4",
    text: "Kişi hangi yolu seçerse seçsin varacağı sonuç eylemden bağımsız olarak önceden kaçınılmaz biçimde yazılmıştır.",
    profile: { causallyDetermined: false, allowsFreeWill: false, selfRational: false, outcomeInevitable: true },
  },
] as const).map((p) => ({ ...p, verdict: classifyFreedom233(p.profile) }));
{
  guard(new Set(freedomProbe233.map((p) => p.verdict)).size === freedomProbe233.length, "dört özgürlük savı dört ayrı yaklaşıma gitmeli");
}

export const ethicsExamples233: WorkedExample[] = [
  {
    title: "Aynı kitap bağışı, dört farklı gerekçe",
    prompt: `Bir öğrenci mahalle okuma odasına başvuru kitapları bağışlıyor. Aşağıdaki dört değerlendirmenin her biri tablodaki hangi ahlak yaklaşımının ölçütünü kullanıyor? ${ethicsProbe233.map((p) => `${p.key}) ${p.text}`).join(" ")}`,
    strategy: "Önce gerekçenin odağını belirle: niyet mi, karakter mi, sonuç mu? Sonuç odağında kimin yararının sayıldığını ayrıca denetle.",
    steps: ethicsProbe233.map((p) => ({
      label: p.key,
      expression: `${ethicsAxisLabel233[p.axis]} → ${p.row.approach}`,
      explanation: `${p.row.criterion} Derste anılan: ${p.row.names.length ? p.row.names.join(", ") : "ad verilmez"}.`,
    })),
    answer: `${ethicsProbe233.map((p) => `${p.key}: ${p.row.approach}`).join("; ")}.`,
    check: "B ve D ikisi de sonuç ve yaşantı odağındadır; B etkilenen öğrencilerin geniş yararını, D ise yalnız bağışı yapanın kendi çıkarını ölçüt aldığı için ayrılır.",
    pitfall: "Sonuçtan söz eden her cümleyi faydacı saymak; yalnız kişisel çıkar gözetiliyorsa bu etik egoizmdir.",
  },
  {
    title: "Özgürlük tartışmasında dört savı koşullarıyla ayır",
    prompt: `Bir meslek seçimi tartışmasında dört farklı sav ileri sürülüyor. Her savı dersteki özgürlük yaklaşımlarıyla eşleştir. ${freedomProbe233.map((p) => `${p.key}) ${p.text}`).join(" ")}`,
    strategy: "Üç soruyu sırayla sor: sonuç eylemden bağımsız kaçınılmaz mı? Önceki koşullar tam belirlenim kuruyor mu? Tam belirlenim varsa özgür irade bununla bağdaşıyor mu?",
    steps: freedomProbe233.map((p) => ({
      label: p.key,
      expression: `${p.verdict}`,
      explanation: p.profile.outcomeInevitable
        ? "Sonucun eylemden bağımsız kaçınılmazlığını savunduğu için kaderciliktir."
        : !p.profile.causallyDetermined
          ? "Tam nedensel belirlenimi reddedip rastlantı olasılığına yer açtığı için belirlenimsizliktir."
          : p.profile.allowsFreeWill
            ? "Nedensel belirlenim ile belirli bir özgürlük anlayışını birlikte savunduğu için bağdaşırcı yorumdur."
            : "Önceki koşulların tam belirlenimini kabul edip özgür iradeyi reddettiği için katı belirlenimci yorumdur.",
    })),
    answer: `${freedomProbe233.map((p) => `${p.key}: ${p.verdict}`).join("; ")}.`,
    check: "F1 ve F2 ikisi de nedensel belirlenimi kabul eder; ayrıldıkları nokta özgür iradeyle bağdaşma sorusudur. F4 ise nedensel zincirden çok sonucun kaçınılmazlığını vurgular.",
    pitfall: "Her belirlenimci görüşü tek cümleyle sorumluluğu reddeden katı belirlenimcilikle ya da kadercilikle aynılaştırmak.",
  },
];

export const ethicsSupplement233 = {
  title: ethicsSection233.title,
  figureTitle: ethicsSection233.title,
  paragraphs: ethicsSection233.paragraphs,
  summary: `Önce odak (${ethicsAxes233.map((a) => lowerTr(ethicsAxisLabel233[a])).join(", ")}), sonra ayırt edici ölçüt. ${ethicsRows233.map((r) => `${r.short}${r.names.length ? ` (${r.names.join(", ")})` : ""}`).join(" · ")}. Sonuç odağında hedonizm, egoizm ve faydacılık kapsama göre ayrılır.`,
  appendSection: true as const,
  table: ethicsTable,
  examples: ethicsExamples233,
};

/* ======================================================================
 * 2. Din felsefesi: eksen, varlık tutumu ve Tanrı–evren ilişkisi
 * ==================================================================== */

export type ReligionAxis233 = "varlik-iliski" | "bilgi-imkani";
export const religionAxisLabel233: Record<ReligionAxis233, string> = {
  "varlik-iliski": "Varlık ve ilişki",
  "bilgi-imkani": "Bilgi imkânı",
};

export interface ReligionProfile233 {
  axis: ReligionAxis233;
  godClaim: "var" | "yok" | "bilinemez";
  transcendent: boolean | null;
  immanent: boolean | null;
  revelationActive: boolean | null;
}

export interface ReligionRow233 {
  approach: string;
  short: string;
  names: readonly string[];
  profile: ReligionProfile233;
  attitude: string;
  relation: string;
  caution: string;
}

/** Yaklaşımlar ve düşünür adları yalnız din-felsefesi dersinin ilgili bölümlerinden alınır. */
export const religionRows233: readonly ReligionRow233[] = [
  {
    approach: "Klasik teizm",
    short: "Teizm",
    names: [],
    profile: { axis: "varlik-iliski", godClaim: "var", transcendent: true, immanent: false, revelationActive: true },
    attitude: "Varlık kabulü",
    relation: "Evrenin yaratıcısı ve aşkın; vahiy ile etkin ilişki kabul edilebilir.",
    caution: "Bütün teist düşünürlerin bu ilişkiyi aynı ayrıntıyla açıkladığını varsayma.",
  },
  {
    approach: "Deizm",
    short: "Deizm",
    names: [],
    profile: { axis: "varlik-iliski", godClaim: "var", transcendent: true, immanent: false, revelationActive: false },
    attitude: "Varlık kabulü",
    relation: "Yaratıcı ve doğa düzeni kabul edilir; vahye dayalı otoriteye ve olağanüstü müdahaleye mesafeli.",
    caution: "Yaratıcı kabulünü tek başına deizme özgü sayma; müdahale ve vahiy bilgisine bak.",
  },
  {
    approach: "Panteizm",
    short: "Panteizm",
    names: ["Spinoza"],
    profile: { axis: "varlik-iliski", godClaim: "var", transcendent: false, immanent: true, revelationActive: null },
    attitude: "Varlık kabulü",
    relation: "Tanrı ile doğa veya bütün varlık alanı özdeş (evrenin dışında ayrı nesne değil).",
    caution: "Spinoza’nın töz anlayışının kendine özgü ayrıntılarını silme.",
  },
  {
    approach: "Panenteizm",
    short: "Panenteizm",
    names: [],
    profile: { axis: "varlik-iliski", godClaim: "var", transcendent: true, immanent: true, revelationActive: null },
    attitude: "Varlık kabulü",
    relation: "Evren Tanrı’da içerilir (içkinlik), fakat Tanrı evrene indirgenmez (aşkınlık).",
    caution: "İçkinlik ve aşkınlığı fiziksel bir kutunun içine eşya koymak gibi okuma.",
  },
  {
    approach: "Ateizm",
    short: "Ateizm",
    names: [],
    profile: { axis: "varlik-iliski", godClaim: "yok", transcendent: null, immanent: null, revelationActive: null },
    attitude: "Varlık reddi",
    relation: "Tanrı’nın var olmadığını savunur; geniş kullanımda tanrı inancına sahip olmama.",
    caution: "Kişinin tek bir soruya kuşkusu bütün inançlarını kendiliğinden göstermez.",
  },
  {
    approach: "Agnostisizm",
    short: "Agnostisizm",
    names: [],
    profile: { axis: "bilgi-imkani", godClaim: "bilinemez", transcendent: null, immanent: null, revelationActive: null },
    attitude: "Bilgi sınırı",
    relation: "Tanrı’nın varlığı veya yokluğunun kesin bilinemeyeceğini tartışır.",
    caution: "İnanç ve bilgi iddiası ayrı eksenlerdir; tek dışlayıcı tablo gibi kurma.",
  },
];

/** Profil özelliklerinden altı yaklaşımdan tam birini kuralla bulur. */
export const classifyReligion233 = (p: ReligionProfile233): ReligionRow233 | undefined =>
  religionRows233.find(
    (r) =>
      r.profile.axis === p.axis &&
      r.profile.godClaim === p.godClaim &&
      r.profile.transcendent === p.transcendent &&
      r.profile.immanent === p.immanent &&
      r.profile.revelationActive === p.revelationActive,
  );

const acceptingReligion = religionRows233.filter((r) => r.profile.godClaim === "var");
const profileKey = (p: ReligionProfile233) => `${p.axis}|${p.godClaim}|${p.transcendent}|${p.immanent}|${p.revelationActive}`;
{
  guard(religionRows233.length >= 5 && religionRows233.length <= 8, "din tablosu 5–8 satır olmalı");
  guard(new Set(religionRows233.map((r) => profileKey(r.profile))).size === religionRows233.length, "her din yaklaşımının profili benzersiz olmalı");
  guard(acceptingReligion.length === 4, "varlık kabulü yapan dört yaklaşım olmalı");
  guard(religionRows233.every((r) => classifyReligion233(r.profile) === r), "her satır kendi profiliyle kendine eşlenmeli");
  guard(religionRows233.filter((r) => r.names.length > 0).map((r) => r.short).join() === "Panteizm", "bu altı yaklaşımda derste yalnız panteizmde ad verilir");
}

const religionTable = {
  layout: "table" as const,
  headers: ["Yaklaşım", "Soru ekseni", "Varlık tutumu", "Evrenle ilişki veya sav", "Derste anılan"],
  rows: religionRows233.map((r) => [
    r.approach,
    religionAxisLabel233[r.profile.axis],
    r.attitude,
    r.relation,
    r.names.length ? r.names.join(", ") : "Bölümde ad verilmez",
  ]),
};

export const religionSection233: GuideSection = {
  title: "Altı yaklaşım, dört soru: ekseni ve Tanrı–evren ilişkisini ayır",
  paragraphs: [
    `Tablo dersteki ${religionRows233.length} yaklaşımı önce soru eksenine, sonra Tanrı–evren ilişkisine göre ayırır. İlk beş satır varlık ve ilişki ekseninde, agnostisizm ise bilgi imkânı ekseninde konumlanır. Bu yüzden ateizm ile agnostisizm aynı sorunun iki ucuymuş gibi okunmaz: biri varlık iddiasına, diğeri kesin bilginin sınırına yönelir.`,
    `Varlık kabulü yapan ${acceptingReligion.length} yaklaşım (${joinTr(acceptingReligion.map((r) => lowerTr(r.approach)))}) yalnız “Tanrı var” sözüyle birbirinden ayrılmaz. Klasik teizm ile deizm yaratıcı ve aşkınlıkta ortaklaşır; vahye dayalı dinî otorite ile etkin müdahaleye yaklaşımlarında ayrılır. Panteizm Tanrı ile doğayı özdeşleştirirken, panenteizm içkinlik ile aşkınlığı birlikte tutarak Tanrı’yı evrene indirgemez.`,
    `Dersin bu altı kavramı tanıtan bölümlerinde yalnız panteizm satırında Spinoza adı anılır; öteki satırlarda düşünür adı verilmez. Argüman türleri (ontolojik, kozmolojik, teleolojik) ise ayrı bir eksendir: bir pasajın hangi argümanla başladığını belirlemek, bu tablodaki yaklaşımı belirlemekle karıştırılmamalıdır.`,
  ],
  table: religionTable,
  figureTitle: "Altı yaklaşım, dört soru: ekseni ve Tanrı–evren ilişkisini ayır",
};

/** Örnek 1: dört özgün metin, varlık kabulü yapan dört yaklaşımı kuralla ayırır. */
export const religionProbe233 = ([
  {
    key: "A",
    text: "Evren akıl yoluyla kavranabilen doğa yasalarıyla yaratılmıştır; ancak yaratıcı, vahye dayalı dinî otorite ya da olağanüstü müdahaleyle sürece karışmaz.",
    profile: { axis: "varlik-iliski", godClaim: "var", transcendent: true, immanent: false, revelationActive: false },
  },
  {
    key: "B",
    text: "Tanrı evrenin dışında duran ayrı bir varlık değildir; Tanrı ile doğa ve bütün varlık alanı birdir, özdeştir.",
    profile: { axis: "varlik-iliski", godClaim: "var", transcendent: false, immanent: true, revelationActive: null },
  },
  {
    key: "C",
    text: "Evren Tanrı’da içerilir ve onunla ilişkidedir; fakat Tanrı evrenle tükenmez, ona indirgenemeyen aşkın bir yön taşır.",
    profile: { axis: "varlik-iliski", godClaim: "var", transcendent: true, immanent: true, revelationActive: null },
  },
  {
    key: "D",
    text: "Evreni yaratan ve varlığını sürdüren aşkın Tanrı, vahiy yoluyla insanlarla ve evrenle etkin ilişki kurar.",
    profile: { axis: "varlik-iliski", godClaim: "var", transcendent: true, immanent: false, revelationActive: true },
  },
] as const).map((p) => ({ ...p, row: classifyReligion233(p.profile)! }));
{
  guard(religionProbe233.every((p) => p.row !== undefined), "din örneği 1 bütün satırlar eşleşmeli");
  guard(new Set(religionProbe233.map((p) => p.row.approach)).size === 4, "dört varlık kabulü yaklaşımı da sınanmalı");
}

/** Örnek 2: üç Tanrı argümanı ve başlangıç öncülü sınıflaması. */
export type GodArgStart233 = "kavram" | "var-olan-dunya" | "duzen-amac";
export const godArgs233 = [
  {
    start: "kavram" as const,
    name: "Ontolojik argüman",
    names: ["Anselmus"],
    usesWorldObservation: false,
    basis: "Kendisinden daha yetkini düşünülemeyen varlık kavramı",
  },
  {
    start: "var-olan-dunya" as const,
    name: "Kozmolojik argüman",
    names: ["El Kindî", "Thomas"],
    usesWorldObservation: true,
    basis: "Sonradan var olma, nedensellik veya bağımlı varlıklar",
  },
  {
    start: "duzen-amac" as const,
    name: "Teleolojik argüman",
    names: [],
    usesWorldObservation: true,
    basis: "Doğadaki düzen, uyum ve amaçlı işlev",
  },
] as const;
export const classifyGodArg233 = (start: GodArgStart233) => godArgs233.find((g) => g.start === start)!;
export const godArgProbe233 = ([
  {
    key: "K1",
    text: "Zihinde “kendisinden daha yetkini düşünülemeyen varlık” kavramı vardır; gerçek varoluştan yoksun bir varlık daha yetkin düşünülebileceğinden bu varlık gerçekte de bulunmalıdır.",
    start: "kavram",
  },
  {
    key: "K2",
    text: "Çevremizdeki her şey var olmak için başka bir nedene bağlıdır; bağımlı varlıkların açıklaması kendinden var olan bir temeli gerektirir.",
    start: "var-olan-dunya",
  },
  {
    key: "K3",
    text: "Bir canlının gözündeki mercek, ağ tabaka ve sinir bağlantıları görme işlevi için uyumlu bir düzen oluşturur; bu düzen amaçlı bir kaynağı düşündürür.",
    start: "duzen-amac",
  },
] as const).map((p) => ({ ...p, arg: classifyGodArg233(p.start) }));
const conceptOnlyArgs = godArgProbe233.filter((p) => !p.arg.usesWorldObservation);
{
  guard(conceptOnlyArgs.length === 1 && conceptOnlyArgs[0].key === "K1", "yalnız ontolojik argüman dünya gözleminden değil kavramdan başlamalı");
}

export const religionExamples233: WorkedExample[] = [
  {
    title: "Dört pasajda teizm, deizm, panteizm ve panenteizmi ayır",
    prompt: `Aşağıdaki dört pasajın hepsi Tanrı’nın varlığını kabul ediyor. Her birinin tablodaki yaklaşımını aşkınlık, içkinlik ve vahiy–müdahale ölçütleriyle belirle. ${religionProbe233.map((p) => `${p.key}) ${p.text}`).join(" ")}`,
    strategy: "Önce Tanrı ile evren özdeş mi, yoksa aşkınlık var mı ona bak. Aşkınlık varsa evrenin Tanrı’da içerilip içerilmediğini, içerilmiyorsa vahiy ve müdahale tutumunu denetle.",
    steps: religionProbe233.map((p) => ({
      label: p.key,
      expression: `${p.row.approach}${p.row.names.length ? ` (${p.row.names.join(", ")})` : ""}`,
      explanation: `Aşkınlık: ${p.profile.transcendent ? "var" : "yok"}; içkinlik: ${p.profile.immanent ? "var" : "yok"}; vahiy ve etkin müdahale: ${p.profile.revelationActive === null ? "ayırt edici eksen değil" : p.profile.revelationActive ? "kabul edilebilir" : "mesafeli"}.`,
    })),
    answer: `${religionProbe233.map((p) => `${p.key}: ${p.row.approach}`).join("; ")}.`,
    check: "A ile D ikisi de aşkın yaratıcı kabul eder; A müdahaleye mesafeli olduğu için deizm, D etkin ilişki ve vahiy kabulüyle klasik teizmdir. B aşkınlığı kaldırıp özdeşlik kurduğu için panteizm, C içkinlikle aşkınlığı birlikte tuttuğu için panenteizmdir.",
    pitfall: "Panteizm ile panenteizmi aynı şey saymak ya da yalnız “yaratıcı” sözünü görüp metni doğrudan deizm diye işaretlemek.",
  },
  {
    title: "Üç Tanrı argümanında başlangıç öncülünü belirle",
    prompt: `Aşağıdaki üç kısa argümanı başlangıç noktalarına göre sınıflandır. Hangisi gözlenen dünyadan değil yalnız kavramdan hareket eder? Bu argümanları adlandırmak, sonuçlarının tartışmasız kanıtlandığı anlamına gelir mi? ${godArgProbe233.map((p) => `${p.key}) ${p.text}`).join(" ")}`,
    strategy: "Sonuçtaki “Tanrı” ya da “temel” sözcüğüne değil, ilk öncülün neyi veri aldığına bak: kavram tanımı mı, bağımlı varlıklar mı, işlevsel düzen mi?",
    steps: [
      ...godArgProbe233.map((p) => ({
        label: p.key,
        expression: `${p.arg.name}${p.arg.names.length ? ` (${p.arg.names.join(", ")})` : ""}`,
        explanation: `Başlangıç: ${lowerTr(p.arg.basis)}. Dünya gözlemi kullanır mı? ${yesNo(p.arg.usesWorldObservation)}.`,
      })),
      {
        label: "Sınır",
        expression: `Yalnız kavramdan başlayan: ${conceptOnlyArgs.map((p) => p.key).join(", ")}`,
        explanation: "Bir argümanın türünü doğru adlandırmak, onun öncüllerini ve geçiş köprüsünü tartışmasız doğru ilan etmek değildir.",
      },
    ],
    answer: `${godArgProbe233.map((p) => `${p.key}: ${p.arg.name}`).join("; ")}. Yalnız ${conceptOnlyArgs[0].key} gözlemden değil kavramdan başlar. Adlandırma sonucu tartışmasız kanıtlamaz.`,
    check: "K2 ve K3 ikisi de gözlenen dünyadan başlar; K2 bağımlılık ilişkisine, K3 ise parçaların işlevsel uyumuna dayandığı için ayrılır.",
    pitfall: "Ortak “varlık” veya “Tanrı” sözcüklerini görüp kozmolojik ile ontolojik argümanı aynı başlıkta toplamak.",
  },
];

export const religionSupplement233 = {
  title: religionSection233.title,
  figureTitle: religionSection233.title,
  paragraphs: religionSection233.paragraphs,
  summary: `Önce eksen (varlık–ilişki mi, bilgi imkânı mı). Agnostisizm bilgi sınırıdır; ateizm varlığı reddeder. Varlık kabulü: teizm (aşkın + etkin ilişki), deizm (aşkın, müdahaleye mesafeli), panteizm (özdeşlik, Spinoza), panenteizm (içkin + aşkın).`,
  appendSection: true as const,
  table: religionTable,
  examples: religionExamples233,
};

/* ======================================================================
 * 3. Siyaset felsefesi: kaynak, sözleşme, sınır ve meşruiyet katmanları
 * ==================================================================== */

export const politicsCategories233 = ["Kaynak sorusu", "Toplum sözleşmesi", "Sınır ve adalet"] as const;
export type PoliticsCategory233 = (typeof politicsCategories233)[number];
export const politicsCatShort233: Record<PoliticsCategory233, string> = {
  "Kaynak sorusu": "Kaynak sorusu",
  "Toplum sözleşmesi": "Sözleşme",
  "Sınır ve adalet": "Sınır ve adalet",
};

export type PoliticsGoal233 =
  | "ortak-yasam"
  | "dini-duzen"
  | "guvenlik-guc"
  | "hak-sinir"
  | "genel-irade"
  | "kuvvet-denetim"
  | "ozgurluk-fark";

export interface PoliticsRow233 {
  category: PoliticsCategory233;
  approach: string;
  short: string;
  names: readonly string[];
  goal: PoliticsGoal233;
  basis: string;
  limitFocus: string;
  anchors: readonly [string, string, string];
  caution: string;
}

/** Yaklaşımlar, dayanaklar ve düşünürler yalnız siyaset-felsefesi dersinin anlatımından alınır. */
export const politicsRows233: readonly PoliticsRow233[] = [
  {
    category: "Kaynak sorusu",
    approach: "Doğal toplumsallık",
    short: "Doğal düzen",
    names: ["Platon", "Aristoteles"],
    goal: "ortak-yasam",
    basis: "Ortak ihtiyaçlar, iş bölümü ve iyi yaşam arayışı.",
    limitFocus: "Siyasal topluluk insan yaşamıyla bağlıdır; Platon’da görevlerin uyumu öne çıkar.",
    anchors: ["İhtiyaç", "İş bölümü", "İyi yaşam"],
    caution: "Her var olan devlet kararının doğal olduğu için adil sayılması gerekmez.",
  },
  {
    category: "Kaynak sorusu",
    approach: "Dinî temellendirme",
    short: "Dinî temel",
    names: ["Augustinus"],
    goal: "dini-duzen",
    basis: "Dinî düzen ve daha yüksek iyi anlayışı.",
    limitFocus: "Dünyevi düzen insanın kusurları ve daha yüksek iyiyle ilişkilendirilir.",
    anchors: ["Dinî düzen", "İnsan kusuru", "Yüksek iyi"],
    caution: "Dinî gerekçeye başvuran bütün düşünürleri aynı devlet modeliyle özdeşleştirme.",
  },
  {
    category: "Toplum sözleşmesi",
    approach: "Sözleşme: güvenlik ve ortak güç",
    short: "Hobbes",
    names: ["Hobbes"],
    goal: "guvenlik-guc",
    basis: "Doğa durumundaki güvensizlik ve çatışmadan çıkış.",
    limitFocus: "Güçlü ortak otorite ve anlaşmalara güvenilir yaptırım güvencesi.",
    anchors: ["Doğa durumu", "Güvenlik", "Ortak güç"],
    caution: "Doğa durumunu tarihsel belge, görüşü de hakların tam yokluğu sanma.",
  },
  {
    category: "Toplum sözleşmesi",
    approach: "Sözleşme: hakların korunması",
    short: "Locke",
    names: ["Locke"],
    goal: "hak-sinir",
    basis: "Yaşam, özgürlük ve mülkiyet gibi doğal haklar.",
    limitFocus: "Rıza, güven ve yönetimin temel haklarla sınırlandırılması.",
    anchors: ["Doğal hak", "Rıza", "Sınırlı güç"],
    caution: "Sözleşme sözcüğünü görüp Locke’u Hobbes’la aynılaştırma.",
  },
  {
    category: "Toplum sözleşmesi",
    approach: "Sözleşme: genel irade",
    short: "Rousseau",
    names: ["Rousseau"],
    goal: "genel-irade",
    basis: "Siyasal topluluğun ortak yararına ilişkin irade.",
    limitFocus: "Ortak yasa, yurttaşlık bağı ve bireysel özgürlük ilişkisi.",
    anchors: ["Genel irade", "Ortak yasa", "Yurttaşlık"],
    caution: "Genel iradeyi özel isteklerin salt sayısal toplamı sanma.",
  },
  {
    category: "Sınır ve adalet",
    approach: "Kuvvetler ayrılığı",
    short: "Montesquieu",
    names: ["Montesquieu"],
    goal: "kuvvet-denetim",
    basis: "Gücün tek elde toplanmasının özgürlüğü tehdit etmesi.",
    limitFocus: "Yasama, yürütme ve yargının birbirini denetlemesi.",
    anchors: ["Yasama", "Yürütme", "Yargı"],
    caution: "Kâğıt üzerinde üç kurum adının bulunması fiilî korumayı kanıtlamaz.",
  },
  {
    category: "Sınır ve adalet",
    approach: "Adalet ve fark ilkesi",
    short: "Rawls",
    names: ["Rawls"],
    goal: "ozgurluk-fark",
    basis: "Eşit temel özgürlükler ve adil fırsat koşulları.",
    limitFocus: "Eşitsizlikler en az avantajlıların en büyük yararıyla tartışılır.",
    anchors: ["Özgürlük", "Adil fırsat", "Fark ilkesi"],
    caution: "Fark ilkesini temel özgürlük ve fırsat önceliğinden koparma.",
  },
];

export const classifyPolitics233 = (q: { category: PoliticsCategory233; goal: PoliticsGoal233 }) =>
  politicsRows233.find((r) => r.category === q.category && r.goal === q.goal);

const contractRows = politicsRows233.filter((r) => r.category === "Toplum sözleşmesi");
{
  guard(politicsRows233.length >= 5 && politicsRows233.length <= 8, "siyaset tablosu 5–8 satır olmalı");
  guard(contractRows.length === 3, "toplum sözleşmesi üç ayrı düşünürle ayrılmalı");
  guard(new Set(politicsRows233.map((r) => `${r.category}:${r.goal}`)).size === politicsRows233.length, "siyaset ölçüt anahtarları benzersiz olmalı");
  const catIdx = politicsRows233.map((r) => politicsCategories233.indexOf(r.category));
  guard(catIdx.every((c, i) => c >= 0 && (i === 0 || c >= catIdx[i - 1])), "siyaset satırları soru sırasıyla dizilmeli");
  const allNames = politicsRows233.flatMap((r) => r.names);
  guard(new Set(allNames).size === allNames.length, "siyaset tablosunda bir düşünür tek satırda anılmalı");
}

const politicsTable = {
  layout: "table" as const,
  headers: ["Yaklaşım", "Derste anılan", "Temel dayanak", "Yetkinin odağı veya sınırı", "Okurken dikkat"],
  rows: politicsRows233.map((r) => [r.approach, r.names.join(", "), r.basis, r.limitFocus, r.caution]),
};

export const politicsSection233: GuideSection = {
  title: "Yedi siyaset yaklaşımı: kaynak, sözleşme ve yetki sınırını ayır",
  paragraphs: [
    `Tablo dersteki ${politicsRows233.length} siyasal yaklaşımı üç ana soruda toplar: ${joinTr(politicsCategories233.map((c) => lowerTr(c)))}. Doğal toplumsallık ile dinî temellendirme siyasal düzenin kaynağını farklı dayanaklara bağlar; kuvvetler ayrılığı ve Rawls’un ilkeleri ise yetkinin sınırını ve adalet ölçütlerini kurar.`,
    `Toplum sözleşmesi başlığında ${contractRows.length} düşünür (${joinTr(contractRows.map((r) => r.names[0]))}) aynı kurgu modelini kullanır, fakat amaç ve yetki sınırında ayrılır. Hobbes güvensizlikten çıkış için güçlü ortak otoriteyi, Locke doğal hakları koruyan sınırlı yönetimi, Rousseau ise ortak yarara yönelen genel iradeyi öne çıkarır. Yalnız “sözleşme” sözcüğüne bakıp üçünü eşitleme.`,
    `Siyasal bir metni çözümlerken düşünür adını aramadan önce iki ayrımı denetle: metin fiilî uygulama gücünü mü, yazılı usulü mü, toplumsal kabulü mü, yoksa normatif haklılık gerekçesini mi soruyor? Aynı karar bu dört düzeyden birinde olumlu, diğerinde tartışmalı çıkabilir.`,
  ],
  table: politicsTable,
  figureTitle: "Yedi siyaset yaklaşımı: kaynak, sözleşme ve yetki sınırını ayır",
};

/** Örnek 1: dört özgün siyasal savın kuralla eşleştirilmesi. */
export const politicsProbe233 = ([
  {
    key: "S1",
    text: "Ortak güvence yokken sürekli çatışma tehlikesi doğar; bu yüzden anlaşmalara uyulmasını sağlayacak güçlü bir ortak otorite kurulmalıdır.",
    category: "Toplum sözleşmesi",
    goal: "guvenlik-guc",
  },
  {
    key: "S2",
    text: "Yurttaşlar tek tek özel çıkarların toplamını değil ortak yararı hedefleyen yasayı birlikte kurduklarında özgür kalır.",
    category: "Toplum sözleşmesi",
    goal: "genel-irade",
  },
  {
    key: "S3",
    text: "Kural koyan, uygulayan ve uyuşmazlıkları yargılayan yetkiler aynı elde birleşirse özgürlük tehlikeye girer; kurumlar birbirini denetlemelidir.",
    category: "Sınır ve adalet",
    goal: "kuvvet-denetim",
  },
  {
    key: "S4",
    text: "Yönetimin yetkisi yaşam, özgürlük ve mülkiyet haklarını korumaya bağlıdır; bu amaç dışına taşan keyfî güç meşru sayılamaz.",
    category: "Toplum sözleşmesi",
    goal: "hak-sinir",
  },
] as const).map((p) => ({ ...p, row: classifyPolitics233({ category: p.category, goal: p.goal })! }));
{
  guard(politicsProbe233.every((p) => p.row !== undefined), "siyaset örneği 1 bütün satırlar eşleşmeli");
  guard(new Set(politicsProbe233.map((p) => p.row.names[0])).size === 4, "dört sav dört farklı düşünüre gitmeli");
}

/** Örnek 2: iktidar, yasallık, sosyolojik kabul ve normatif meşruiyet dörtlüsü. */
export interface AuthorityCase233 {
  hasPower: boolean;
  followsProcedure: boolean;
  widelyAccepted: boolean;
  justifiedByRights: boolean;
}
export const authorityLayers233 = [
  { key: "hasPower", label: "fiilî iktidar" },
  { key: "followsProcedure", label: "yasallık" },
  { key: "widelyAccepted", label: "sosyolojik kabul" },
  { key: "justifiedByRights", label: "normatif meşruiyet" },
] as const;
export const evaluateAuthority233 = (c: AuthorityCase233) => {
  const present = authorityLayers233.filter((l) => c[l.key]).map((l) => l.label);
  const missing = authorityLayers233.filter((l) => !c[l.key]).map((l) => l.label);
  return { present, missing, allFour: missing.length === 0 };
};
export const authorityProbe233 = ([
  {
    key: "K1",
    text: "Bir kurul usule uygun oy çokluğuyla kural çıkarıp uyguluyor; ancak kural, etkilenen üyelerin savunma hakkını kaldırıyor ve toplulukça da tepki görüyor.",
    case: { hasPower: true, followsProcedure: true, widelyAccepted: false, justifiedByRights: false },
  },
  {
    key: "K2",
    text: "Mahalle sakinlerinin büyük çoğunluğu ortak bahçe düzenini destekliyor ve temel haklara uygun buluyor; fakat yetkili meclisten henüz yazılı karar çıkmamış ve yaptırım aracı yok.",
    case: { hasPower: false, followsProcedure: false, widelyAccepted: true, justifiedByRights: true },
  },
  {
    key: "K3",
    text: "Usule uygun kabul edilen, temel haklara dayanan ve toplulukça benimsenen güvenlik kuralı, denetim eksikliği nedeniyle fiilen uygulanamıyor.",
    case: { hasPower: false, followsProcedure: true, widelyAccepted: true, justifiedByRights: true },
  },
] as const).map((p) => ({ ...p, eval: evaluateAuthority233(p.case) }));
{
  guard(authorityProbe233.every((p) => p.eval.present.length >= 2 && p.eval.missing.length >= 1), "her kararda hem var olan hem eksik katman bulunmalı");
  guard(authorityProbe233.filter((p) => p.case.followsProcedure && !p.case.justifiedByRights).length === 1, "yalnız K1 yasal olup normatif açıdan tartışmalı olmalı");
}

export const politicsExamples233: WorkedExample[] = [
  {
    title: "Dört siyasal savda sözleşme ve denetim gerekçesini ayır",
    prompt: `Aşağıdaki dört metin özetinin her biri tablodaki hangi düşünür ve yaklaşımla eşleşir? ${politicsProbe233.map((p) => `${p.key}) ${p.text}`).join(" ")}`,
    strategy: "Önce metnin sorusunu belirle: sözleşme gerekçesi mi, kurumlar arası denetim mi? Sözleşme metinlerinde güvenlik, hak sınırı ve genel irade vurgularını ayır.",
    steps: politicsProbe233.map((p) => ({
      label: p.key,
      expression: `${p.row.names.join(", ")} — ${p.row.approach}`,
      explanation: `Temel dayanak: ${lowerTr(p.row.basis)}`,
    })),
    answer: `${politicsProbe233.map((p) => `${p.key}: ${p.row.names.join(", ")} (${p.row.approach})`).join("; ")}.`,
    check: "S1, S2 ve S4 toplum sözleşmesi geleneğindedir, ama amaçları farklıdır: güvenlik, genel irade ve hakların korunması. S3 ise yasama, yürütme ve yargının karşılıklı denetimini kurar.",
    pitfall: "Toplum sözleşmesi dendiğinde yalnız tek bir düşünürü düşünmek ya da genel iradeyi çoğunluğun her isteğiyle bir tutmak.",
  },
  {
    title: "İktidar, yasallık, kabul ve meşruiyeti üç kararda ayır",
    prompt: `Aşağıdaki üç kurgu durumda fiilî iktidar, yasallık, sosyolojik kabul ve normatif meşruiyet katmanlarından hangileri sağlanmış, hangileri eksiktir? ${authorityProbe233.map((p) => `${p.key}) ${p.text}`).join(" ")}`,
    strategy: "Dört katmanı tek tek işaretle: uygulayabilme gücü, yazılı usule uygunluk, fiilî toplumsal kabul ve haklara dayalı gerekçelendirme birbirini otomatik getirmez.",
    steps: authorityProbe233.map((p) => ({
      label: p.key,
      expression: `var: ${p.eval.present.join(", ")} · eksik: ${p.eval.missing.join(", ")}`,
      explanation: `${capTr(joinTr(p.eval.present))} sağlanmış; buna karşın ${joinTr(p.eval.missing)} eksik kalmıştır.`,
    })),
    answer: `${authorityProbe233.map((p) => `${p.key}’de ${p.eval.present.join(" ve ")} var, ${p.eval.missing.join(" ve ")} eksik`).join("; ")}.`,
    check: "K1’de yasal usul ve güç bulunduğu hâlde normatif meşruiyet yoktur. K2’de normatif gerekçe ve kabul bulunduğu hâlde yasallık henüz oluşmamıştır.",
    pitfall: "Yasallık veya çoğunluk kabulü sağlandığında normatif meşruiyetin de kendiliğinden kanıtlandığını varsaymak.",
  },
];

export const politicsSupplement233 = {
  title: politicsSection233.title,
  figureTitle: politicsSection233.title,
  paragraphs: politicsSection233.paragraphs,
  summary: `Kaynak: doğal toplumsallık (Platon, Aristoteles) ve dinî temellendirme (Augustinus). Sözleşme: güvenlik (Hobbes), hak sınırı (Locke), genel irade (Rousseau). Sınır ve adalet: kuvvetler ayrılığı (Montesquieu) ve fark ilkesi (Rawls). İktidar, yasallık, kabul ve meşruiyeti ayrı denetle.`,
  appendSection: true as const,
  table: politicsTable,
  examples: politicsExamples233,
};

/* ======================================================================
 * 4. Sanat felsefesi: dört kutup, sanat yaklaşımları ve estetik sınırlar
 * ==================================================================== */

export const artPoles233 = ["dunya", "sanatci", "eser", "izleyici"] as const;
export type ArtPole233 = (typeof artPoles233)[number];
export const artPoleLabel233: Record<ArtPole233, string> = {
  dunya: "Dünya",
  sanatci: "Sanatçı",
  eser: "Eser",
  izleyici: "İzleyici",
};

export type ArtRelation233 = "dunya-eser" | "sanatci-eser" | "ozgur-etkinlik" | "eser-izleyici" | "icerik-bicim";
export type ArtFocus233 =
  | "gorunus-elestirisi"
  | "olasilik-oran"
  | "ozgun-duzen"
  | "sezgi-ifade"
  | "oyun-uyumu"
  | "cikarsiz-begeni"
  | "duyusal-dusunce";

export interface ArtRow233 {
  approach: string;
  short: string;
  names: readonly string[];
  relation: ArtRelation233;
  relationLabel: string;
  focus: ArtFocus233;
  activePoles: readonly ArtPole233[];
  activeArrows: readonly (readonly [ArtPole233, ArtPole233])[];
  badge: string;
  claim: string;
  caution: string;
}

/** Yaklaşımlar, ilişkiler ve düşünür adları yalnız sanat-felsefesi dersinin anlatımından alınır. */
export const artRows233: readonly ArtRow233[] = [
  {
    approach: "Taklit: görünüşün temsili",
    short: "Platon",
    names: ["Platon"],
    relation: "dunya-eser",
    relationLabel: "Dünya – eser",
    focus: "gorunus-elestirisi",
    activePoles: ["dunya", "eser"],
    activeArrows: [["dunya", "eser"]],
    badge: "Görünüş temsili · Platon",
    claim: "Eser duyusal görünüşün yeniden temsilidir; güzellik değişmeyen ideal olanla bağlanır.",
    caution: "Platon ile Aristoteles’in taklit kavramını aynı değerlendirme sayma.",
  },
  {
    approach: "Taklit: olasılık ve düzen",
    short: "Aristoteles",
    names: ["Aristoteles"],
    relation: "dunya-eser",
    relationLabel: "Dünya – eser",
    focus: "olasilik-oran",
    activePoles: ["dunya", "eser"],
    activeArrows: [["dunya", "eser"]],
    badge: "Olasılık ve oran · Aristoteles",
    claim: "Temsil olabilecek eylemleri kurar; güzellikte düzen, oran ve uygun büyüklük öne çıkar.",
    caution: "Taklidi fotoğraf gibi bire bir kopyaya indirgeme.",
  },
  {
    approach: "Yaratım ve özgün kuruluş",
    short: "Yaratım",
    names: [],
    relation: "sanatci-eser",
    relationLabel: "Sanatçı – eser",
    focus: "ozgun-duzen",
    activePoles: ["sanatci", "eser"],
    activeArrows: [["sanatci", "eser"]],
    badge: "Özgün kuruluş · Ad verilmez",
    claim: "Sanatçı doğada hazır olanı tekrar etmez; seçip dönüştürerek özgün bir düzen kurar.",
    caution: "Yaratım ile duygusal dışavurumu her bağlamda aynılaştırma.",
  },
  {
    approach: "Sezgi ve ifade",
    short: "Croce",
    names: ["Croce"],
    relation: "sanatci-eser",
    relationLabel: "Sanatçı – eser",
    focus: "sezgi-ifade",
    activePoles: ["sanatci", "eser"],
    activeArrows: [["sanatci", "eser"]],
    badge: "Sezgi ve ifade · Croce",
    claim: "Sezgisel yaşantı ve içsel duygu belirli bir biçimde ifadeye kavuşur.",
    caution: "Sanatçının aklına geleni düşünmeden bırakması diye okuma.",
  },
  {
    approach: "Oyun olarak sanat",
    short: "Schiller",
    names: ["Schiller"],
    relation: "ozgur-etkinlik",
    relationLabel: "Özgür etkinlik",
    focus: "oyun-uyumu",
    activePoles: ["sanatci", "eser", "izleyici"],
    activeArrows: [["sanatci", "eser"], ["eser", "izleyici"]],
    badge: "Özgür oyun · Schiller",
    claim: "Duyusal yön ile biçim ve akıl, pratik yarar hesabından uzak özgür etkinlikte buluşur.",
    caution: "Oyun kavramını sıradan zaman geçirme ya da rekabetle eşitleme.",
  },
  {
    approach: "Çıkar gözetmeyen beğeni",
    short: "Kant",
    names: ["Kant"],
    relation: "eser-izleyici",
    relationLabel: "Eser – izleyici",
    focus: "cikarsiz-begeni",
    activePoles: ["eser", "izleyici"],
    activeArrows: [["eser", "izleyici"]],
    badge: "Çıkarsız beğeni · Kant",
    claim: "Sahip olma veya kazanç gözetmeyen beğeni; başkalarına yönelen geçerlilik talebi.",
    caution: "Evrensel geçerlilik talebini fiilî anket oy birliğiyle karıştırma.",
  },
  {
    approach: "Düşüncenin duyusal görünüşü",
    short: "Hegel",
    names: ["Hegel"],
    relation: "icerik-bicim",
    relationLabel: "İçerik – biçim",
    focus: "duyusal-dusunce",
    activePoles: ["eser"],
    activeArrows: [],
    badge: "Duyusal görünüş · Hegel",
    claim: "Düşünsel içerik taş, ses veya söz gibi duyusal bir biçimde görünür hâle gelir.",
    caution: "Eseri tek bir ders cümlesine ya da yalnız özel duyguya indirgeme.",
  },
];

export const classifyArt233 = (q: { relation: ArtRelation233; focus: ArtFocus233 }) =>
  artRows233.find((r) => r.relation === q.relation && r.focus === q.focus);

const imitationRows = artRows233.filter((r) => r.relation === "dunya-eser");
const artistRows = artRows233.filter((r) => r.relation === "sanatci-eser");
{
  guard(artRows233.length >= 5 && artRows233.length <= 8, "sanat tablosu 5–8 satır olmalı");
  guard(imitationRows.length === 2 && artistRows.length === 2, "temsil ve sanatçı ilişkilerinde ikişer yaklaşım ayrılmalı");
  guard(new Set(artRows233.map((r) => `${r.relation}:${r.focus}`)).size === artRows233.length, "sanat ölçüt anahtarları benzersiz olmalı");
  const allNames = artRows233.flatMap((r) => r.names);
  guard(new Set(allNames).size === allNames.length, "sanat tablosunda bir düşünür tek satırda anılmalı");
}

const artTable = {
  layout: "table" as const,
  headers: ["Yaklaşım", "Derste anılan", "Öne çıkan ilişki", "Temel açıklama", "Okurken dikkat"],
  rows: artRows233.map((r) => [
    r.approach,
    r.names.length ? r.names.join(", ") : "Bölümde ad verilmez",
    r.relationLabel,
    r.claim,
    r.caution,
  ]),
};

export const artSection233: GuideSection = {
  title: "Yedi sanat yaklaşımı: hangi ilişkiyi ve ölçütü öne çıkarıyor?",
  paragraphs: [
    `Tablo dersteki ${artRows233.length} sanat ve güzellik yaklaşımını kurdukları temel ilişkiye göre eşleştirir. Bir eser dünya, sanatçı, eserin kendi biçimi ve izleyici arasında farklı bağlar taşır. Pasajı sınıflandırırken önce hangi iki kutbun öne çıktığını, ardından o ilişkiye nasıl bir değer yüklendiğini bul.`,
    `Aynı kutuplar arasında kurulan iki yaklaşım farklı sonuca varabilir. ${joinTr(imitationRows.map((r) => r.names[0]))} ikisi de dünya–eser temsiline odaklanır; ancak Platon görünüşün yeniden temsiliyle hakikatten uzaklaşmayı, Aristoteles ise olabilecek eylemlerin düzen ve oran içinde kurulmasını vurgular. Benzer biçimde sanatçı–eser odağında yaratım yaklaşımı doğayı seçip dönüştürerek özgün düzen kurmayı, Croce ise sezgisel yaşantının ifadeye kavuşmasını öne çıkarır.`,
    `Schiller’de oyun zorunlu yarar hesabından uzak özgür etkinliktir; Kant’ta beğeni yargısı çıkar gözetmeden başkalarına yönelen geçerlilik talebidir; Hegel’de ise düşünsel içerik eserin duyusal kuruluşunda görünür olur. Yaratım yaklaşımında ders tek bir düşünür adı vermediği için o satırda ad yer almaz.`,
  ],
  table: artTable,
  figureTitle: "Yedi sanat yaklaşımı: hangi ilişkiyi ve ölçütü öne çıkarıyor?",
};

/** Örnek 1: mermer heykel üzerine dört kuramsal sav. */
export const artProbe233 = ([
  {
    key: "E1",
    text: "Mermer yontuda özgürlük düşüncesi duyusal bir biçim kazanarak taş üzerinde görünür hâle gelmiştir.",
    relation: "icerik-bicim",
    focus: "duyusal-dusunce",
  },
  {
    key: "E2",
    text: "Sanatçı bu yontuyu pratik bir araç üretme ya da satış zorunluluğu olmadan, duyusallık ile biçim yetisinin özgür uyumunda kurmuştur.",
    relation: "ozgur-etkinlik",
    focus: "oyun-uyumu",
  },
  {
    key: "E3",
    text: "Yontu, sanatçının içsel bir sezgisel yaşantısının özgün bir biçimde dışa vurulmasıdır.",
    relation: "sanatci-eser",
    focus: "sezgi-ifade",
  },
  {
    key: "E4",
    text: "Yontudaki gövde parçalarının birbirine oranı, dengesi ve uygun büyüklüğü güzelliğin temel ölçütüdür.",
    relation: "dunya-eser",
    focus: "olasilik-oran",
  },
] as const).map((p) => ({ ...p, row: classifyArt233({ relation: p.relation, focus: p.focus })! }));
{
  guard(artProbe233.every((p) => p.row !== undefined), "sanat örneği 1 bütün satırlar eşleşmeli");
  guard(new Set(artProbe233.map((p) => p.row.names[0])).size === 4, "dört sav dört farklı düşünüre gitmeli");
}

/** Örnek 2: estetik–sanat, sanat–zanaat ve nesnelci–öznelci sınırları. */
export interface AestheticBoundary233 {
  humanMade: boolean;
  primaryAim: "estetik-ifade" | "islevsel-ihtiyac" | "dogal-olgu";
  criterionLocus: "eser-ozelligi" | "ozne-yasantisi" | "yok";
}
export const classifyAestheticBoundary233 = (b: AestheticBoundary233): string => {
  if (!b.humanMade) return "Estetik alanı (doğal güzel; insan ürünü sanat eseri değil)";
  if (b.primaryAim === "islevsel-ihtiyac") return "Zanaat odağı (işlevsel ihtiyaç öncelikli)";
  return b.criterionLocus === "eser-ozelligi" ? "Nesnelci güzellik ölçütü" : "Öznelci güzellik ölçütü";
};
export const aestheticBoundaryProbe233 = ([
  {
    key: "M1",
    text: "Dağ zirvesinde gün doğumunu izlemek güçlü bir güzellik deneyimi uyandırır; ancak manzara insan eliyle üretilmemiştir.",
    boundary: { humanMade: false, primaryAim: "dogal-olgu", criterionLocus: "yok" },
  },
  {
    key: "M2",
    text: "Bir çömlek ustası suyu dökmeden taşımak ve serin tutmak amacıyla sağlam bir sürahi üretmiştir.",
    boundary: { humanMade: true, primaryAim: "islevsel-ihtiyac", criterionLocus: "yok" },
  },
  {
    key: "M3",
    text: "Bu ezgi güzeldir; çünkü seslerin orantılı yapısı ve simetrik ritmi dinleyicinin ruh hâlinden bağımsız olarak eserde bulunur.",
    boundary: { humanMade: true, primaryAim: "estetik-ifade", criterionLocus: "eser-ozelligi" },
  },
  {
    key: "M4",
    text: "Bu yapıtın güzelliği eserde değişmez bir sayı oranı değil, onu deneyimleyen öznenin yaşantısı ve beğenisiyle belirlenir.",
    boundary: { humanMade: true, primaryAim: "estetik-ifade", criterionLocus: "ozne-yasantisi" },
  },
] as const).map((p) => ({ ...p, verdict: classifyAestheticBoundary233(p.boundary) }));
{
  guard(new Set(aestheticBoundaryProbe233.map((p) => p.verdict)).size === 4, "dört estetik sınırı ayrı sonuç vermeli");
}

export const artExamples233: WorkedExample[] = [
  {
    title: "Bir mermer heykel üzerine dört kuramsal savı eşleştir",
    prompt: `Aynı mermer heykel hakkında dört farklı kuramsal değerlendirme yapılıyor. Her birini tablodaki yaklaşım ve düşünürle eşleştir. ${artProbe233.map((p) => `${p.key}) ${p.text}`).join(" ")}`,
    strategy: "Önce cümlenin odaklandığı ilişkiyi bul: içerik–biçim mi, özgür etkinlik mi, sanatçı–eser mi, oran ve düzen mi? Sonra o ilişkinin ayırt edici gerekçesini eşle.",
    steps: artProbe233.map((p) => ({
      label: p.key,
      expression: `${p.row.names.join(", ")} — ${p.row.approach}`,
      explanation: `Öne çıkan ilişki: ${p.row.relationLabel}. ${p.row.claim}`,
    })),
    answer: `${artProbe233.map((p) => `${p.key}: ${p.row.names.join(", ")} (${p.row.approach})`).join("; ")}.`,
    check: "E1 düşünsel içeriğin duyusal biçim kazanmasını, E2 pratik zorunluluktan uzak özgür uyumu, E3 sezgisel yaşantının ifadesini, E4 ise oran ve uygun büyüklüğü temel alır.",
    pitfall: "“Biçim” sözcüğünü görüp bütün cümleleri aynı kurama yazmak; biçimin özgür oyunla mı, düşünceyle mi, oranla mı ilişkilendirildiğine bak.",
  },
  {
    title: "Doğal güzel, zanaat, nesnelci ve öznelci ölçütü dört örnekte ayır",
    prompt: `Aşağıdaki dört durumu insan ürünü olma, birincil amaç ve güzellik ölçütünün yeri bakımından sınıflandır. ${aestheticBoundaryProbe233.map((p) => `${p.key}) ${p.text}`).join(" ")}`,
    strategy: "Üç soruyu sırayla sor: nesne insan ürünü mü? Birincil amaç işlevsel ihtiyaç mı, estetik ifade mi? Güzellik ölçütü eserin özelliklerinde mi, öznenin yaşantısında mı aranıyor?",
    steps: aestheticBoundaryProbe233.map((p) => ({
      label: p.key,
      expression: p.verdict,
      explanation: !p.boundary.humanMade
        ? "Doğal bir olgudur; estetik deneyim doğurur ama insan ürünü sanat eseri değildir."
        : p.boundary.primaryAim === "islevsel-ihtiyac"
          ? "Beceriyle yapılan işlevsel üretim zanaat odağındadır; bu onun estetik değer taşımasını mantıken engellemez."
          : p.boundary.criterionLocus === "eser-ozelligi"
            ? "Güzelliği dinleyiciden bağımsız biçimsel özelliklere bağladığı için nesnelcidir."
            : "Güzelliği değerlendiren kişinin yaşantısına bağladığı için öznelcidir.",
    })),
    answer: `${aestheticBoundaryProbe233.map((p) => `${p.key}: ${p.verdict}`).join("; ")}.`,
    check: "M1 estetik ile sanat felsefesinin kesişim farkını, M2 sanat–zanaat odağını, M3 ve M4 ise güzellik ölçütünün nesne mi özne mi merkezli olduğunu ayırır.",
    pitfall: "Her güzel nesneyi sanat eseri sanmak ya da zanaat ürünlerinde hiçbir estetik değer bulunamayacağını varsaymak.",
  },
];

export const artSupplement233 = {
  title: artSection233.title,
  figureTitle: artSection233.title,
  paragraphs: artSection233.paragraphs,
  summary: `Dört kutup: dünya, sanatçı, eser, izleyici. Taklit: Platon (görünüş eleştirisi), Aristoteles (olasılık ve oran). Sanatçı–eser: yaratım (özgün kuruluş), Croce (sezgi ve ifade). Schiller (özgür oyun), Kant (çıkarsız beğeni), Hegel (düşüncenin duyusal görünüşü).`,
  appendSection: true as const,
  table: artTable,
  examples: artExamples233,
};

/* ======================================================================
 * 5. Felsefi okuma ve yazma: argüman yapısı, örtük öncül ve eleştiri
 * ==================================================================== */

export type ReadingMove233 =
  | { kind: "scope"; sourceQuantifier: "bazı" | "bütün" | "hiçbir"; summaryQuantifier: "bazı" | "bütün" | "hiçbir" }
  | { kind: "premise-conclusion"; claimId: string; premiseId: string; labeledClaim: string; labeledPremise: string }
  | {
      kind: "hidden-premise";
      premiseConcept: string;
      conclusionConcept: string;
      bridgeFrom: string;
      bridgeTo: string;
      treatedAsUnquestionable: boolean;
    }
  | { kind: "positive-example"; claimQuantifier: "bazı" | "bütün"; sampleSize: number; claimsUniversalProof: boolean }
  | { kind: "counterexample"; sameDomain: boolean; breaksClaim: boolean; claimsOppositeUniversal: boolean }
  | { kind: "consistency-truth"; consistent: boolean; premisesTrue: boolean; separatesBoth: boolean }
  | { kind: "critique"; preservesScope: boolean; targetsPerson: boolean; targetsPremiseOrInference: boolean };

/** Bir okuma veya eleştiri hamlesini dersteki kuralla denetler. */
export const evaluateReadingMove233 = (m: ReadingMove233): { ok: boolean; reason: string; line1: string; line2: string } => {
  switch (m.kind) {
    case "scope": {
      const ok = m.sourceQuantifier === m.summaryQuantifier;
      return {
        ok,
        reason: ok
          ? `Özet, metnin “${m.sourceQuantifier}” kapsamını değiştirmeden koruyor.`
          : `Özet, metnin “${m.sourceQuantifier}” kapsamını “${m.summaryQuantifier}” biçimine genişleterek çarpıtıyor.`,
        line1: ok ? "Kapsam: korundu" : "Kapsam: değişti",
        line2: `${m.sourceQuantifier} → ${m.summaryQuantifier}`,
      };
    }
    case "premise-conclusion": {
      const ok = m.claimId === m.labeledClaim && m.premiseId === m.labeledPremise;
      return {
        ok,
        reason: ok
          ? "Sav ile gerekçe, cümle sırasına değil dayanak ilişkisine göre doğru eşleştirilmiş."
          : "Dayanak ile sonuç, metindeki sıralarına göre ters eşleştirilmiş.",
        line1: ok ? "Bağ: gerekçe → sav" : "Bağ: ters eşlendi",
        line2: "sıra değil işlev",
      };
    }
    case "hidden-premise": {
      const bridges = m.bridgeFrom === m.premiseConcept && m.bridgeTo === m.conclusionConcept;
      const ok = bridges && !m.treatedAsUnquestionable;
      return {
        ok,
        reason: ok
          ? `“${m.premiseConcept}” ile “${m.conclusionConcept}” arasındaki söylenmemiş köprü yazılmış ve eleştiriye açık bırakılmış.`
          : !bridges
            ? "Önerilen köprü, açık öncül ile sonuç arasındaki kavram boşluğunu birleştirmiyor."
            : "Örtük köprü saptanmış ama tartışmasız doğru kabul edilmiş.",
        line1: bridges ? "Köprü: kuruldu" : "Köprü: eksik",
        line2: m.treatedAsUnquestionable ? "sorgusuz kabul" : "sınamaya açık",
      };
    }
    case "positive-example": {
      const overreaches = m.claimQuantifier === "bütün" && m.claimsUniversalProof;
      const ok = !overreaches;
      return {
        ok,
        reason: ok
          ? "Örnek, savın kapsamını aşmadan somut destek olarak kullanılmış."
          : `Yalnız ${m.sampleSize} olumlu örnekten “bütün” kapsamlı kesin sonuca geçilemez.`,
        line1: `${m.sampleSize} olumlu örnek`,
        line2: ok ? "kapsamı aşmadı" : "tümeli kanıtlamaz",
      };
    }
    case "counterexample": {
      const ok = m.sameDomain && m.breaksClaim && !m.claimsOppositeUniversal;
      return {
        ok,
        reason: ok
          ? "Aynı alandan karşı örnek evrensel kapsamı bozar; karşıtının evrensel doğruluğu ise çıkarılmaz."
          : !m.sameDomain
            ? "Karşı örnek aynı grup veya koşula ait değil."
            : m.claimsOppositeUniversal
              ? "Evrensel savın çürütülmesinden tam tersinin evrensel doğruluğu çıkarılmış."
              : "Örnek evrensel savın dışladığı bir durum göstermiyor.",
        line1: m.sameDomain ? "Aynı alan: evet" : "Aynı alan: hayır",
        line2: m.claimsOppositeUniversal ? "tersi tümel sayıldı" : "tersi tümel olmaz",
      };
    }
    case "consistency-truth": {
      const ok = m.separatesBoth;
      return {
        ok,
        reason: ok
          ? "Yargıların çelişmemesi (tutarlılık) ile öncüllerin doğruluğu birbirinden ayrı denetlenmiş."
          : "Tutarlılık ile öncüllerin doğruluğu birbirine karıştırılmış.",
        line1: ok ? "İki ölçüt: ayrı" : "İki ölçüt: karışık",
        line2: `${m.consistent ? "tutarlı" : "çelişkili"} · ${m.premisesTrue ? "doğru" : "yanlış"}`,
      };
    }
    case "critique": {
      const ok = m.preservesScope && !m.targetsPerson && m.targetsPremiseOrInference;
      return {
        ok,
        reason: ok
          ? "Eleştiri savın kapsamını koruyup doğrudan belirli bir öncüle veya çıkarıma yöneliyor."
          : m.targetsPerson
            ? "Eleştiri savın öncülüne değil yazarın kişiliğine yöneliyor."
            : !m.preservesScope
              ? "Eleştiri asıl savın kapsamını değiştirerek farklı bir görüşe yanıt veriyor."
              : "Eleştiri belirli bir öncül veya çıkarım bağı göstermiyor.",
        line1: m.targetsPerson ? "Hedef: kişi" : m.preservesScope ? "Hedef: öncül-bağ" : "Kapsam: çarpık",
        line2: ok ? "adil eleştiri" : "sav sınanmadı",
      };
    }
  }
};

export interface ReadingRow233 {
  check: string;
  short: string;
  criterion: string;
  sample: string;
  move: ReadingMove233;
}

/** Denetim adları ve ölçütler felsefi-okuma-ve-yazma dersinden; hamleler özgündür. */
export const readingRows233: readonly ReadingRow233[] = [
  {
    check: "Savın kapsamını koruma",
    short: "Sav-kapsam",
    criterion: "Temel sav, yazarın söylemediği kapsam sözcüğü eklenmeden özetlenir.",
    sample: "Metin “Bazı derslerde çevrim içi kaynak erişimi kolaylaştırır.” diyor; özet “Yazar bütün derslerin çevrim içi olmasını istiyor.” biçiminde yazılıyor.",
    move: { kind: "scope", sourceQuantifier: "bazı", summaryQuantifier: "bütün" },
  },
  {
    check: "Öncül–sonuç ilişkisi",
    short: "Öncül-sonuç",
    criterion: "Hangi yargının dayanak olduğu, cümle sırasına değil gerekçe bağına göre bulunur.",
    sample: "“Bahçede gölge alan artırılmalıdır; çünkü öğle saatlerinde öğrenciler açık alanda bekleyemiyor.” metninde ilk cümle sav, ikinci cümle gerekçe olarak işaretleniyor.",
    move: {
      kind: "premise-conclusion",
      claimId: "gölge alan artırılmalı",
      premiseId: "öğrenciler bekleyemiyor",
      labeledClaim: "gölge alan artırılmalı",
      labeledPremise: "öğrenciler bekleyemiyor",
    },
  },
  {
    check: "Örtük öncülü çıkarma",
    short: "Örtük köprü",
    criterion: "Açık öncül ile sonuç arasındaki söylenmemiş köprü yazılır ve sınamaya açılır.",
    sample: "“Bu roman yılın en çok satanı oldu; öyleyse edebi değeri en yüksek romandır.” için “En çok satılan roman edebi değeri en yüksek olandır.” köprüsü yazılıp tartışmaya açılıyor.",
    move: {
      kind: "hidden-premise",
      premiseConcept: "en çok satılan",
      conclusionConcept: "edebi değeri en yüksek",
      bridgeFrom: "en çok satılan",
      bridgeTo: "edebi değeri en yüksek",
      treatedAsUnquestionable: false,
    },
  },
  {
    check: "Olumlu örneğin sınırı",
    short: "Olumlu örnek",
    criterion: "Tek olumlu örnek kavramı somutlaştırır, fakat “bütün” kapsamlı yargıyı kanıtlamaz.",
    sample: "“Mert sabah erken çalışarak başarılı oldu; demek ki bütün öğrenciler yalnız sabah erken çalışarak başarılı olabilir.”",
    move: { kind: "positive-example", claimQuantifier: "bütün", sampleSize: 1, claimsUniversalProof: true },
  },
  {
    check: "Karşı örneğin etkisi",
    short: "Karşı örnek",
    criterion: "Aynı gruptan tek karşı örnek evrensel kapsamı bozar, ama karşıtını evrensel kılmaz.",
    sample: "“Bu atölyedeki bütün çizimler kara kalemdir.” savına aynı atölyeden sulu boya bir çizim gösterilip evrensel sav reddediliyor; bütün çizimlerin sulu boya olduğu ise çıkarılmıyor.",
    move: { kind: "counterexample", sameDomain: true, breaksClaim: true, claimsOppositeUniversal: false },
  },
  {
    check: "Tutarlılık ve doğruluk",
    short: "Tutarlılık",
    criterion: "Yargıların çelişmemesi (tutarlılık) ile öncüllerin doğruluğu ayrı denetlenir.",
    sample: "“Bütün balıklar karada yürür; hamsi bir balıktır; öyleyse hamsi karada yürür.” için “kendi içinde tutarlı, fakat ilk öncülü yanlış” kararı veriliyor.",
    move: { kind: "consistency-truth", consistent: true, premisesTrue: false, separatesBoth: true },
  },
  {
    check: "Adil eleştiri hedefi",
    short: "Adil eleştiri",
    criterion: "Eleştiri yazarın kişiliğine değil, kapsamı korunmuş savın öncülüne veya çıkarımına yönelir.",
    sample: "“Bu öneriyi yazan kişi henüz deneyimsiz; o hâlde sunduğu ölçüt geçersizdir.”",
    move: { kind: "critique", preservesScope: false, targetsPerson: true, targetsPremiseOrInference: false },
  },
];

export const readingVerdicts233 = readingRows233.map((r) => ({ ...r, ...evaluateReadingMove233(r.move) }));
const passingReading = readingVerdicts233.filter((r) => r.ok);
const failingReading = readingVerdicts233.filter((r) => !r.ok);
{
  guard(readingRows233.length >= 5 && readingRows233.length <= 8, "okuma tablosu 5–8 satır olmalı");
  guard(new Set(readingRows233.map((r) => r.short)).size === readingRows233.length, "okuma kısa adları benzersiz olmalı");
  guard(passingReading.length === 4 && failingReading.length === 3, "dört uygun ve üç aykırı hamle bulunmalı");
}

const readingTable = {
  layout: "table" as const,
  headers: ["Denetim", "Dersteki ölçüt", "Özgün hamle", "Uygun mu?", "Gerekçe"],
  rows: readingVerdicts233.map((r) => [r.check, r.criterion, r.sample, yesNo(r.ok), r.reason]),
};

export const readingSection233: GuideSection = {
  title: "Yedi çözümleme denetimi: kapsam, köprü ve eleştiriyi sına",
  paragraphs: [
    `Tablo felsefi okuma ve yazmadaki ${readingRows233.length} temel denetimi somut birer hamleyle sınar: ${joinTr(readingRows233.map((r) => lowerTr(r.check)))}. Her satırdaki karar, hamlenin dersteki kuralı sağlayıp sağlamadığına göre belirlenir. ${passingReading.length} hamle ölçüte uygundur; ${failingReading.length} hamle (${joinTr(failingReading.map((r) => lowerTr(r.check)))}) ölçütü bozar.`,
    `Aykırı hamleler metin analizindeki üç yaygın hatayı gösterir: yazarın “bazı” dediği savı “bütün” diye özetlemek, tek olumlu örnekten evrensel sonuca sıçramak ve öncül yerine yazarın kişiliğini hedef almak. Örtük öncül satırında ise köprüyü görünür kılmak, onu tartışmasız doğru saymak değil eleştiriye açmaktır.`,
    `Karşı örnek ile olumlu örneğin etkisi aynı değildir: aynı alandan tek güvenilir karşı örnek “bütün” kapsamındaki savı bozar, ama tam tersini evrensel olarak doğrulamaz. Tutarlılık ile doğruluk da ayrı satırlarda denetlenir; tutarlı bir metin yanlış öncüllerden başlayabilir.`,
  ],
  table: readingTable,
  figureTitle: "Yedi çözümleme denetimi: kapsam, köprü ve eleştiriyi sına",
};

/** Örnek 1: film ödülü argümanında örtük köprü ve karşı örnek denetimi. */
export const filmBridge233 = evaluateReadingMove233({
  kind: "hidden-premise",
  premiseConcept: "festivalde büyük ödül almak",
  conclusionConcept: "izleyen herkesin beğenmesi",
  bridgeFrom: "festivalde büyük ödül almak",
  bridgeTo: "izleyen herkesin beğenmesi",
  treatedAsUnquestionable: false,
});
export const filmCounter233 = evaluateReadingMove233({
  kind: "counterexample",
  sameDomain: true,
  breaksClaim: true,
  claimsOppositeUniversal: false,
});
export const filmOverreach233 = evaluateReadingMove233({
  kind: "counterexample",
  sameDomain: true,
  breaksClaim: true,
  claimsOppositeUniversal: true,
});
{
  guard(filmBridge233.ok && filmCounter233.ok && !filmOverreach233.ok, "film örneği köprü ve karşı örnek kurallarını sağlamalı");
}

/** Örnek 2: üç eleştiri yanıtının adil eleştiri kuralıyla değerlendirilmesi. */
export const critiqueProbe233 = ([
  {
    key: "Y1",
    text: "Yazar bütün yazılı sınavları kaldırıp yalnızca sözlü yapmak istiyor; bu uygulanamaz.",
    move: { kind: "critique", preservesScope: false, targetsPerson: false, targetsPremiseOrInference: false } as const,
  },
  {
    key: "Y2",
    text: "Yazar daha önce bu okulda ders vermemiş; o hâlde sunduğu öneri dikkate alınmaz.",
    move: { kind: "critique", preservesScope: true, targetsPerson: true, targetsPremiseOrInference: false } as const,
  },
  {
    key: "Y3",
    text: "Bazı derslerde ek sözlü sunum önerisi anlamlı olabilir; ancak kalabalık sınıflarda zaman sınırının nasıl çözüleceği öncülü henüz desteklenmemiştir.",
    move: { kind: "critique", preservesScope: true, targetsPerson: false, targetsPremiseOrInference: true } as const,
  },
] as const).map((p) => ({ ...p, verdict: evaluateReadingMove233(p.move) }));
const fairCritiques = critiqueProbe233.filter((p) => p.verdict.ok);
{
  guard(fairCritiques.length === 1 && fairCritiques[0].key === "Y3", "yalnız Y3 adil ve hedefe yönelik eleştiri olmalı");
}

export const readingExamples233: WorkedExample[] = [
  {
    title: "Örtük köprüyü bul ve karşı örnekle sına",
    prompt: "Kurgu argüman: “Bu film festivalde büyük ödül aldı; öyleyse izleyen herkesin beğeneceği bir filmdir.” 1) Açık öncül ve sonuç nedir? 2) Sonucun zorunlu çıkması için hangi örtük öncül gerekir? 3) Ödül almış bu filmi beğenmeyen bir izleyici gösterilirse köprüye ne olur; buradan “Ödüllü hiçbir filmi kimse beğenmez.” sonucu çıkar mı?",
    strategy: "Öncülde verilen kavramla sonuçta yeni gelen kavramı yan yana yaz; aradaki köprüyü kur. Karşı örneğin yalnız evrensel kapsamı bozduğunu, karşıtını evrensel yapmadığını denetle.",
    steps: [
      {
        label: "1. Açık yapı",
        expression: "Öncül: festivalde büyük ödül aldı → Sonuç: izleyen herkes beğenir",
        explanation: "“Öyleyse” sözcüğünden önceki yargı açık dayanak, sonraki yargı sonuçtur.",
      },
      {
        label: "2. Örtük köprü",
        expression: "Festivalde büyük ödül alan her filmi izleyen herkes beğenir.",
        explanation: filmBridge233.reason,
      },
      {
        label: "3. Karşı örnek",
        expression: `Evrensel köprü bozulur · karşıt tümel çıkmaz (${yesNo(!filmOverreach233.ok)})`,
        explanation: `${filmCounter233.reason} Ödüllü hiçbir filmi kimsenin beğenmeyeceği iddiası aşırı genellemedir.`,
      },
    ],
    answer: "Açık öncül ödül alması, sonuç herkesin beğenmesidir. Örtük köprü: “Festivalde büyük ödül alan her filmi izleyen herkes beğenir.” Tek beğenmeyen izleyici bu evrensel köprüyü bozar; fakat “hiç kimse beğenmez” sonucu çıkmaz.",
    check: "Örtük köprü reddedildiğinde açık öncül (ödül alması) doğru kalmaya devam eder, ama sonuç artık zorunlu çıkmaz.",
    pitfall: "Bir evrensel köprüyü çürüten karşı örnekten, o köprünün tam tersinin evrensel olarak doğrulandığı sonucunu çıkarmak.",
  },
  {
    title: "Üç eleştiriden hangisi kapsamı korur ve öncüle yönelir?",
    prompt: `Bir yazar şu savı ileri sürüyor: “Bazı derslerde sözlü sunum, yazılı sınavın yanında ek değerlendirme aracı olarak kullanılabilir.” Aşağıdaki üç yanıttan hangisi adil ve hedefe yönelik bir eleştiridir? ${critiqueProbe233.map((p) => `${p.key}) ${p.text}`).join(" ")}`,
    strategy: "Her yanıtı üç ölçütle denetle: asıl savın kapsamı korunmuş mu, yazarın kişiliği yerine argüman mı hedef alınmış, belirli bir öncül veya çıkarım gösterilmiş mi?",
    steps: critiqueProbe233.map((p) => ({
      label: p.key,
      expression: p.verdict.ok ? "Adil ve hedefe yönelik" : `${p.verdict.line1} (${p.verdict.line2})`,
      explanation: p.verdict.reason,
    })),
    answer: `Yalnız ${fairCritiques[0].key} adil ve hedefe yönelik bir eleştiridir; Y1 asıl savın kapsamını çarpıtır, Y2 ise yazarın kişiliğine yönelir.`,
    check: "Y3 önce “bazı derslerde ek sözlü sunum” kapsamını doğru biçimde yeniden kurar, sonra uygulanabilirlikle ilgili desteklenmemiş öncüle itiraz eder.",
    pitfall: "“Bazı” ve “ek araç” sözcüklerini “bütün” ve “yalnızca” diye değiştirip asıl savı çürüttüğünü sanmak.",
  },
];

export const readingSupplement233 = {
  title: readingSection233.title,
  figureTitle: readingSection233.title,
  paragraphs: readingSection233.paragraphs,
  summary: `Okuma ve eleştiri sırası: kapsamı koru, gerekçeyi sonuçtan işlevle ayır, örtük köprüyü yazıp sına, tek olumlu örnekten tümele gitme, karşı örnekle yalnız evrensel kapsamı boz, tutarlılıkla doğruluğu ayır ve kişi yerine öncülü hedefle.`,
  appendSection: true as const,
  table: readingTable,
  examples: readingExamples233,
};

/** Beş dersin hiçbirinin theorySupplements.ts içinde mevcut eki yoktur; beşi de burada dışa aktarılır. */
export const depth233Supplements = {
  "ahlak-felsefesi": [ethicsSupplement233],
  "din-felsefesi": [religionSupplement233],
  "siyaset-felsefesi": [politicsSupplement233],
  "sanat-felsefesi": [artSupplement233],
  "felsefi-okuma-ve-yazma": [readingSupplement233],
};
