import type { GuideSection, WorkedExample } from "./guides/types";
import { boardFig, type Card } from "./sectionFigures/historyFigures059Kit";
import type { FigureDef } from "./sectionFigures/figureKit";

export const ottomanFourFrontsTitle = "Dört cephenin sonuçlarını karşılaştır";
export const ottomanFourFrontsMapSource = "https://ogmmateryal.eba.gov.tr/panel/upload/pdf/rw0hf3ajmga.pdf#page=142";

const fronts = [
  {
    name: "Orta Avrupa", actors: ["Macar Krallığı", "Habsburg hanedanı"], focus: "Üs ve denge", tone: "a",
    what: "Belgrad 1521’de bir kara üssü oldu. Mohaç 1526’da Macar siyasetini değiştirdi. Viyana 1529’da kuşatıldı; şehir alınmadı. 1533 İstanbul Antlaşması’nda Avusturya arşidükü ile Osmanlı sadrazamı protokolde denk sayıldı.",
  },
  {
    name: "Doğu", actors: ["Safeviler"], focus: "Sınır ve ticaret", tone: "b",
    what: "1534’te Bağdat alındı. 1555’te Amasya’da Osmanlı ve Safeviler arasında ilk barış imzalandı. Bağdat ve Basra’da Osmanlı idaresi tanındı. Bu sonuç, her seferde girilen yerde kalındığını göstermez.",
  },
  {
    name: "Akdeniz", actors: ["Denizci güçler"], focus: "Ada ve donanma", tone: "c",
    what: "1522’de Rodos alındı. 1538 Preveze ve 1560 Cerbe deniz zaferleridir. Ada kazanımı, savaş zaferi ve deniz yollarının tümden kontrolü ayrı iddialardır.",
  },
  {
    name: "Hint Okyanusu", actors: ["Portekiz"], focus: "Ticaret yolları", tone: "warn",
    what: "Kızıldeniz ve Basra üzerinden bölgedeki ticaret yolları korumaya çalışıldı. Seferler Portekiz gücünü sınırlamayı hedefledi. Portekiz’in tümüyle çekildiği sonucu çıkmaz.",
  },
] satisfies (Pick<Card, "what" | "tone" | "name"> & { actors: string[]; focus: string })[];

export const ottomanFourFrontsFigure: FigureDef = {
  ...boardFig(
    fronts.map(({ name, actors, focus, what, tone }) => ({ name, tag: "", what: `${actors.join(" ve ")}. ${focus}. ${what}`, tone })),
    1,
    "Bir cephe seç. Coğrafyayı, rakibi, aracın işlevini ve elde edilen sonucu birlikte oku.",
    "Dört seçilebilir kart. Orta Avrupa Macar Krallığı ve Habsburg hanedanıyla üs ve denge, Doğu Safevilerle sınır ve ticaret, Akdeniz denizci güçlerle ada ve donanma, Hint Okyanusu Portekiz’le ticaret yolları.",
    "Savaş ve kuşatma askerî olaydır. Antlaşma diplomatik sonuçtur. Birinin gerçekleşmesi diğerinin sonucunu belirlemez.",
    6.6,
    0.85,
    true,
  ),
  source: { label: "OGM Tarih 10 · Kanuni dönemi haritası", url: ottomanFourFrontsMapSource },
};

const westernRecordExample: WorkedExample = {
  title: "Üs, kuşatma ve antlaşmayı ayrı kaydet",
  scopeNote: "Kaynakla ilişkili özgün örnek",
  prompt: "Belgrad’ın alınması kara harekâtına bir üs sağladı. Viyana kuşatması şehrin alınmasıyla sonuçlanmadı. 1533’te İstanbul Antlaşması imzalandı. Bu üç kayıt bir devletin bölgedeki etkisi hakkında neyi gösterir?",
  strategy: "Önce her kaydın olay türünü belirle. Sonra sınırlarıyla birlikte ortak sonucu söyle.",
  steps: [
    { label: "Üssü bul", explanation: "Belgrad bir fetih ve sonraki kara seferleri için bir hareket noktasıdır." },
    { label: "Kuşatmanın sonucunu oku", explanation: "Viyana kuşatıldı ama alınmadı. İlk kazanım her sonraki hedefi garanti etmedi.", figureTitle: ottomanFourFrontsTitle },
    { label: "Antlaşmayı ayrı değerlendir", explanation: "1533 düzenlemesi diplomatik üstünlüğü gösterir. Bir antlaşma, önceki kuşatmanın sonucunu değiştirmez." },
  ],
  answer: "Askerî ve diplomatik etki vardı. Viyana’nın alınamaması bu etkinin sınırını gösterir.",
  check: "Benzer bir soruda türe karar vermek için metindeki “aldı”, “kuşattı” ve “antlaşma imzalandı” eylemlerine bak.",
  pitfall: "Bir kazanımdan sonraki bütün hedeflerin birer fetih sayılması.",
};

export const ottomanFourFrontsSupplement = {
  title: "Dünya gücü ne demek? Önce ölçeği kur",
  figureTitle: ottomanFourFrontsTitle,
  paragraphs: [
    "Bir bölgeyi okurken o bölgedeki asıl rakibi ve kullanılan aracı belirle. Kara üssü ordunun geçişini ve ikmalini kolaylaştırır. Bir ada deniz yollarına erişimi etkiler. Antlaşma ise güç ilişkisini diplomasiyle düzenler.",
  ],
  summary: "Cepheyi, rakibi, araç ve sonucu birlikte karşılaştır. Benzer bir terim farklı bölgelerde farklı işlev taşıyabilir.",
  table: {
    headers: ["Cephe", "Rakip", "Temel iz", "Sonuç"],
    rows: fronts.map(({ name, actors, focus, what }) => [name, actors.join(" ve "), focus, what]),
    rowHeaders: true,
    layout: "table",
  } satisfies NonNullable<GuideSection["table"]>,
  examples: [westernRecordExample],
};
