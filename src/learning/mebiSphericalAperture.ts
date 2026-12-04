import type { GuideSection, WorkedExample } from "./guides/types";

export const sphericalApertureTitle = "Küresel aynada küçük ve büyük ışın yüksekliği";
export const sphericalApertureSolutionTitle = "Paraksiyal odak ve gerçek ışın kesişimi";
export const sphericalApertureRadius = 10;

export function sphericalRay(height: number, kind: "concave" | "convex") {
  const r = sphericalApertureRadius;
  const side = kind === "concave" ? -1 : 1;
  const cosine = Math.sqrt(1 - (height / r) ** 2);
  const surface = side * r * (1 - cosine);
  const reflectedX = 1 - 2 * cosine ** 2;
  const reflectedY = 2 * side * cosine * height / r;
  const axisAt = side * r * (1 - 1 / (2 * cosine));
  return { side, surface, reflectedX, reflectedY, axisAt, referenceFocus: side * r / 2 };
}

export const sphericalApertureSection: GuideSection = {
  title: sphericalApertureTitle,
  figureTitle: sphericalApertureTitle,
  paragraphs: [
    "Aynanın yansıtıcı yüzü kürenin iç tarafındaysa çukur, dış tarafındaysa tümsektir. T, asal eksenin aynayı kestiği tepe. M, tüm kürenin merkezi. Aynaya değen bir ışının normali, değme noktasından M’ye çizilen yarıçaptır.",
    "Asal eksene yakın paralel bir ışın, çukur aynada yaklaşık T ile M’nin ortasına yansır. Tümsek aynada öne doğru dağılır. Bu kez ışının geri uzantısı aynanın arkasında yaklaşık orta noktadan geçer.",
    "Işının eksene uzaklığını artır. Küresel yüzeyin yerel normali daha çok dönünce gerçek eksen kesişimi yaklaşık odaktan ayrılır. YKS’de küçük açı modelinde f ≈ R/2 alınır. Çizim, bu kabulün sınırını karşılaştırmak için tam küresel yüzeyi gösterir.",
  ],
};

export const sphericalApertureExample: WorkedExample = {
  title: "Çukur aynada yaklaşık odak nerededir?",
  prompt: "Eğrilik yarıçapı 10 cm olan çukur aynaya asal eksene çok yakın, ona paralel bir ışın geliyor. Küçük açı modeline göre ışın tepeye kaç santimetre uzaklıkta, aynanın hangi tarafında ekseni keser?",
  strategy: "M ile T arasındaki yarıçapın yarısını al. Çukur aynada yansıyan ışının kendisi ekseni aynanın önünde keser.",
  steps: [
    { label: "Tepe ile merkez", expression: "TM = 10 cm", explanation: "M eğrilik merkezidir. T ayna yüzeyinin asal eksen üzerindeki noktasıdır." },
    { label: "Yaklaşık odak", expression: "TF ≈ 10/2 = 5 cm", explanation: "Eksen yakınındaki ışının yansıması yaklaşık 5 cm önde eksene ulaşır.", figureTitle: sphericalApertureSolutionTitle },
  ],
  answer: "Tepe noktasından yaklaşık 5 cm uzakta, aynanın önünde.",
  check: "Çukur aynada buluşan çizgi gerçek yansıyan ışındır. Tümsek aynada kesişmeye yalnız geri uzantı ulaşır.",
  pitfall: "Eğrilik merkezi ile odağın aynı nokta olduğunu veya bütün geniş ışınların tam 5 cm’de buluştuğunu sanmak.",
};
