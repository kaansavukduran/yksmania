import type { GuideSection, WorkedExample } from "./guides/types";

export const lampPhotometryTitle = "Lambada watt ile lümeni ayır";
export const lampPhotometryExampleTitle = "Aynı watt, farklı ışık akısı";

export const lampPhotometryCases = [
  {
    label: "Aynı elektrik gücü",
    lamps: [{ name: "Lamba A", watts: 6, lumens: 360 }, { name: "Lamba B", watts: 6, lumens: 600 }],
    detail: "İki örnek de 6 W çeker. B lambasından 240 lm daha fazla toplam ışık akısı çıkar.",
  },
  {
    label: "Aynı toplam ışık akısı",
    lamps: [{ name: "Akkor", watts: 60, lumens: 800 }, { name: "LED", watts: 8, lumens: 800 }],
    detail: "İki örnek de 800 lm verir. Bu LED örneği aynı akı için daha az elektrik gücü çeker.",
  },
] as const;

export const lampPhotometrySection: GuideSection = {
  title: lampPhotometryTitle,
  figureTitle: lampPhotometryTitle,
  paragraphs: [
    "Lambadaki W değeri çektiği elektrik gücüdür. Lümen (lm), insan gözünün duyarlılığına göre toplam ışık akısının birimidir. Farklı lambalar aynı watt değerinde aynı akıyı vermeyebilir.",
    "Çizimde önce eşit güçte iki lamba, sonra eşit akı veren iki lamba var. Gücü ve akıyı kendi birimleriyle karşılaştır. İlk ölçüler örnek değerlerdir. İkinci karşılaştırmada 8 W, 800 lm veren LED’ler için yayımlanan örnek güç aralığındadır.",
    "Bir doğrultudaki ışık şiddeti candela (cd), yüzeydeki aydınlanma lüks (lx) ile ölçülür. Toplam lümenleri eşit olan lambalar ışığı farklı yönlere dağıtabilir. Bir masadaki lüksü karşılaştırmak için ışığın yönü, uzaklık ve yüzeyin açısı da gerekir.",
  ],
  table: {
    headers: ["Etiket", "Ölçtüğü büyüklük", "Birim"],
    rows: [
      ["Güç", "Lambanın çektiği elektrik gücü", "W"],
      ["Toplam akı", "Bütün yönlere yayılan toplam ışık akısı", "lm"],
      ["Işık şiddeti", "Seçilen doğrultudaki ışık şiddeti", "cd"],
      ["Aydınlanma", "Yüzeyin birim alanına düşen ışık akısı", "lx"],
    ],
  },
};

export const lampPhotometryExample: WorkedExample = {
  title: "Eşit watt değerinde hangi lamba daha fazla toplam ışık verir?",
  prompt: "A ve B lambalarının ikisi de 6 W çekiyor. A’nın etiketi 360 lm, B’ninki 600 lm diyor. Toplam ışık akısı hangi lambada daha fazla ve fark kaç lümen?",
  strategy: "Toplam ışık akısı sorulduğu için lm değerlerini aynı ölçekle karşılaştır.",
  steps: [
    { label: "Verilenleri ayır", explanation: "Güç değerleri eşit. Işık akısı sayıları ayrı etiketlerde verilmiş." },
    { label: "Akı farkını bul", explanation: "B lambasının toplam akısı A’dan fazladır.", expression: "600 − 360 = 240 lm", figureTitle: lampPhotometryExampleTitle },
  ],
  answer: "B lambası 240 lm daha fazla toplam ışık akısı verir.",
  check: "W değerleri eşit kaldığı hâlde aynı ölçekteki lümen çubuklarının uzunluğu farklı.",
  pitfall: "Yalnız toplam lümenlerden lambaların aynı noktada oluşturacağı lüks değerini çıkaramazsın.",
};
