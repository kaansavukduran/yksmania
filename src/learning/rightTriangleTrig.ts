import { ang, dim, poly, right, v, type FigureDef } from "./sectionFigures/figureKit";

export const componentTitle = "Eğik uzunluğu iki dik bileşene ayır";
export const ratioRepairTitle = "Tanjantta doğru paydayı seç";
export const ratioGivensTitle = "5–12–13 üçgeninin üç kenarı";
export const ladderTitle = "Merdivenin boyu sabit, açısı değişiyor";

function componentModel(length: number, unit: string, caption: string, alt: string): FigureDef {
  const half = length / 2;
  const exactComponents: Readonly<Record<number, readonly [string, string]>> = {
    30: [`${half}√3`, `${half}`],
    45: [`${half}√2`, `${half}√2`],
    60: [`${half}`, `${half}√3`],
  };
  return {
    caption,
    alt,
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
          dim(origin, tip, `${length} ${unit}`, foot),
          dim(origin, foot, step === 0 ? "yatay" : `${horizontal} ${unit}`, tip),
          dim(foot, tip, step === 0 ? "düşey" : `${vertical} ${unit}`, origin),
        ],
        readout: [
          step === 0 ? `Açının komşusu yatay, karşısı düşey kenardır. İkisini ${length} ${unit === "br" ? "birim" : "metre"}den bul.`
            : `Yatay: ${length} · cos ${angle}° = ${horizontal} ${unit}. Düşey: ${length} · sin ${angle}° = ${vertical} ${unit}.`,
          ...(step === 2 ? [`Kareler toplamı ${horizontalSquare} + ${verticalSquare} = ${length ** 2} = ${length}².`] : []),
        ],
      };
    },
  };
}

export const componentFigure = componentModel(8, "br",
  "Açı değiştikçe eğik kenar 8 birim kalır. Yatay ve düşey uzunlukları karşılaştır.",
  "Dik üçgenin açısı solda yatay kenarla ölçülür. Eğik kenar 8 birimdir. Sağdaki dikme düşey bileşeni, taban yatay bileşeni gösterir.",
);

export const ladderFigure = componentModel(10, "m",
  "On metrelik merdiveni önce 30°, ardından 60° konumuna getir.",
  "Merdiven 10 metre uzunluğunda. Soldaki açı zeminle ölçülür. Sağa doğru yatay uzaklık ve uçtaki düşey yükseklik bir dik üçgen oluşturur.",
);

export const ratioGivensFigure: FigureDef = {
  caption: "Örnekte üç uzunluk sabit. θ’ya göre iki dik kenarın hangisi karşıda, hangisi komşu, işaretle.",
  alt: "Soldaki teta açısının karşısındaki dik kenar 5, komşu dik kenar 12 ve hipotenüs 13 birim.",
  draw: () => {
    const origin = v(0, 0);
    const foot = v(12, 0);
    const tip = v(12, 5);
    return {
      els: [
        poly([origin, foot, tip], { fill: "a" }),
        right(foot, origin, tip),
        ang(origin, foot, tip, "θ", { tone: "a", r: 42 }),
        dim(foot, tip, "5", origin, "c"),
        dim(origin, foot, "12", tip, "a"),
        dim(origin, tip, "13", foot, "b"),
      ],
      readout: ["Karşı dik kenar 5, komşu dik kenar 12, hipotenüs 13 birim."],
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
      { label: "Verilenleri işaretle", explanation: "13 hipotenüstür. θ’nın karşısı 5, komşu dik kenarı 12 birimdir.", figureTitle: ratioGivensTitle },
      { label: "Sinüsün paydasını seç", expression: "sin θ = 5/13", explanation: "Karşı dik kenarı hipotenüse böl." },
      { label: "Tanjantın paydasını seç", expression: "tan θ = 5/12", explanation: "Karşı dik kenarı komşu dik kenara böl." },
    ],
    answer: "sin θ = 5/13 ve tan θ = 5/12.",
    check: "cos θ = 12/13. (5/13) / (12/13) = 5/12.",
    pitfall: "Her iki oranın paydasına da 13 yazma.",
  }],
};

export const ladderSupplement = {
  title: ladderTitle,
  figureTitle: ladderTitle,
  appendSection: true as const,
  paragraphs: [
    "On metrelik merdivenin alt ucundan düşey duvara olan uzaklık açının komşusudur. Üst ucun zeminden yüksekliği açının karşısıdır. Açı değişince merdiven aynı kalır, iki dik kenar değişir.",
  ],
  summary: "10 m merdivende 30° için yatay uzaklık 5√3 m, yükseklik 5 m. 60° için yatay uzaklık 5 m, yükseklik 5√3 m.",
  examples: [{
    title: "Merdiveni 30° ve 60° konumlarında karşılaştır",
    prompt: "10 m uzunluğundaki bir merdiven zeminle önce 30°, sonra 60° açı yapıyor. Her durumda yatay uzaklık ve düşey yükseklik nedir?",
    strategy: "Açı zeminde olduğundan yükseklik sinüsle, yatay uzaklık kosinüsle bulunur.",
    steps: [
      { label: "30° için iki uzunluk", expression: "10 · sin 30° = 5 m; 10 · cos 30° = 5√3 m", explanation: "Küçük açı ile zeminden yükselme yatay uzaklıktan kısadır.", figureTitle: ladderTitle },
      { label: "60° için iki uzunluk", expression: "10 · sin 60° = 5√3 m; 10 · cos 60° = 5 m", explanation: "Tümler açılara geçince komşu ve karşı uzunlukların değerleri yer değiştirir.", figureTitle: ladderTitle },
      { label: "Eğik uzunluğu denetle", expression: "5² + (5√3)² = 25 + 75 = 100 = 10²", explanation: "Her durumda kareler toplamı aynı merdiven uzunluğunu verir." },
    ],
    answer: "30° için yatay 5√3 m, düşey 5 m. 60° için yatay 5 m, düşey 5√3 m.",
    check: "Dikleşen merdivenin üst ucu yükselirken tabanı duvara yaklaşır.",
    pitfall: "Açı zeminle ölçülüyor. Yüksekliği kosinüsle çarpmadan önce karşı kenarı işaretle.",
  }],
};
