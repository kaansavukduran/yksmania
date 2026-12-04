import type { WorkedExample } from "./guides/types";

export const wettingAngleTitle = "Aynı damlanın üç temas açısı";
export const wettingSolutionTitle = "Temas açısı büyürken taban küçülür";
export const woodDropsTitle = "Ahşap yüzeyinde ayrı su damlaları";
export const tapDropsTitle = "Musluğun altında asılı damla";
export const insectDewTitle = "Bir böceğin üzerindeki çiy damlaları";

export const wettingAngles = [50, 90, 130] as const;
export const dropVolume = 12;

export function sphericalDrop(angle: number) {
  const radians = angle * Math.PI / 180;
  const cosine = Math.cos(radians);
  const radius = Math.cbrt(3 * dropVolume / (Math.PI * (1 - cosine) ** 2 * (2 + cosine)));
  return { radius, baseRadius: radius * Math.sin(radians), height: radius * (1 - cosine), centerHeight: -radius * cosine };
}

const wettingExample: WorkedExample = {
  title: "Hangi yüzeyde aynı su damlası daha çok yayılır?",
  prompt: "Aynı hacimde iki küçük su damlası, düzgün iki yüzey üzerinde. Damla içinden ölçülen temas açıları 50° ve 130°. İdeal küresel başlık modelinde hangi damlanın tabanı daha geniş?",
  strategy: "Açıyı damlanın içinden ölç. İki damlada hacim aynı. Şekildeki yatay temas uzunluklarını karşılaştır.",
  steps: [
    { label: "İki açıyı yorumla", expression: "50° < 90° < 130°", explanation: "50° dik açıdan küçük, 130° dik açıdan büyüktür." },
    { label: "Yayılmayı karşılaştır", expression: "50° → daha geniş taban", explanation: "Aynı küçük hacimde 130° damlası daha yüksek ve daha dar tabanlı kalır.", figureTitle: wettingSolutionTitle },
  ],
  answer: "50° olan damlanın temas tabanı daha geniştir.",
  check: "Şekilde iki damla aynı hacimli ve uzunluklar aynı ölçekten çizilmiş.",
  pitfall: "Dıştaki bütünler açıyı temas açısı sanmak veya geniş tabanı daha çok su sanmak.",
};

export const wettingAngleSupplement = {
  title: wettingAngleTitle,
  figureTitle: wettingAngleTitle,
  paragraphs: [
    "Su damlası katıya temas ederken katı, su ve hava aynı çizgide buluşur. Yüzeyin damlayla yaptığı temas açısını sıvının içinden ölç. Küçük açı daha çok yayılmaya, büyük açı daha yuvarlak bir damlaya karşılık gelir.",
    "Model üç durumda da 12 mm³ su kullanır ve yerçekiminin damlayı belirgin biçimde ezmediği küçük bir örnek düşünür. Gerçek yüzeyin pürüzü, kaplaması ve kirlenmesi açıyı etkiler. Fotoğraflardaki açılar bu ideal modelde kullanılan sayılar olarak ölçülmüş değildir.",
  ],
  summary: "Temas açısını sıvının içinden oku. Küçük açı yayılmayı, büyük açı daha dar teması gösterir.",
  appendSection: true as const,
  examples: [wettingExample],
};

export const wettingObservationSupplements = [
  {
    title: woodDropsTitle,
    figureTitle: woodDropsTitle,
    paragraphs: ["Ahşap üzerinde küçük, birbirinden ayrılmış damlalar görülüyor. Bu görüntüde damlalar bütün yüzeye yayılmamış. Ahşabın işlemi ya da kaplaması bilinmeden aynı görünümü bütün ahşap yüzeyler için bekleme."],
    summary: "Gözlenen bu ahşap yüzeyde damlalar ayrı kalır.",
    appendSection: true as const,
  },
  {
    title: tapDropsTitle,
    figureTitle: tapDropsTitle,
    paragraphs: ["Fotoğrafta musluğa temas eden damlalar ile musluğun ucundan ayrılmış damlalar birlikte görülüyor. Temas varken su, metal yüzeye tutunabilir. Damla büyürken ağırlığı da artar ve uygun koşullarda damla ayrılır."],
    summary: "Musluğa değen ve ayrılan damlaları aynı fotoğrafta ayırt et.",
    appendSection: true as const,
  },
  {
    title: insectDewTitle,
    figureTitle: insectDewTitle,
    paragraphs: ["Fotoğrafta otun altında asılı bir sineğin gövdesinde ve otun yüzeyinde çiy tanecikleri görülüyor. Birbirinden ayrı su damlaları iki yüzeye de temas ediyor. Fotoğraf, yüzeylerin kimyasal yapısını ya da temas açısını sayısal olarak vermez."],
    summary: "Ot ve böcek yüzeyi üzerindeki yuvarlak damlalar, suyun iki yüzeye de temas ettiğini gösterir.",
    appendSection: true as const,
  },
];
