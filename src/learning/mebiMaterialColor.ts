import type { GuideSection, WorkedExample } from "./guides/types";

export const materialColorTitle = "Yaprak, elma, beyaz ve siyah yüzey ışığı nasıl geri verir?";
export const materialColorSolutionTitle = "Kırmızı ışıkta elma ve yaprak";
export const materialLeafTitle = "Yeşil ve kırmızı üzüm yaprağı";
export const materialAppleTitle = "Fuji elmalarının kabuk rengi";

export const sampleSurfaces = [
  { title: "Beyaz kart", reflectance: [85, 85, 85] },
  { title: "Siyah kart", reflectance: [5, 5, 5] },
  { title: "Yeşil yaprak modeli", reflectance: [9, 35, 10] },
  { title: "Kırmızı elma kabuğu modeli", reflectance: [55, 17, 11] },
] as const;
export const channelLabels = ["Kırmızı", "Yeşil", "Mavi"] as const;

export function materialReflectionAt(surfaceIndex: number, greenAndBluePower: number) {
  const surface = sampleSurfaces[surfaceIndex] ?? sampleSurfaces[0];
  const incoming = [100, greenAndBluePower, greenAndBluePower] as const;
  const reflected = incoming.map((given, i) => given * surface.reflectance[i] / 100);
  return { surface, incoming, reflected };
}

export const materialColorSection: GuideSection = {
  title: materialColorTitle,
  figureTitle: materialColorTitle,
  paragraphs: [
    "Beyaz ışıkta açık bir kart görünür ışığı geniş bir aralıkta geri yollar. Siyah kart gelen ışığın daha azını geri yollar. Renkli yaprak ve elma kabuğu bazı dalga boylarını öbürlerine göre daha çok geri yollar.",
    "Yeşil bir yaprak görünür ışığın kırmızı ve mavi bölümlerinden daha çok soğurabilir. Geri dönen ışığın içinde yeşil bölge daha belirgin kalır. Kırmızı elma kabuğunda kırmızı bileşen baskın olabilir. Yaprağın yaşı ve elmanın çeşidi bu oranları değiştirebilir.",
    "Şekildeki oranlar ışık ve yüzey seçiminin sonucunu izlemek için verilmiş örneklerdir. Her kanal tek başına izlenir. Dönüşteki güç, gelen güç ile yüzeyin geri verdiği payın çarpımıdır. Kırmızı güç 100 birimde sabit. Yeşil ve maviyi birlikte değiştirerek beyazdan yalnız kırmızı ışığa geç.",
  ],
};

export const materialLeafSection: GuideSection = {
  title: "Aynı üzüm çeşidinde farklı yaprak renkleri",
  figureTitle: materialLeafTitle,
  paragraphs: [
    "Rondo üzüm çeşidinin yazın yeşil ve sonbaharda kırmızı iki yaprağını karşılaştır. Renk farkı, göze geri ulaşan ışık bileşenlerinin farkıyla ilgilidir. Her dalga boyunda geri dönen gücü belirlemek için ayrı ölçüm gerekir.",
  ],
};

export const materialAppleSection: GuideSection = {
  title: "Elmanın kabuğunda değişen renk",
  figureTitle: materialAppleTitle,
  paragraphs: [
    "Fotoğraftaki Fuji elmalarında kırmızının kapladığı alan ve tonu değişiyor. Renk modeli tek bir kırmızı kabuğu örnek alıyor. Kabuktaki gerçek yansıtma payı örneğe göre değişir.",
  ],
};

export const materialColorExample: WorkedExample = {
  title: "Aynı kırmızı lambada yaprak ile elmayı karşılaştır",
  prompt: "Kırmızı kanal yüzeylere 100 birim güç getiriyor. Yeşil yaprak modeli kırmızı kanalın yüzde 9’unu, kırmızı elma modeli yüzde 55’ini geri veriyor. İki yüzeyden ne kadar kırmızı ışık yansır?",
  strategy: "Gelen gücü her yüzey için kendi yansıtma payıyla çarp.",
  steps: [
    { label: "Yaprak", expression: "100 × 9/100 = 9 birim", explanation: "Yeşil görünen yaprağın bu örnekte daha az miktarda kırmızı bileşen yansıttığı görülür." },
    { label: "Elma", expression: "100 × 55/100 = 55 birim", explanation: "İki yüzeye aynı kırmızı ışık ulaştı. Elma modelinden geri gelen kırmızı ışık daha fazla.", figureTitle: materialColorSolutionTitle },
  ],
  answer: "Yaprak 9 birim, elma kabuğu 55 birim kırmızı ışık yansıtır.",
  check: "Aydınlatma yalnız kırmızı. Yeşil ve mavi kanalların gelen ve dönen güçleri sıfır.",
  pitfall: "Beyaz ışıkta yeşil görünen gerçek yüzeyin kırmızı ışığı her koşulda tamamen soğurduğunu varsaymak.",
};
