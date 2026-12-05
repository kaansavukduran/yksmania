import { txt, type Question } from "../domain/model";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";
import type { GuideSection, WorkedExample } from "./guides/types";

type TableFigure = Extract<SourceQuestionFigureSpec, { kind: "table" }>;

export const frontierEvidenceTitle = "Sınırda üç farklı iş birliği";
export const frontierEvidenceSource = "https://dokuman.osym.gov.tr/pdfdokuman/2026/YKS/TSK/yks_ayt_2026_kitapcik_kt12.pdf#page=11";

const records = [
  ["Uç liderleri", "Sınır önderleri beyliğin ileri karakollarına destek verdi."],
  ["Yerel tekfur", "Bizanslı bir tekfur, yolları güvenli tutmak için beylikle anlaştı."],
  ["Kıyı komutanları", "Başka bir beyliğin denizcilik deneyimi olan komutanları Osmanlı hizmetine girdi."],
] as const;
const effects = [
  ["Uç liderleri", "Sınır alanında iş birliği"],
  ["Tekfur", "Bazı Bizanslı yerel yöneticilerle anlaşma"],
  ["Komutanlar", "Deniz harekâtına katkı sağlayabilecek tecrübe"],
] as const;

export const frontierEvidenceQuestion = {
  id: "osmanli-kurulus-uc-aktoru-kanitlari",
  prompt: txt("Bir öğrenci, Osmanlı Beyliği’nin büyüme sürecini açıklamak için aşağıdaki üç temsili kaydı birlikte inceliyor. Üç kaydın ortak biçimde desteklediği sonuç hangisidir?"),
  options: [
    "Büyüme yalnız kıyı seferlerinde kazanılan askerî başarılarla açıklanabilir.",
    "Bütün Bizanslı yerel yöneticiler siyasi yetkilerini Osmanlı Beyliği’ne devretti.",
    "Komutanların hizmete girmesiyle Rumeli’de kesin olarak bir üs kuruldu.",
    "Beylik, farklı topluluklarla iş birliği kurdu ve yeni insan kaynaklarını bünyesine kattı.",
    "Kararları yalnız uç liderleri aldı ve diğer grupların yönetimle ilişkisi olmadı.",
  ].map(txt),
  answer: 3,
  hint: txt("Her satırda kimin ne yaptığını işaretle. Bir şıkkı seçmeden önce üç satırı da açıklayıp açıklamadığını kontrol et."),
  explanation: txt("Birlikte hareket eden uç liderleri, anlaşma yapan tekfur ve hizmete giren komutanlar üç farklı ilişkiyi gösterir. Beylik, sınır ötesindeki yöneticilerle iş birliği yapabiliyor ve başka bir beyliğin tecrübesini kendi hizmetine katabiliyordu."),
  guidance: {
    knowledge: [
      "Uç, devlet veya beyliğin sınır bölgesidir.",
      "Tekfur, bazı Bizans kale ve şehir yöneticileri için kullanılan addır.",
    ],
    strategy: "Önce her kaydın eylemini bul. Sonra üçünü de açıklayan ortak bir cümle kur.",
    steps: [
      "İlk kayıt, uç liderlerinin birlikte hareket ettiğini gösterir. İkincisi, belirli bir Bizanslı tekfurla anlaşmayı kaydeder.",
      "Üçüncü kayıt, tecrübeli komutanların hizmete girdiğini gösterir. Bir Rumeli üssünün kurulduğunu söylemek için üs hakkında ayrı kayıt gerekir.",
      "Farklı aktörlere ait üç kayıt birlikte, iş birliği ve yeni insan kaynağına dayanan bir büyüme yorumunu destekler.",
    ],
    optionReasons: [
      "Kıyı tecrübesi üçüncü satırdadır. Sınır desteği ve yerel anlaşmayı tek başına açıklayamaz.",
      "Bir yöneticinin anlaşması, bütün yöneticiler için yetki devri kanıtı sağlamaz.",
      "Denizcilik tecrübesi harekâtı kolaylaştırabilir. Üssün kurulduğu tabloda yazmıyor.",
      "Uç desteği, yerel anlaşma ve komutanların katılması bu sonucun üç ayrı dayanağıdır.",
      "Tekfurun anlaşması ve komutanların hizmete girmesi ikinci ve üçüncü satırda açıkça kayıtlıdır.",
    ],
    commonError: "Bir grubun katkısını görünce bütün büyümeyi o gruba bağlamak.",
    check: "Seçtiğin cümlenin yanına üç kaydın her birinden ayrı bir dayanak yazabiliyor musun?",
  },
  skill: "Birden fazla tarihsel aktörün katkısını ortak kanıtta birleştirme",
} satisfies Question;

export const frontierEvidenceFigures = {
  figure: {
    kind: "table",
    title: "Sınır bölgesinden üç temsili kayıt",
    alt: "Kuruluş döneminden üç temsili kayıt.",
    headers: ["Aktör", "Verilen kayıt"],
    rows: records,
  },
  hintFigure: {
    kind: "table",
    title: "Her kayıtta özne ve eylemi bul",
    alt: "Üç aktör için ayrı ayrı hangi eylemin kaydedildiği sorulur.",
    headers: ["Satır", "Eylemi bulmak için sor"],
    rows: [
      ["1", "Sınırdaki önderler ne yaptı?"],
      ["2", "Yerel yönetici kiminle, hangi amaçla ilişki kurdu?"],
      ["3", "Komutanlar nereye katıldı?"],
    ],
  },
  stepFigures: [
    {
      kind: "table",
      title: "İlk iki kaydın gösterdiği ilişkiler",
      alt: "İki satır. Uç liderlerinin desteği ve bir tekfurun anlaşması ayrı ilişkilerdir.",
      headers: ["Aktör", "Kanıtın desteklediği"],
      rows: effects.slice(0, 2),
    },
    {
      kind: "table",
      title: "Kıyı tecrübesi ile üs kaydını ayır",
      alt: "Komutanların tecrübesi verilmiştir. Bir üssün açılması için ayrı bir kayıt gerekir.",
      headers: ["İddia", "Kanıt durumu"],
      rows: [
        ["Denizcilik tecrübesi hizmete katıldı", "Üçüncü kayıt destekler."],
        ["Belirli bir Rumeli üssü açıldı", "Bir yer ve olay kaydı gerekir."],
      ],
    },
    {
      kind: "table",
      title: "Ortak sonucun üç dayanağı",
      alt: "Tablo üç ayrı aktörün iş birliği, anlaşma veya deneyim aktarımı yoluyla nasıl katkı verdiğini gösterir.",
      headers: ["Aktör", "Katkı"],
      rows: effects,
    },
  ],
} satisfies { figure: TableFigure; hintFigure: TableFigure; stepFigures: readonly TableFigure[] };

export const frontierEvidenceExample: WorkedExample = {
  title: "Bir kayıt kaybolunca sonuç değişir mi?",
  prompt: "Bir kale yöneticisiyle yol güvenliği anlaşması ve uç liderlerinin keşif desteği kayda geçmiş olsun. Başka beylikten denizcilerin katıldığı belge henüz bulunmamış. Bu iki kayıttan hangi iki ilişkiyi kurabilirsin?",
  strategy: "Belgelenen ilişkileri ayrı yaz. Üçüncü gruba ilişkin ifadeyi ancak onun hakkında veri varsa ekle.",
  steps: [
    { label: "Önderlerle ilişki", explanation: "Keşif desteği, uçta birlikte hareket edildiğini gösterir." },
    { label: "Kale yöneticisiyle ilişki", explanation: "Yol güvenliği anlaşması, bir yerel yöneticiyle uzlaşmaya örnektir." },
    { label: "Eksik kayıt", explanation: "Bu iki belge denizcilerin katılıp katılmadığını bildirmez. Bu iddia için başka kayıt ara." },
  ],
  answer: "Sınırda destek ve yerel yöneticiyle uzlaşma belgeli. Denizci katılımı bu iki belgeye dayanarak belirlenemez.",
  check: "Yazdığın her sonuç için belgenin kimden ve hangi eylemden söz ettiğini göster.",
  pitfall: "Denizci kaydı eksikken, bunu katılmadıklarının kesin kanıtı saymak.",
};

export const frontierEvidenceSection: GuideSection & { summary: string; examples: readonly WorkedExample[] } = {
  title: frontierEvidenceTitle,
  paragraphs: [
    "Kuruluş dönemini okurken önce aktörü, sonra ilişkiyi bul. Sınır önderleriyle ortak hareket etmek, bir tekfurla anlaşmak ve başka beyliğin denizcilik birikimini kazanmak üç ayrı kanıta dayanır.",
    "Bu bilgiler birlikte iş birliğinin farklı biçimlerini gösterir. Anlaşma haberini yetki devri, denizcilik deneyimini de kurulmuş bir üs olarak yorumlamak için ek belge gerekir.",
  ],
  summary: "Önderlerin desteği, yerel anlaşma ve tecrübe aktarımı üç ayrı ilişki. Her iddianın dayanağını ilgili kayıtta ara.",
  table: { layout: "table", rowHeaders: true, headers: ["Aktör", "Kayıttaki katkı"], rows: effects.map((row) => [...row]) },
  examples: [frontierEvidenceExample],
};
