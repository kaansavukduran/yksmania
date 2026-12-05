import type { WorkedExample } from "./guides/types";
import type { FigureDef } from "./sectionFigures/figureKit";
import { stepsFig } from "./sectionFigures/historyFigures059Kit";

export const ottomanTradePrivilegeTitle = "Kapitülasyon dosyasında üç ayrı kayıt";
export const ottomanTradePrivilegeSource = "https://ogmmateryal.eba.gov.tr/panel/upload/pdf/rw0hf3ajmga.pdf#page=149";

export const ottomanTradePrivilegeFigure: FigureDef = {
  ...stepsFig({
    items: [
      { s: "1517 · Yenileme", what: "Mısır alındıktan sonra Memlûkler döneminden kalan ticaret ayrıcalıkları yenilendi.", tone: "b" },
      { s: "1535 · Taslak", what: "Fransa ile yeni bir düzenleme görüşüldü. OGM’nin aktardığı kayıtta metin imzalanmadan kaldı.", tone: "warn" },
      { s: "1569 · Düzenleme", what: "Fransa’ya Venedik örneğine göre yeni bir imtiyaz verildi. Bu kayıt bir önceki taslaktan ayrıdır.", tone: "a" },
    ],
    caption: "Fransa’yla yapılan düzenlemeleri tarihe ve belge türüne göre ayır. Daha önceki hakların yenilenmesi, imzasız taslak ve yeni bir imtiyaz farklı kayıtlardır. Her adımda tarih kadar belgenin durumunu da oku.",
    alt: "Üç belge aşaması. 1517 önceki ayrıcalıkların yenilenmesi. 1535 imzasız taslak. 1569 yeni imtiyaz.",
    foot: "Gümrük geliri ve diplomatik ortaklık dönemin iki amacıdır. Sonraki ekonomik etkiler ayrıca incelenir.",
    w: 7.6,
    largeLabels: true,
  }),
  source: { label: "OGM Tarih 10 · Kapitülasyon kayıtları", url: ottomanTradePrivilegeSource },
};

export const ottomanTradePrivilegeExample = {
  title: "İmzasız taslağı arşivde ayır",
  scopeNote: "Kurmaca arşiv örneği",
  prompt: "Arşivde iki not buldun. 1535 dosyasında imzasız bir anlaşma taslağı var. 1569 dosyasında yeni imtiyazın verildiği belirtilmiş. Hangi kayıt yeni imtiyazın yürürlüğe konduğuna dayanak olur?",
  strategy: "Tarihi ve belgenin neyi doğruladığını yan yana oku.",
  steps: [
    { label: "Taslağı tanı", explanation: "1535 dosyası görüşmelerde metin hazırlandığını gösterir. İmza ve yürürlük bilgisi vermez." },
    { label: "Verilen imtiyazı ayır", explanation: "1569 dosyası yeni imtiyazın verildiğini söylüyor. Tarih, farklı bir düzenlemenin tarihidir.", figureTitle: ottomanTradePrivilegeTitle },
    { label: "Daha eski kayıtla karıştırma", explanation: "1517’deki yenileme, Memlûk döneminden gelen haklarla ilgilidir. İncelediğin iki belgenin türünü değiştirmez." },
  ],
  answer: "1569 kaydı yeni imtiyazın verildiğine dayanak olur. 1535 kaydı görüşmelerin taslağını gösterir.",
  check: "Bir metnin varlığından yürürlük sonucuna ulaşmak için uygulamayı gösteren bir kayıt ara.",
  pitfall: "Eski hakları yenileme, imzasız görüşme ve yeni imtiyaz tarihini tek işlem saymak.",
} satisfies WorkedExample;

export const ottomanTradePrivilegeSupplement = {
  title: "Kapitülasyonlar ve değişen ticaret dünyası",
  figureTitle: ottomanTradePrivilegeTitle,
  paragraphs: [
    "OGM Tarih 10, 1517’de önceki ayrıcalıkların yenilendiğini anlatır. Aynı kitap 1535 için Halil İnalcık’ın imzasız taslak ayrımını aktarır. 1569’da ise Fransa’ya Venedik örneğiyle yeni bir imtiyaz tanındığını belirtir. İki tarihin aynı olayı anlattığını varsaymadan belgenin türünü oku.",
  ],
  summary: "1517 yenileme, 1535 imzasız taslak, 1569 yeni imtiyaz. Sınav metni bir belge verirse ilk iş o belgenin neyi kanıtladığını bul.",
  examples: [ottomanTradePrivilegeExample],
};
