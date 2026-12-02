import type { RecallEntry, WorkedExample } from "./guides/types";

export const buoyancySourceReviewTitle = "Kaldırmada önce koşulu seç";
export const buoyancyPracticeGroup = "Kaldırma kuvveti alıştırmaları";
export const buoyancyRepairGroup = "Kaldırma kuvvetinde hata onarımı";

const practice: [string, string][] = [
  ["4 L kapalı kutu tatlı suda tamamen batık. Su için 1 kg/L, g = 10 m/s². Kaldırma kaç newton?", "40 N. Tam batık olduğundan 4 L’nin tamamı suyun yerini alır. Yer değiştiren su 4 kg."],
  ["1,5 kg cisim özkütlesi 1 kg/L olan suda dış destek almadan yüzüyor. Batan hacim kaç litre?", "1,5 L. Serbest yüzmede kaldırma, ağırlığa eşittir. Denge için 1,5 kg su yer değiştirmeli. Toplam hacim verilmediği için dışta kalan pay bilinmiyor."],
  ["Havada 48 N, suda dengedeki üst dinamometrede 33 N ölçülüyor. Su 1 kg/L, g = 10 m/s². Fk ile batan hacim nedir?", "Havanın kaldırması ihmal edilirse Fk = 48 − 33 = 15 N. Yer değiştiren su 1,5 kg, batan hacim 1,5 L."],
  ["Ağırlığı 4 N olan 1 L blok suda tam batık ve alt ipe bağlı. Su 1 kg/L, g = 10 m/s². İp hangi yöne kaç newton çeker?", "Su 10 N yukarı kaldırır. Ağırlık 4 N aşağı. Denge için alt ip 10 − 4 = 6 N aşağı çeker."],
  ["Dış destek almadan yüzen blok daha yoğun bir sıvıda yine yüzüyor. Ağırlık, kaldırma ve batan hacim nasıl değişir?", "Ağırlık aynı. Denge nedeniyle kaldırma aynı. Daha yoğun sıvı daha küçük hacimde aynı ağırlığa erişir, batan hacim azalır."],
  ["2 L cisim yoğunluğu 1000 ve 1200 kg/m³ olan sıvılarda ayrı ayrı tam batık. g = 10 m/s². İki kaldırma kaç newton?", "20 N ve 24 N. Her ikisinde batık hacim 0,002 m³. Burada hacim sabit olduğundan daha yoğun sıvı daha çok kaldırır."],
  ["Aynı sıvıda iki cisim sırasıyla 2 ve 3 L yer değiştiriyor. Birincinin kaldırmasının ikinciye oranı nedir?", "2/3. Her kuvvette aynı sıvı özkütlesi ve aynı g çarpanı bulunduğundan sadeleşir."],
  ["Tekneden 1 kg ve 0,2 L metal özkütlesi 1 kg/L olan suya düşüp batıyor. Tank taşmıyorsa seviye ne olur?", "Yük teknedeyken tekne 1 L ek su yer değiştirir. Metal batınca kendi 0,2 L hacmi kadar yer değiştirir. Toplam 0,8 L azalır, seviye düşer."],
  ["Prizmanın üst yüzeyi 0,1 m, alt yüzeyi 0,4 m derinde. Yatay alan 0,02 m². Su 1000 kg/m³ ve g = 10 m/s². Suyun düşey net kuvveti kaç N?", "Yüzey farkı 0,3 m, yer değiştiren hacim 0,02 · 0,3 = 0,006 m³. Suyun net kuvveti 60 N yukarı."],
  ["Tam batık cisim homojen suda 1 m derine itildi. Kaldırma iki katına çıkar mı?", "Hayır. Cisim sabit hacimliyse aynı hacmi yerinden eder. Üst ve alt basınç birlikte artarken fark aynı kalır."],
];
const repair: [string, string][] = [
  ["0,5 kg cisim her iki sıvıda serbest yüzüyor. ‘Daha yoğun sıvıda kaldırma artar’ düşüncesini düzelt.", "Serbest yüzmede iki kuvvet dengededir. g = 10 m/s² ise ağırlık ve kaldırma 5 N kalır. Yoğunluk artışını daha küçük yer değiştiren hacim dengeler."],
  ["0,9 kg blok 900 ve 1200 kg/m³ sıvılarda serbest yüzüyor. Hangi hacimleri yerinden eder?", "0,9 kg / 900 kg/m³ = 0,001 m³ = 1 L. Diğeri 0,00075 m³ = 0,75 L. Her iki durumda kaldırma 9 N."],
  ["Tam batık blokta ağırlık 2 N ve kaldırma 8 N. Denge için ‘üstten 6 N’ önerisi nerede bozuluyor?", "Üst ip, zaten büyük olan kaldırma kuvvetiyle aynı yönde çeker. Denge için 6 N aşağı uygulanmalı."],
  ["Kaldırma 11 N, ağırlık 4 N. Alttaki ip ne kadar çeker? Cisim ip kesildikten sonra yüzdüğünde kaldırma kaç N?", "Denge için 11 − 4 = 7 N aşağı. İp kesilip son serbest yüzme dengesi kurulduğunda kaldırma ağırlığa eşit 4 N olur."],
];
export const buoyancySourceReview: RecallEntry[] = [
  ...practice.map(([prompt, answer]) => ({ prompt, answer, group: buoyancyPracticeGroup })),
  ...repair.map(([prompt, answer]) => ({ prompt, answer, group: buoyancyRepairGroup })),
];

const sourceExamples: WorkedExample[] = [
  {
    title: "Tam batık kutunun yer değiştirdiği su",
    scopeNote: "Ek pratik",
    prompt: "2 L kapalı kutu tatlı suda tamamen batırılıyor. Su 1 kg/L ve g = 10 m/s². Kaldırma kuvveti kaç newton?",
    strategy: "Cismin su içindeki hacmini bul. Suya ait yoğunluğu kullan.",
    steps: [
      { label: "Batık hacmi ayır", explanation: "Kutu tamamen suyun içinde ve su almıyor. Su için sürgüyü %100’e getir. Batık ve taşan hacim 2 L.", figureTitle: "Arşimet: yer değiştiren sıvının ağırlığı" },
      { label: "Yer değiştiren suyu tart", expression: "1 kg/L · 2 L = 2 kg", explanation: "Yer değiştiren su 2 kg. Kutunun kütlesine gerek yok." },
      { label: "Kaldırmayı hesapla", expression: "2 · 10 = 20 N", explanation: "Yer değiştiren suyun ağırlığı, yukarı kaldırma kuvvetinin büyüklüğü." },
    ],
    answer: "20 N yukarı.",
    check: "SI birimleriyle 2 L = 0,002 m³. 1000 · 10 · 0,002 = 20 N aynı sonucu verir.",
    pitfall: "2 L’yi 2 m³ almak sonucu bin kat büyütür.",
  },
  {
    title: "Yüzen bloğun toplam hacmi ile batan hacmi",
    scopeNote: "Ek pratik",
    prompt: "0,6 kg kütleli, 1 L hacimli türdeş blok suda serbest yüzüyor. Su 1 kg/L ve g = 10 m/s². Kaldırmayı ve batan hacmi bul.",
    strategy: "Dengeyi kullan. Kaldırma ağırlığa eşit.",
    steps: [
      { label: "Ağırlıktan başla", expression: "0,6 · 10 = 6 N", explanation: "İp veya dış kuvvet olmadığı için Fk = G = 6 N." },
      { label: "Suyun kütlesini bul", expression: "6 / 10 = 0,6 kg", explanation: "6 N taşıyan suyun kütlesi 0,6 kg." },
      { label: "Suyun hacmine geç", expression: "0,6 / 1 = 0,6 L", explanation: "Batan hacim 0,6 L. Şekil 600 kg/m³ için toplam hacmin yüzde 60’ının su içinde kaldığını gösterir.", figureTitle: "Serbest yüzmede önce Fk=G yaz" },
    ],
    answer: "Kaldırma 6 N, batan hacim 0,6 L.",
    check: "ρc = 0,6 kg/L ve ρs = 1 kg/L. Batan oran 0,6/1 = 0,6.",
    pitfall: "Serbest yüzen bloğun toplam 1 L hacmini yanlışlıkla 1 L batan hacim sayma.",
  },
  {
    title: "Serbest yüzmede iki hesap yolu",
    scopeNote: "Ek pratik",
    prompt: "Türdeş 0,75 kg ve 1 L blok suda yüzüyor. Su 1 kg/L. Hacmi kuvvet dengesi ve yoğunluk oranıyla ayrı hesapla.",
    strategy: "Aynı serbest dengeyi önce iki kuvvetle, sonra iki yoğunlukla ifade et.",
    steps: [
      { label: "Kuvvet dengesi", expression: "G = Fk = 7,5 N", explanation: "g = 10 m/s² alınırsa yer değiştiren suyun kütlesi 0,75 kg ve hacmi 0,75 L." },
      { label: "Yoğunluk oranı", expression: "0,75 / 1 = 0,75", explanation: "Cisim yoğunluğu 0,75 kg/L. Cisim yoğunluğunu suya böl, 1 L’nin bu payını al." },
      { label: "Koşulu denetle", explanation: "Serbest yüzme ve türdeş blok için iki yol aynı sonucu verir. El bloğu suya bastırırsa ek kuvvet gerekir." },
    ],
    answer: "0,75 L batar.",
    check: "Batık hacim toplam 1 L’den az. Dış kuvvet kullanılmadı.",
    pitfall: "Şematik su çizgisinin yüksekliğini cetvelle ölçüp oran yerine kullanma.",
  },
];

export const buoyancySourceReviewSupplement = {
  title: buoyancySourceReviewTitle,
  appendSection: true as const,
  paragraphs: ["Kuvveti yazmadan önce cismin nasıl tutulduğunu söyle. Denge, kısmi batma, tamamen batma ve bir kaptan taşma farklı hesaplar gerektirir.", "Aşağıdaki kısa alıştırmalarda önce koşulu ve verilen birimleri söyle. Yanıtı açınca sıvının özkütlesiyle cismin özkütlesini ayrı kontrol et."],
  summary: "Serbest yüzüyorsa Fk = G. Tam batıkta bütün hacmi kullan. Destek veya ip varsa yönünü ve bütün düşey kuvvetleri yaz. Taşmada ilk ve son hacmi karşılaştır.",
  table: {
    layout: "table" as const,
    headers: ["Verilen koşul", "İlk işlem", "Kontrol"],
    rows: [
      ["Serbest yüzme", "Fk = G", "Düşeyde dış kuvvet yok."],
      ["Tam batma", "Fk = ρs · g · Vb", "Hacim sabit. Litreyi m³ cinsine çevir."],
      ["Dinamometre veya ip", "Kuvvetleri yönlerine göre topla.", "Üstten ip yukarı, alttan ip aşağı."],
      ["Aynı alanlı üst ve alt yüzey", "Fk = (palt − püst) · A", "Karşılıklı yan yüzeylerde yatay kuvvetler dengelenir."],
      ["Tekne ve taşırma", "Yer değiştiren ilk ve son hacimleri ayrı yaz.", "Teknedeki yükün kütlesi ile su içindeki hacmi farklı bilgiler."],
    ],
  },
  examples: sourceExamples,
  recall: buoyancySourceReview,
};
