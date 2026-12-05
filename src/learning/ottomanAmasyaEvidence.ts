import type { GuideSection, WorkedExample } from "./guides/types";

export const ottomanAmasyaTitle = "Kanuni’nin doğu siyaseti: harekâttan Amasya’ya";
export const ottomanAmasyaSource = "https://islamansiklopedisi.org.tr/amasya-antlasmasi";
export const ottomanTabrizSource = "https://islamansiklopedisi.org.tr/tebriz";

const recognitionRows = [
  ["1534 ve 1548", "Tebriz’e askerî giriş", "Osmanlı ordusu iki kez şehre girdi, kısa süre sonra çekildi."],
  ["1555", "Amasya Antlaşması", "Bağdat ve Basra’da Osmanlı idaresi tanındı. Tebriz Safevi idaresinde kaldı."],
  ["1585", "Tebriz’in alınması", "III. Murad devri. Osmanlı idaresi kuruldu. Safevi ordusu şehri 1603’te geri aldı."],
];

const comparisonExample: WorkedExample = {
  title: "Bir ordu şehre girmişse kayıtta ne aranır?",
  scopeNote: "Kaynakla ilişkili özgün örnek",
  prompt: "Bir kayıtta ordunun Tebriz’e girip kısa süre sonra çekildiği, başka bir kayıtta Bağdat ve Basra’da Osmanlı yönetiminin tanındığı yazıyor. Bu iki kayda ayrı başlıklar ver.",
  strategy: "Önce eylemi bul. Sonra hangi yerde ne kadar ve ne tür yetki anlatıldığını söyle.",
  steps: [
    { label: "Birinci kaydın süresine bak", explanation: "Tebriz’e girişten sonra çekilme var. Kayıt geçici askerî harekâtı gösterir." },
    { label: "İkinci kaydın alanını bul", explanation: "Tanınan hâkimiyet Bağdat ve Basra ile ilgili. Amasya, önceki harekâtı diplomatik düzenlemeden ayırmamızı sağlar.", figureTitle: ottomanAmasyaTitle },
    { label: "Yeni idareyi kendi yılına koy", explanation: "1585 Tebriz kaydı daha sonraki bir savaşa aittir. O yılda kurulan idareyi 1555’e taşıyamayız." },
  ],
  answer: "Tebriz kaydı geçici askerî harekâtı, Bağdat ve Basra kaydı diplomatik tanınmayı gösterir.",
  check: "Hangi cümle ordunun çekildiğini, hangi cümle yerleşik idarenin tanındığını gösteriyor?",
  pitfall: "Bir şehre girilen tarih ile o şehirde yönetim kurulan tarihi özdeşleştirmek.",
};

export const ottomanAmasyaSupplement = {
  title: ottomanAmasyaTitle,
  figureTitle: ottomanAmasyaTitle,
  paragraphs: [
    "Amasya Antlaşması’yla Bağdat ve Basra’da Osmanlı idaresi tanındı. Tebriz’e 1534 ve 1548’de geçici olarak girildi. Tebriz’de sonraki Osmanlı idaresi başka bir savaşta, 1585’te başladı. Haritada hareket okuna, tabloda ise yönetimin durumuna bak.",
  ],
  summary: "Tebriz’e geçici giriş ile Bağdat ve Basra’daki hâkimiyetin tanınmasını ayır. Tebriz’de 1585’teki yönetim değişikliği sonraki savaşa aittir.",
  table: {
    headers: ["Yıl", "Kayıt", "Sonuç"],
    rows: recognitionRows,
    rowHeaders: true,
    layout: "table",
  } satisfies NonNullable<GuideSection["table"]>,
  examples: [comparisonExample],
};
