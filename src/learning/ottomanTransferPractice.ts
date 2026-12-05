import type { GuideSection, WorkedExample } from "./guides/types";
import type { FigureDef, Tone } from "./sectionFigures/figureKit";
import { stepsFig } from "./sectionFigures/historyFigures059Kit";

export const ottomanTransferPracticeTitle = "Aynı kanıtı yeni bir kayıtta ara";
export const ottomanTransferPracticeSource = "https://ogmmateryal.eba.gov.tr/panel/upload/pdf/rw0hf3ajmga.pdf#page=103";

const rehearsal = [
  {
    s: "Not açık",
    what: "Kişi, kurum ve işi eşleştir. Eşleşmeyi hangi eylemden bulduğunu söyle.",
    check: "Kişi, kurum ve işi bir gerekçeyle gösterebiliyorum.",
    tone: "b",
  },
  {
    s: "Tek ipucu",
    what: "Yalnız eylemden yola çık. Örneğin bir görevli görüş mü verdi, karar mı yazdı?",
    check: "Ayırıcı eylemi seçip hangi kayda bakacağımı söyleyebiliyorum.",
    tone: "c",
  },
  {
    s: "Not kapalı",
    what: "Karışık soruları tek başına çöz. Her seçim için metindeki bir dayanağı yaz.",
    check: "Seçtiğim yanıtın yanında metinden bir dayanak verebiliyorum.",
    tone: "a",
  },
  {
    s: "Yeni kayıt",
    what: "Bir mahalle veya vakıf metni aç. Yapım, gelir ve amacı ayrı kanıtlarla denetle.",
    check: "Yeni metinde yöntemi kullanıp kanıtın nerede bittiğini gösterebiliyorum.",
    tone: "b",
  },
  {
    s: "Onarım",
    what: "İlk hatanın nedenini bul. Çözümü kapat ve aynı ayrımı yeni bir soruda yap.",
    check: "Yeni soruda gerekçeyi kendi cümlemle yeniden kurabiliyorum.",
    tone: "warn",
  },
] satisfies { s: string; what: string; check: string; tone: Tone }[];

export const ottomanTransferPracticeFigure: FigureDef = {
  ...stepsFig({
    items: rehearsal,
    caption: "Her adımda aynı ayrımı daha az yardımla dene.",
    alt: "Beş aşama, yukarıdan aşağıya Not açık, Tek ipucu, Not kapalı, Yeni kayıt, Onarım. Seçili kutunun çerçevesi vurgulanır.",
    foot: "Bir yanıt verdiğinde dayanağını kendi cümlenle söyle.",
    w: 5.2,
    largeLabels: true,
  }),
  source: { label: "OGM Tarih 10 · Kurumların işleri", url: ottomanTransferPracticeSource },
};

export const ottomanTransferPracticeExample: WorkedExample = {
  title: "Kitap odasına ayrılan gelir",
  scopeNote: "Kurmaca aktarım örneği",
  prompt: "Bir mahalle kaydında iki kitapçı dükkânının kirası, bir odadaki kitapların bakımına ayrılmış. Aynı çevrede bir hamam da var. Hamamın geliri hakkında ne söyleyebilirsin?",
  strategy: "Her gelir için geldiği yer ile ayrıldığı işi kayıtta ayrı ayrı bul.",
  steps: [
    { label: "Açık kaydı bul", explanation: "Dükkân kirası kitaplara ayrılmış. Kaynak ve amaç kayıtta birlikte veriliyor." },
    { label: "Yeni iddiayı sına", explanation: "Hamam yakın. Metin hamamdan gelen bir geliri yazmıyor.", figureTitle: ottomanTransferPracticeTitle },
    { label: "Sınırı söyle", explanation: "Hamamın bu gideri ödediğini çıkarmak için ayrı bir tahsis kaydı gerekir." },
  ],
  answer: "Kitapların bakımına ayrılan dükkân kirası belgeli. Hamam geliriyle ilgili bilgi açıkta kalıyor.",
  check: "Hamamın geliri için bir tahsis cümlesi eklense, yalnız bu gelir hakkındaki çıkarım nasıl değişirdi?",
  pitfall: "Yakın duran iki yapının aynı gelirle çalıştığını sanmak.",
};

export const ottomanTransferPracticeSection: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: ottomanTransferPracticeTitle,
  figureTitle: ottomanTransferPracticeTitle,
  paragraphs: ["İlk ayrımı notla yapabilirsin. Sonra ipucunu azalt ve bir başka kayıtta aynı gerekçeyi kendi cümlenle kur."],
  summary: "Kurum, görev ve belgeyi ayrı oku. Yöntemi yeni bir metinde yeniden kullan.",
  appendSection: true,
  table: {
    headers: ["Çalışma", "Kendimi nasıl sınarım?"],
    rows: rehearsal.map(({ s, check }) => [s, check]),
    rowHeaders: true,
    layout: "table",
  },
  examples: [ottomanTransferPracticeExample],
};
