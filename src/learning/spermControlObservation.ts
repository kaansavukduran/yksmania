import type { GuideSection } from "./guides/types";

export const spermMicrographTitle = "Mikroskopta sperm başını ve kuyruğunu bul";
export const hormonePathTitle = "Testiste iki uyarı ve iki geri bildirim";

const hormonalControl: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Haberci", "Kaynak → hedef", "Etkisi"],
  rows: [
    ["GnRH", "Hipotalamus → ön hipofiz", "LH ve FSH salgısının düzenlenmesi"],
    ["LH", "Ön hipofiz → Leydig hücreleri", "Testosteron yapımının uyarılması"],
    ["FSH", "Ön hipofiz → Sertoli hücreleri", "Sperm gelişiminin desteklenmesi"],
    ["Testosteron", "Leydig hücreleri → testisteki hedefler, hipotalamus ve ön hipofiz", "Testiste yerel destek ve üst uyarının sınırlandırılması"],
    ["İnhibin B", "Sertoli hücreleri → ön hipofiz", "Özellikle FSH salgısının sınırlandırılması"],
  ],
};

export const spermControlSupplements = [
  { title: "Spermin baş, orta bölüm ve kuyruğu", figureTitle: "Spermin baş, orta bölüm ve kuyruğu", paragraphs: [] },
  { title: "GnRH iki ön hipofiz kolunu başlatır", figureTitle: "GnRH iki ön hipofiz kolunu başlatır", paragraphs: [] },
  { title: "İki negatif geri bildirimi ayır", figureTitle: "İki negatif geri bildirimi ayır", paragraphs: [] },
  {
    title: spermMicrographTitle, figureTitle: spermMicrographTitle, appendSection: true as const,
    paragraphs: [
      "Taramalı elektron mikroskobu görüntüsünde önce oval başı ve ona bağlı ince kuyruğu izle. Sol alttaki çizgi 22 µm’ye (0,022 mm) karşılık gelir. Ekranda görseli büyüttüğünde ölçek çizgisi de aynı oranda büyür.",
      "Baş haploit çekirdeği, ön ucunda ise akrozomu taşır. Orta bölümde mitokondriler bulunur. Kuyruğun mikrotübüllü yapısı hareketin gerçekleşmesine katkı verir. Fotoğrafın bu ölçeğinde organelleri tek tek seçmeye çalışma. Yapıların yerini ders çiziminden izle.",
    ],
    summary: "Görüntüde baş ve kuyruk izlenebilir. Organellerin yerini şemadan oku ve görüntü ölçeğini koru.",
  },
  {
    title: hormonePathTitle, appendSection: true as const, table: hormonalControl,
    paragraphs: [
      "Hipotalamus ön hipofize GnRH sinyali gönderir. Ön hipofizden çıkan LH ve FSH, testiste farklı hücrelere ulaşır. Hormon oklarının yönünü her basamakta kaynaktan hedefe doğru izle.",
      "Geri bildirim başlangıçtaki uyarıyı sınırlar. Testosteron artışı hipotalamus ve ön hipofizdeki üst sinyalleri azaltmaya katkı verir. Sertoli hücrelerinden salgılanan inhibin B özellikle ön hipofizin FSH üretimini sınırlar. Tüpçükte farklılaşma ile epididimiste sonraki olgunlaşma farklı olaylardır.",
    ],
    summary: "LH ile Leydig’i, FSH ile Sertoli’yi eşleştir. Testosteron ve inhibin B’nin geri dönüş hedeflerini ayrı izle.",
  },
];
