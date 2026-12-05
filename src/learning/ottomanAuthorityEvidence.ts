import type { GuideSection, WorkedExample } from "./guides/types";
import { txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

export const troopRecruitmentFigureTitle = "Devşirme ve Acemi Ocağı: seçimden eğitime";
export const troopRecruitmentSection = {
  title: troopRecruitmentFigureTitle,
  figureTitle: troopRecruitmentFigureTitle,
  paragraphs: ["Şemada önce kişinin nereden seçildiğini, sonra hazırlık kurumunu ve son olarak görev yerini bul."],
  summary: "İki adımda kişi kaynağını karşılaştır. Acemi Ocağını hazırlık, Yeniçeri Ocağını görev yeri olarak oku.",
};

export const ottomanAuthorityTitle = "Gelir ve bağlılıkla merkezî denetim";
export const ottomanAuthorityOfficial = "https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_ayt_2024_kitapcik_ts85k.pdf#page=10";
export const ottomanAuthorityKey = "https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_ayt_2024_kitapcik_ts85k.pdf#page=49";

const examples = [
  {
    label: "Tımar",
    chain: ["Devletin kaydı", "Dirlik geliri", "Taşra hizmeti"],
    detail: "Devlet, kayıtlı gelirin kullanımını hizmete bağlar. Bu düzenle belirli geliri toplama hakkı verilir. Toprağın özel mülkiyeti devredilmez.",
  },
  {
    label: "Kapıkulu",
    chain: ["Merkez hazinesi", "Ulufe", "Merkeze bağlı asker"],
    detail: "Ulufe, merkez hazinesinden verilen maaştır. Kapıkulu düzeninde merkezden ödeme ve doğrudan bağlılık düzenli bir kuvvet oluşturur.",
  },
  {
    label: "İskân",
    chain: ["Planlı yerleşim", "Yerleşen haneler", "Yönetim ve üretim"],
    detail: "Merkez yeni fetih bölgelerinde yerleşimi düzenleyebilir. Bu kayıt, hareket eden veya bölgeye yerleşen haneleri gösterir.",
  },
];

export const ottomanAuthorityFigure: FigureDef = {
  caption: "Her adımda kaydı, işleyişi ve sonucu sırayla oku. Aynı amaca hizmet eden uygulamaların işleyişi değişebilir.",
  alt: "Üç adım tımar, Kapıkulu ve iskân için ayrı akışlar gösterir. Her akışta üç etiket dikey olarak birleştirilir.",
  source: { label: "2024 AYT TDE–SB1 · 29. soru", url: ottomanAuthorityOfficial },
  steps: examples.map(({ label }) => label),
  draw: (_, step) => {
    const selected = examples[step];
    return {
      els: [
        ...selected.chain.map((item, index) => txt(v(5.4, 5.1 - index * 2), item, "c", { bold: true })),
        vec(v(5.4, 4.68), v(5.4, 3.51), { tone: "a" }),
        vec(v(5.4, 2.68), v(5.4, 1.51), { tone: "a" }),
        txt(v(0.0, 5.7), " ", "c"), txt(v(10.8, 0.4), " ", "c"),
      ],
      readout: [selected.detail],
    };
  },
};

export const ottomanAuthorityExample: WorkedExample = {
  title: "İki atlı birliğin gelir ve bağlılığını karşılaştır",
  prompt: "Bir atlı birliğe merkez hazinesi düzenli ödeme yapıyor. İkinci atlı görevli, taşradaki kayıtlı bir bölgede belirli vergi gelirinden yararlanıyor ve cebelü yetiştiriyor. İki kayıtta devletin denetimi nasıl kuruluyor?",
  strategy: "Her kayıtta önce paranın kaynağını, sonra görevin kime ve hangi koşulla bağlı olduğunu bul.",
  steps: [
    { label: "Merkez ödemesi", explanation: "Ulufe merkezden gelir. Kapıkulu süvarisinin merkezle ilişkisini gösterir.", figureTitle: ottomanAuthorityTitle },
    { label: "Taşra geliri", explanation: "Dirlik geliri taşrada belirli göreve karşılık ayrılır. Cebelü, tımarlı sipahinin hizmeti kapsamında yetiştirdiği atlı askerdir.", figureTitle: ottomanAuthorityTitle },
    { label: "Ayrımı yap", explanation: "İki birlik atlı olabilir. İlk kayıtta ayırt edici kanıt merkez hazinesi, ikinci kayıtta kayda bağlı dirlik geliri ve cebelü yetiştirme görevidir." },
  ],
  answer: "İlk kayıt Kapıkulu süvarisini, ikinci kayıt tımarlı sipahiyi destekler. Merkez birincide maaşı, ikincide gelir ve hizmet bağını düzenler.",
  check: "Atlı sözcüğünü çıkarıp sadece gelir ve görev ayrıntılarıyla birliğin türünü bulabiliyor musun?",
  pitfall: "Her atlı birliği tımarlı saymak veya dirlik gelirini toprağın satılabilen mülkiyetiyle karıştırmak.",
};

export const ottomanAuthoritySection: GuideSection & { summary: string; examples: readonly WorkedExample[] } = {
  title: ottomanAuthorityTitle,
  figureTitle: ottomanAuthorityTitle,
  paragraphs: [
    "Merkezî otorite, devletin karar, gelir ve görevler üzerinde düzenleme yapabilmesidir. Bir tarih sorusunda devletin hangi kaydı tuttuğunu, kime hangi geliri verdiğini ve hangi hizmeti istediğini ayrı bul.",
    "Tımarda belirli vergilerin kullanım hakkı hizmete bağlıdır. Kapıkulu’nda maaş ve bağlılık doğrudan merkezle ilişkilidir. İskânda ise devlet nüfusun bir bölgeye yerleşmesini düzenler.",
  ],
  summary: "Tımar taşrada kayıtlı gelir ve hizmeti, Kapıkulu merkezden maaşı ve bağlılığı, iskân planlı yerleşimi düzenler.",
  table: {
    headers: ["Uygulama", "Aranacak kanıt"],
    rows: examples.map(({ label, chain }) => [label, chain.join(" → ")]),
    layout: "table",
    rowHeaders: true,
  },
  examples: [ottomanAuthorityExample],
};

export const timarServiceTitle = "Vergi gelirinden cebelüye ve üretime";
export const timarServiceSource = "https://ogmmateryal.eba.gov.tr/panel/upload/files/pzkck2hrdnn.pdf#page=2";

export const timarDutyExample: WorkedExample = {
  title: "Defterdeki vergi ile karşılıksız işi karşılaştır",
  prompt: "Bir görevli, deftere işlenmiş köy vergisini hizmet karşılığında topluyor. Sonra köylülerden kanunda yazmayan ek bir işi ücretsiz yapmalarını istiyor. Hangi talep yetki sınırını aşar ve bu sınırı kim denetler?",
  strategy: "Önce belgede tanınan gelir yetkisini bul. Sonra her talebi köylünün kanuni yükümlülükleriyle karşılaştır.",
  steps: [
    { label: "Vergi kaydını oku", explanation: "Tahrir, bölgenin gelirlerini belirlemek için yapılan resmî kayıttır. Kayıt, hangi gelirlerin tahsise esas alındığını açıklar.", figureTitle: timarServiceTitle },
    { label: "Talebi ayır", explanation: "Belirlenen vergiyi toplamak yetki kapsamındadır. Kanuni yükümlülük dışındaki karşılıksız iş de vergiye eklenmiş sayılmaz." },
    { label: "Denetimi bul", explanation: "Kadı, sipahiyle köylünün kanunnamelerde belirlenen hak ve yükümlülüklerine ilişkin denetimi yapar." },
  ],
  answer: "Kanunda yazmayan karşılıksız iş yetkiyi aşar. Kadı, gelir ve yükümlülük sınırının uygulanmasını denetler.",
  check: "Verginin tahsil edilmesi ile toprağın mülkiyetinin devredilmesini ayrı ayrı açıklayabilir misin?",
  pitfall: "Vergi toplama yetkisini köylüden yeni bir yükümlülük isteme hakkı saymak.",
};

export const timarServiceSection: GuideSection & { summary: string; examples: readonly WorkedExample[] } = {
  title: timarServiceTitle,
  figureTitle: timarServiceTitle,
  paragraphs: [
    "Tahrir, bölgeye ait vergi gelirlerinin resmî kayda geçirilmesidir. Tımar düzeninde önce gelirler belirlenir. Sonra bunların bir bölümü askerî ve idari hizmetler karşılığında tahsis edilir.",
    "Köylü toprağı işler ve kanunda belirlenen vergiyi öder. Sipahi belirli geliri tahsil eder ve hizmet yükümlülüklerini yerine getirir. Kadı bu ilişkide tarafların kanuni sınırlarına uyulmasını denetler.",
  ],
  summary: "Gelirler tahrirle kaydedilir, hizmet için tahsis edilir. Kadı sipahi ile köylünün kanuni hak ve görevlerini denetler.",
  table: {
    headers: ["Basamak", "Düzenlenen iş", "Sonuç"],
    rows: [
      ["Tahrir ve tahsis", "Bölgenin gelirleri kaydedilir. Belirli gelir hizmete ayrılır.", "Vergi kaydı ile askerî veya idari görev birbirine bağlanır."],
      ["Hizmet karşılığı", "Sipahi tahsis edilmiş geliri kullanır.", "Taşradaki bazı hizmetler yerel gelirle karşılanır."],
      ["Sefer", "Sipahi, yükümlülüğüne göre yetiştirdiği cebelülerle sefere katılır.", "Eyalet atlı kuvveti hazırlanır."],
      ["Barış zamanı", "Üretim ve tahsil sürer. Kadı kanuni görev sınırlarını denetler.", "Keyfî ek vergi ve kanuni görev dışı karşılıksız çalışma önlenmeye çalışılır."],
    ],
    layout: "table",
    rowHeaders: true,
  },
  examples: [timarDutyExample],
};
