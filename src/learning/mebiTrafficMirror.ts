import type { GuideSection, WorkedExample } from "./guides/types";

export type MirrorPoint = readonly [x: number, y: number];

export const trafficMirrorPhotoTitle = "Köşedeki yol aynasında neler görünür?";
export const trafficMirrorTitle = "Aynı boyda düz ve tümsek aynanın görüş alanı";
export const trafficMirrorSolutionTitle = "Ayna sınırındaki iki ışın yolu";

export const eyeDistance = 4;
export const roadDistance = 6;
export const halfMirrorWidth = 1;
export const carOffset = 3.5;

export function mirrorSurfacePoint(height: number, curvatureRadius: number | null): MirrorPoint {
  if (curvatureRadius === null) return [0, height];
  // Equivalent to R − sqrt(R² − y²), with stable subtraction near a plane.
  return [height ** 2 / (curvatureRadius + Math.sqrt(curvatureRadius ** 2 - height ** 2)), height];
}

export function roadMirrorBorder(height: number, curvatureRadius: number | null) {
  const mirror = mirrorSurfacePoint(height, curvatureRadius);
  const normal: MirrorPoint = curvatureRadius === null
    ? [-1, 0]
    : [(mirror[0] - curvatureRadius) / curvatureRadius, height / curvatureRadius];
  const incoming: MirrorPoint = [mirror[0] + eyeDistance, height];
  const projection = incoming[0] * normal[0] + height * normal[1];
  const reflected: MirrorPoint = [incoming[0] - 2 * projection * normal[0], height - 2 * projection * normal[1]];
  const t = (-roadDistance - mirror[0]) / reflected[0];
  return { mirror, limit: height + t * reflected[1], normal };
}

export const trafficMirrorPhotoSection: GuideSection = {
  title: trafficMirrorPhotoTitle,
  figureTitle: trafficMirrorPhotoTitle,
  paragraphs: [
    "Aynanın çerçevesi içinde yol, direkler ve uzaktaki yapılar görülüyor. Çerçevenin dışında görünen yapıyla ayna içindeki sokağı ayır.",
  ],
};

export const trafficMirrorSection: GuideSection = {
  title: trafficMirrorTitle,
  figureTitle: trafficMirrorTitle,
  paragraphs: [
    "Kavşaklarda kullanılan tümsek aynanın kenarlarında normal yönü değişir. Bu nedenle kenarlara ulaşan iki sınır ışını, aynı genişlikteki düz aynaya göre daha farklı yerlerden gelebilir.",
    "Modelde göz aynadan 4 m uzakta ve ortasıyla aynı hizada. Duvardaki aralığı görmek için ışığı önce gözden aynanın kenarına doğru ters izle. Çizimdeki oklar gerçek ışığın yoldan aynaya ve oradan göze gidişini gösterir.",
    "Her iki ayna da 2 m genişliğinde ve karşıdaki yol çizgisi 6 m uzakta. Daha küçük eğrilik yarıçapında yüzey daha bombeli olur. Sürgüyü değiştirirken aynanın genişliği korunur. Sonuç yalnız bu çizimdeki yerleşime aittir.",
  ],
};

export const trafficMirrorExample: WorkedExample = {
  title: "Yolun kenarındaki aracı hangi ayna gösterir?",
  prompt: "Araç, yol çizgisinin ortasından yana 3,5 m uzakta. Düz ayna görünür aralığı ortadan sağa ve sola 2,5 m’ye kadar, R = 8 m tümsek ayna yaklaşık 4,25 m’ye kadar genişletiyor. Araç hangi aynada görülür?",
  strategy: "Aracın 3,5 m konumunu iki aynanın görünür sınırıyla karşılaştır.",
  steps: [
    { label: "Düz ayna", expression: "3,5 > 2,5", explanation: "Araç düz aynanın görünür şeridinin dışındadır." },
    { label: "Tümsek ayna", expression: "3,5 < 4,25", explanation: "Araç tümsek aynanın görünür şeridindedir.", figureTitle: trafficMirrorSolutionTitle },
  ],
  answer: "Araç bu yerleşimde tümsek aynada görülür.",
  check: "Karşılaştırmada ayna genişliği, göz ve yol çizgisi sabit kaldı.",
  pitfall: "Tam görünür genişliği, orta çizgiden tek yana olan uzaklıkla karşılaştırmak.",
};
