export const populationBalanceTitle = "Birey bilançosunu dört akışla kur";
export const penguinSpacingTitle = "Penguenlerin en yakın komşularına bak";
export const pineSpacingTitle = "Çamların aralığını ve dikim sıralarını gözle";
export const daisySpacingTitle = "Çayırdaki papatyaların konumunu incele";
export const cactusSpacingTitle = "Kaktüsleri aynı büyüklükte alanlarda karşılaştır";

export const populationFieldSupplements = [
  { title: populationBalanceTitle, figureTitle: populationBalanceTitle, paragraphs: [] },
  {
    title: penguinSpacingTitle,
    figureTitle: penguinSpacingTitle,
    appendSection: true as const,
    paragraphs: ["Fotoğraftaki kral penguenlerini tek tek, yakın komşularıyla birlikte incele. Bir üreme alanında komşu bireyler birbirlerine benzer uzaklıkta durabilir. Birden çok küçük bölgede komşu mesafelerini ölçerek bu düzenin bütün kolonide ne kadar sürdüğünü araştır."],
    summary: "Bireylerin düzenli aralıklarla durması, uzaktan görünen koloninin sınırına bakılarak belirlenmez.",
  },
  {
    title: pineSpacingTitle,
    figureTitle: pineSpacingTitle,
    appendSection: true as const,
    paragraphs: ["Gövde sıralarını görünce aralıkların neden düzenli olduğunu sor. Bu fotoğraftaki çamlar bir dikim alanındadır. Doğal bir popülasyonda kaynak rekabeti benzer bir aralık oluşturabilir. Gözlenen düzen, oluşma nedenini tek başına açıklamaz."],
    summary: "Dikim ve doğal rekabet benzer bir düzenli örüntü oluşturabilir.",
  },
  {
    title: daisySpacingTitle,
    figureTitle: daisySpacingTitle,
    appendSection: true as const,
    paragraphs: ["Bazı papatyalar birbirine yakın, bazıları daha uzakta görünüyor. Çiçek başı sayısı her zaman birey sayısı değildir. Rastgele dağılımı sınamak için bireyleri aynı ölçekte bir haritaya geçir ve konumların birbirinden bağımsız olup olmadığını incele."],
    summary: "Düzensiz görünen tek fotoğraf, bağımsız konum şartını sınamak için yeterli değildir.",
  },
  {
    title: cactusSpacingTitle,
    figureTitle: cactusSpacingTitle,
    appendSection: true as const,
    paragraphs: ["Arizona’daki uzun saguaro kaktüslerini küçük bitkilerden ayır. Kareler arasında toprak, su ve gölge değişiyorsa kaktüs noktaları aynı olasılıkla dağılmayabilir. Önce aynı türü ve gözlem ölçeğini belirle. Sonra çok sayıda eşit alan seç."],
    summary: "Bir türün dağılımı her arazi ve ölçekte aynı biçimde olmayabilir.",
  },
];
