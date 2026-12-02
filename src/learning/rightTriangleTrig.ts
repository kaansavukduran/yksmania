import { ang, dim, poly, right, v, type FigureDef } from "./sectionFigures/figureKit";

export const componentTitle = "Eğik uzunluğu iki dik bileşene ayır";
export const ratioRepairTitle = "Tanjantta doğru paydayı seç";

const length = 8;
const exactComponents: Readonly<Record<number, readonly [string, string]>> = {
  30: ["4√3", "4"],
  45: ["4√2", "4√2"],
  60: ["4", "4√3"],
};

export const componentFigure: FigureDef = {
  caption: "Açı değiştikçe eğik kenar 8 birim kalır. Yatay ve düşey uzunlukları karşılaştır.",
  alt: "Dik üçgenin açısı solda yatay kenarla ölçülür. Eğik kenar 8 birimdir. Sağdaki dikme düşey bileşeni, taban yatay bileşeni gösterir.",
  param: { label: "Yatayla yapılan açı", min: 30, max: 60, step: 15, init: 60, unit: "°" },
  steps: ["Verileni çiz", "Bileşenleri ölç", "Pisagor ile kontrol et"],
  draw: (angle, step) => {
    const radians = angle * Math.PI / 180;
    const [horizontal, vertical] = exactComponents[angle];
    const origin = v(0, 0);
    const foot = v(length * Math.cos(radians), 0);
    const tip = v(foot[0], length * Math.sin(radians));
    const horizontalSquare = Math.round(foot[0] ** 2);
    const verticalSquare = Math.round(tip[1] ** 2);
    return {
      els: [
        poly([origin, foot, tip], { fill: "a" }),
        right(foot, origin, tip),
        ang(origin, foot, tip, `${angle}°`, { tone: "a" }),
        dim(origin, tip, "8 br", foot),
        dim(origin, foot, step === 0 ? "yatay" : `${horizontal} br`, tip),
        dim(foot, tip, step === 0 ? "düşey" : `${vertical} br`, origin),
      ],
      readout: [
        step === 0 ? "Açının komşusu yatay, karşısı düşey kenardır. İkisini 8 birimden bul."
          : `Yatay: 8 · cos ${angle}° = ${horizontal} br. Düşey: 8 · sin ${angle}° = ${vertical} br.`,
        ...(step === 2 ? [`Kareler toplamı ${horizontalSquare} + ${verticalSquare} = 64 = 8².`] : []),
      ],
    };
  },
};

export const ratioRepairFigure: FigureDef = {
  caption: "Açıyı işaretle ve tanjant ile kosinüsün paydalarını çizimde karşılaştır.",
  alt: "Sol köşedeki θ açısının karşısı 7, komşu dik kenarı 24, eğik kenarı 25 birim olan dik üçgen. Dik açı sağ alt köşededir.",
  steps: ["Üç kenarı tanı", "Tanjantı onar", "Kosinüsle karşılaştır"],
  draw: (_value, step) => {
    const origin = v(0, 0), foot = v(24, 0), tip = v(24, 7);
    return {
      els: [
        poly([origin, foot, tip], { fill: "a" }),
        right(foot, origin, tip),
        ang(origin, foot, tip, "θ", { tone: "a" }),
        dim(foot, tip, "7", origin, "c"),
        dim(origin, foot, "24", tip, "a"),
        dim(origin, tip, "25", foot, "b"),
      ],
      readout: [
        ["θ’ya göre karşı kenar 7, komşu dik kenar 24 ve hipotenüs 25 birim.",
          "Tanjant karşı dik kenarı komşu dik kenara böler. tan θ = 7/24.",
          "Kosinüs komşu dik kenarı hipotenüse böler. cos θ = 24/25. 7/25 ise sin θ’dır."][step],
      ],
    };
  },
};

export const componentSupplement = {
  title: componentTitle,
  figureTitle: componentTitle,
  appendSection: true as const,
  paragraphs: [
    "Eğik bir çizgiyi yataya izdüşür ve ucundan bir dikme indir. Eğik çizgi hipotenüstür. Açı yataydan ölçüldüğünde yatay parça komşu dik kenar, düşey parça karşı dik kenardır.",
    "Kosinüs komşu dik kenarın, sinüs karşı dik kenarın hipotenüse oranıdır. Bu oranları hipotenüsle çarptığında iki uzunluğu birimle bulursun. Sonucu iki dik kenarın karelerini toplayarak denetle.",
  ],
  summary: "Açı yatayla ölçülüyorsa yatay bileşen uzunluk · cos θ, düşey bileşen uzunluk · sin θ. 8 birim ve 60° için yatay 4, düşey 4√3 birim.",
  examples: [{
    title: "Sekiz birimlik çizginin iki bileşeni",
    prompt: "Bir doğru parçası 8 birim uzunluğunda ve yatayla 60° yapıyor. Yatay ve düşey bileşenlerinin uzunluğu nedir?",
    strategy: "Açıyı yatay kenarın yanında işaretle. Komşu ve karşı dik kenarı ayır.",
    steps: [
      { label: "Yatay uzunluğu bul", expression: "8 · cos 60° = 8 · 1/2 = 4", explanation: "Yatay parça 60°’nin komşu dik kenarıdır.", figureTitle: componentTitle },
      { label: "Düşey uzunluğu bul", expression: "8 · sin 60° = 8 · √3/2 = 4√3", explanation: "Dikme 60°’nin karşı dik kenarıdır.", figureTitle: componentTitle },
      { label: "Hipotenüsü denetle", expression: "4² + (4√3)² = 16 + 48 = 64", explanation: "Kareler toplamı 8² olduğundan bileşenler verilen eğik uzunluğu oluşturur." },
    ],
    answer: "Yatay 4 birim, düşey 4√3 birim.",
    check: "60° açısı 45°’den büyük. Bu çizimde düşey kenar yataydan uzun olmalı.",
    pitfall: "Açı yataydan ölçülürken sinüs ve kosinüsün yerini değiştirme.",
  }],
};

export const ratioRepairSupplement = {
  title: ratioRepairTitle,
  figureTitle: ratioRepairTitle,
  appendSection: true as const,
  paragraphs: [
    "Oran yazmadan önce seçtiğin açıyı işaretle. Tanjant iki dik kenarı karşılaştırır. Payda, açının yanındaki dik kenardır. Hipotenüsün de açıya değmesi onu komşu dik kenar yapmaz.",
    "Kosinüste pay komşu dik kenar, payda hipotenüstür. Karşı dik kenarı hipotenüse bölersen sinüs bulursun.",
  ],
  summary: "7–24–25 üçgeninde 7’nin karşısındaki θ için tan θ = 7/24, cos θ = 24/25 ve sin θ = 7/25.",
  examples: [{
    title: "7/25 hangi orana ait?",
    prompt: "7–24–25 dik üçgeninde θ, 7 birimlik kenarın karşısında. Bir öğrenci tan θ = 7/25 yazıyor. İlk yanlışını bul ve cos θ’yi hesapla.",
    strategy: "Önce hipotenüsü tanı. Sonra θ’ya göre iki dik kenarın adını koy.",
    steps: [
      { label: "Üç uzunluğun rolü", expression: "7² + 24² = 25²", explanation: "25 hipotenüs, 7 karşı ve 24 komşu dik kenardır.", figureTitle: ratioRepairTitle },
      { label: "Tanjantı düzelt", expression: "tan θ = 7/24", explanation: "Pay doğru. Paydadaki hipotenüsü komşu dik kenarla değiştir.", figureTitle: ratioRepairTitle },
      { label: "Kosinüsü yaz", expression: "cos θ = 24/25", explanation: "Kosinüste komşu dik kenar, hipotenüse bölünür. İlk oran 7/25 bu üçgende sinüstür." },
    ],
    answer: "Tanjantın paydası 24 olmalı. cos θ = 24/25.",
    check: "sin θ / cos θ = (7/25) / (24/25) = 7/24.",
    pitfall: "Açıya değen iki kenardan hangisinin dik kenar olduğunu kontrol et.",
  }, {
    title: "Aynı karşı kenarla iki farklı oran",
    prompt: "5–12–13 dik üçgeninde θ, 5 birimlik kenarın karşısında. sin θ = __/13 ve tan θ = __/__ ifadelerini tamamla.",
    strategy: "İki oranda pay aynı karşı dik kenar. Paydaları şekle bakarak ayır.",
    steps: [
      { label: "Verilenleri işaretle", explanation: "13 hipotenüstür. θ’nın karşısı 5, komşu dik kenarı 12 birimdir.", figureTitle: "Dik yolda eğim ve uzunluk" },
      { label: "Sinüsün paydasını seç", expression: "sin θ = 5/13", explanation: "Karşı dik kenarı hipotenüse böl." },
      { label: "Tanjantın paydasını seç", expression: "tan θ = 5/12", explanation: "Karşı dik kenarı komşu dik kenara böl." },
    ],
    answer: "sin θ = 5/13 ve tan θ = 5/12.",
    check: "cos θ = 12/13. (5/13) / (12/13) = 5/12.",
    pitfall: "Her iki oranın paydasına da 13 yazma.",
  }],
};
