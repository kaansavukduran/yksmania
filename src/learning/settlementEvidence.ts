import { txt, type Question } from "../domain/model";
import type { WorkedExample } from "./guides/types";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type TableFigure = Extract<SourceQuestionFigureSpec, { kind: "table" }>;
export const settlementPolicyTitle = "İskânı ve uzlaşma siyasetini kanıttan ayır";
export const settlementPolicySource = "https://ogmmateryal.eba.gov.tr/panel/upload/pdf/rw0hf3ajmga.pdf#page=61";

const policyRecords = [
  ["Sicil A", "Mevcut köy halkının geçmiş vergi borcunun bir bölümü bağışlandı."],
  ["Sicil B", "Köy halkının can ve mal güvenliğine ilişkin başvurularını incelemek için görevli atandı."],
] as const;
export const settlementEvidenceQuestion = {
  id: "osmanli-kurulus-iskan-yerlesme-kaniti",
  prompt: txt("Tabloda bir Rumeli köyüyle ilgili iki temsilî kayıt var. Bu köye ayrıca iskân uygulandığını göstermek için hangi yeni bilgi doğrudan kanıt olur?"),
  options: [
    "Pazar vergisinin yeniden hesaplandığına ilişkin bir defter",
    "Köy ile sancak merkezi arasındaki yolun onarım kaydı",
    "Başka bir bölgeden getirilen hanelerin boş arazilere yerleştirildiğini gösteren liste",
    "Köyün bulunduğu kazaya başka bir kadı atanması",
    "Köy halkının güvenlik başvurularına ait yeni bir yazışma",
  ].map(txt),
  answer: 2,
  hint: txt("Bir kaydın kimle ilgili olduğunu ve o kişilerin durumunda neyi değiştirdiğini ayrı sütunlara yaz. Yeni bilgi olarak bir yerleştirme kaydı ara."),
  explanation: txt("İskân için nüfusun yeni bir yere yerleştirildiğini gösteren kayıt gerekir. Hanelerin nereden geldiğini ve köyde nereye yerleştirildiğini gösteren liste bunu doğrudan destekler."),
  guidance: {
    knowledge: [
      "İskân, insanları veya haneleri bir yere yerleştirmektir.",
      "İstimâlet, yerel halkın güvenini ve bağlılığını güçlendirmek için izlenen uzlaştırıcı siyasettir.",
    ],
    strategy: "Her belgedeki aktörü ve eylemi ayır. Sorunun istediği nüfus hareketini ayrıca gösteren belgeyi seç.",
    steps: [
      "A ve B, mevcut köy halkını ilgilendirir. Borç kolaylığı mali bir önlem, güvenlik başvurularını incelemek idari bir adımdır.",
      "Yeni hanelerin gelişini ve yerleşim yerini kaydeden liste, mevcut halkla ilişki bilgisinin yanına nüfus hareketini ekler.",
    ],
    optionReasons: [
      "Vergi hesabı ekonomik düzenlemeyi gösterir. Hane yerleştirmesi için ayrı kayıt gerekir.",
      "Yol onarımı ulaşım imkânını gösterir. Hanelerin taşınıp taşınmadığını açıklamaz.",
      "Hem hanelerin geldiği yer hem de yeni yerleşim yeri kaydedilmiştir.",
      "Görevli değişikliği idari bir olaydır. Hane hareketi için ayrıca veri gerekir.",
      "Bir güvenlik yazışması mevcut halkın durumuyla ilgilidir. Yeni yerleşim bilgisi sağlamaz.",
    ],
    commonError: "Vergi kolaylığı görülünce hanelerin mutlaka başka bölgeden getirildiğini varsaymak.",
    check: "Seçtiğin belgede ‘hangi haneler, nereden geldi, nereye yerleşti?’ sorularının yanıtını ara.",
  },
  skill: "İskân ve istimâlet için verilen kanıtın kapsamını ayırma",
} satisfies Question;

export const settlementEvidenceFigures = {
  figure: {
    kind: "table", title: "Rumeli köyünde iki sicil kaydı",
    alt: "İki sütunlu kayıt tablosu. A mevcut köy halkının borcuyla, B mevcut köy halkının güvenlik başvurularıyla ilgilidir.",
    headers: ["Belge", "Verilen bilgi"],
    rows: policyRecords,
  },
  hintFigure: {
    kind: "table", title: "Kayıtta aktörü ve eylemi işaretle",
    alt: "Kayıt okuma soruları. Aktör için kimin değişiklik yaşadığı, eylem için hangi işlemin yapıldığı sorulur.",
    headers: ["Kayıt alanı", "Denetim sorusu"],
    rows: [
      ["Aktör", "Bu kayıt hangi kişilere ya da hanelere ilişkin?"],
      ["Eylem", "Bu kişilerin durumunda hangi değişiklik kaydedilmiş?"],
    ],
  },
  stepFigures: [
    {
      kind: "table", title: "İki kaydın kanıt sınırı",
      alt: "A vergi borcuna ilişkin işlem gösteriyor. B mevcut halkın güvenlik başvurularını inceliyor.",
      headers: ["Belge", "Doğrudan gösterdiği"],
      rows: [
        ["Sicil A", "Mevcut halkın borcunun bir bölümü bağışlandı."],
        ["Sicil B", "Mevcut halkın güvenlik başvurularını inceleyen görevli var."],
      ],
    },
    {
      kind: "table", title: "İskâna doğrudan kanıt olan yeni kayıt",
      alt: "Yeni kayıt, başka bölgeden gelen hanelerin köyde boş arazilere yerleştirildiğini gösterir.",
      headers: ["Yeni veri", "Desteklediği sonuç"],
      rows: [
        ["Gelen haneler ve yerleştirildikleri alan", "Köye iskân uygulandı."],
      ],
    },
  ],
} satisfies { figure: TableFigure; hintFigure: TableFigure; stepFigures: readonly TableFigure[] };

export const settlementPolicyExample: WorkedExample = {
  title: "Aynı köy hakkında yeni bir kayıt bulunursa",
  prompt: "Bir köyde kalan ailelerin başvuruları dinlenmiş ve güvenlikleri korunmuştur. Sonra başka bir kayıt, yirmi hanenin yakındaki köylerden boş araziye yerleştirildiğini gösteriyor. Her kayıt hangi tür yönetim uygulamasını destekler?",
  strategy: "Mevcut halkla ilişkiyi gösteren kanıt ile yeni hanelerin hareketini gösteren kanıtı bağımsız ele al.",
  steps: [
    { label: "Güvenlik kaydı", explanation: "Mevcut halkın güvenini kazanmaya dönük uygulama istimâletle uyumludur." },
    { label: "Yerleştirme kaydı", explanation: "Yeni hanelerin belirli araziye yerleştirilmesi iskân için doğrudan kanıttır." },
    { label: "Birlikte okuma", explanation: "İki ifade aynı köyde iki farklı uygulamanın kayda geçtiğini gösterir." },
  ],
  answer: "İlk kayıt istimâletle uyumludur. İkinci kayıt iskânı gösterir.",
  check: "İlk belge güvenliği, ikinci belge nüfus hareketini anlatır. İkisini ayrı gerekçeyle adlandır.",
  pitfall: "İki siyasetin aynı yere uygulanabileceğini gözden kaçırıp birini seçince ötekinin imkânsız olduğunu varsaymak.",
};
