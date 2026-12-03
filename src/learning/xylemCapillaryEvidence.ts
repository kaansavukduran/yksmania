export const leafEdgeDropsTitle = "Aslanpençesinde yaprak kenarı damlaları";
export const capillaryRiseTitle = "Üç boruda kılcal yükselmeyi karşılaştır";
export const rootPressureStepsTitle = "İyondan kök basıncına üç adım";

export const tubeRadii = [0.25, 0.5, 1] as const;
const waterAt20C = { surfaceTension: 0.07274, density: 998.2 };
const gravity = 9.81;

export function capillaryHeightCm(radiusMm: number, angleDegrees: number) {
  const angleRadians = angleDegrees * Math.PI / 180;
  const radiusMetres = radiusMm / 1000;
  const heightMetres = 2 * waterAt20C.surfaceTension * Math.cos(angleRadians) /
    (waterAt20C.density * gravity * radiusMetres);
  return Math.abs(heightMetres) < 1e-12 ? 0 : heightMetres * 100;
}

export const rootPressureSteps = [
  { title: "İyon yükleme", detail: "Canlı kök hücreleri, uygun koşullarda iyonların ksileme yüklenmesine katkı verir." },
  { title: "Su girişi", detail: "Çözünen iyonlar ksilemin su potansiyelini düşürebilir. Su, geçirgen bir sınırdan düşük su potansiyeline doğru geçer." },
  { title: "Pozitif basınç", detail: "Ksileme su girişi sürerken ve terleme düşükken bazı bitkilerde pozitif kök basıncı gelişebilir. Sıvı açık iletim yolunda yukarı hareket edebilir." },
];

export const xylemCapillarySupplements = [
  {
    title: rootPressureStepsTitle, figureTitle: rootPressureStepsTitle, appendSection: true as const,
    paragraphs: [
      "Kök basıncı, ksilem içindeki sıvının pozitif basıncıdır. Kök canlı hücreleriyle iyon yüklenmesi ve su potansiyeli farkı suyun girişine katkı verir. Suyun hücreden geçişinde osmoz etkili olabilir. Ksilem borusu içinde su ve iyonların uzun mesafe hareketi basınç farkıyla gerçekleşen kütlesel akıştır.",
      "Bazı otsu bitkilerde terleme düşükken kök basıncı ölçülebilir. Yükseltinin tamamını tek başına bu basınçla açıklamak doğru olmaz. Yapraklardan gerçekleşen terleme, kesintisiz ksilem su sütununda çekim oluşmasına katkı verir.",
    ],
    summary: "Canlı kök hücreleri iyon yüklenmesine katkı verir. Su girişi ksilemde pozitif basınç oluşturabilir. Basınç farkı sıvıyı boru boyunca hareket ettirebilir.",
  },
  {
    title: leafEdgeDropsTitle, figureTitle: leafEdgeDropsTitle, appendSection: true as const,
    paragraphs: [
      "Aslanpençesi yaprağında küçük damlalar kenardaki dişlere dizilmiş. Hidatot, yaprak ucu veya kenarı yakınında ksilem sıvısının çıkabileceği bir yapıdır. Gutasyonda bu noktalardan sıvı çıkar. Terlemede su buharı, çiğde ise havadan yaprağa yoğunlaşan sıvı söz konusudur.",
      "Bu fotoğraftaki dizilim gutasyonla uyumludur. Damlaların içeriği ve çekimden önceki yağış ölçülmediği için yalnız bu kare gerçek çıkış yolunu kesinleştirmez.",
    ],
    summary: "Kenar dişlerindeki damlaları yaprak yüzeyindeki gelişigüzel damlalardan gözle ayır. Gutasyonun çıkış yapısı hidatottur.",
  },
  {
    title: capillaryRiseTitle, figureTitle: capillaryRiseTitle, appendSection: true as const,
    paragraphs: [
      "Üç açık boru aynı kaptaki 20 °C suya giriyor. Suyun camı ıslatması, boru ağzındaki su yüzeyini eğer. Eğri yüzeyin oluşturduğu basınç farkı ile yükselen su sütununun ağırlığı dengelenir. Aynı sıvı ve temas açısında, borunun iç yarıçapı küçüldükçe denge yüksekliği artar.",
      "Model h = 2γ cos(θ) / (ρgr) bağıntısını kullanır. h, kaptaki düz su yüzeyinden ölçülen yükselmedir. γ yüzey gerilimi, θ su ile camın temas açısı, ρ yoğunluk, g yerçekimi ivmesi ve r iç yarıçaptır. Boru genişlikleri okunabilirlik için büyütülmüştür.",
    ],
    summary: "Aynı sıvı ve temas açısında yarıçapı yarıya indirince denge yüksekliği ikiye çıkar. Bu karşılaştırma yükselme hızını veya bir ağacın gerçek ksilem yüksekliğini ölçmez.",
  },
];
