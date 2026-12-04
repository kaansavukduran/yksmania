import type { GuideSection, WorkedExample } from "./guides/types";
import { mirrorImage213 } from "./depth213";

export const convexImageTitle = "Tümsek aynada yakın, uzak ve çok uzak cisim";
export const convexImageSolutionTitle = "Tümsek aynanın arkasında odağa yaklaş";
export const convexFocalLength = 6;
export const convexObjectHeight = 2;

export const convexPositions = [
  { label: "Yakın cisim", distance: 3 },
  { label: "Daha uzak cisim", distance: 12 },
  { label: "Uzak cisim", distance: 24 },
  { label: "Çok uzak eksenel nokta", distance: null },
] as const;

export function convexImageAt(distance: number | null) {
  if (distance === null) return { x: convexFocalLength, height: 0 };
  const image = mirrorImage213(distance, -convexFocalLength)!;
  return { x: -image.v.n / image.v.d, height: convexObjectHeight * image.m.n / image.m.d };
}

export const convexImageSection: GuideSection = {
  title: convexImageTitle,
  figureTitle: convexImageTitle,
  paragraphs: [
    "Tümsek aynanın yansıtıcı yüzü cisme doğru kabarıktır. İki yansıyan ışın aynanın önünde birbirinden uzaklaşır. Onları geriye uzatınca aynanın arkasında, tepe ile odak arasında dik ve küçük bir görüntü bulunur.",
    "Cismi uzaktan yakına getir: görüntü aynaya yaklaşır ve boyu büyür. Sonlu bir uzaklıktaki cisim için görüntü yine cisimden küçüktür. Çok uzaktaki bir eksenel noktadan gelen yaklaşık paralel ışınların geri uzantıları odakta birleşir.",
  ],
};

export const concaveDistanceTable: GuideSection = {
  title: "Çukur aynada beş cisim konumunu karşılaştır",
  paragraphs: [
    "Tabloda K, L, M, N ve S beş farklı cismi temsil eder. Satırdaki M, aynanın eğrilik merkezi işaretiyle aynı harfi taşır ancak bir cisim adıdır. h pozitif cisim boyudur. Görüntü boyu da uzunluk olarak pozitif yazılır, yönü ayrı okunur.",
    "Önde ölçülen v pozitif, arkada ölçülen v negatiftir. Cisim tam odaktaysa sonlu bir v veya görüntü yüksekliği verilmez.",
  ],
  table: {
    layout: "table",
    headers: ["Cisim", "Cisim uzaklığı", "Görüntü uzaklığı", "Cisim boyu", "Görüntü boyu", "Yer ve yön"],
    rows: [
      ["K", "3f", "1,5f", "h", "h/2", "Önde, ters"],
      ["L", "2f", "2f", "h", "h", "Önde, ters"],
      ["M", "1,5f", "3f", "h", "2h", "Önde, ters"],
      ["N", "f", "Sonlu değil", "h", "Sonlu değil", "Yansıyan ışınlar paralel"],
      ["S", "f/2", "−f", "h", "2h", "Arkada, düz"],
    ],
  },
};

export const convexImageExample: WorkedExample = {
  title: "Tümsek aynada uzaklaşan cismin görüntüsü",
  prompt: "Odak büyüklüğü 6 cm olan tümsek aynada 2 cm boylu cisim, 3 cm uzaklıktan 24 cm uzağa taşınıyor. Görüntü aynaya yaklaşır mı, uzaklaşır mı? Boyu nasıl değişir?",
  strategy: "f = −6 cm ile iki v değerini bul, sonra |m| ile iki görüntü boyunu karşılaştır.",
  steps: [
    { label: "Yakında", expression: "v = −6·3/(3+6) = −2 cm", explanation: "m = −v/u = 2/3 ve görüntü boyu 4/3 cm." },
    { label: "Uzakta", expression: "v = −6·24/(24+6) = −4,8 cm", explanation: "m = 0,2 ve görüntü boyu 0,4 cm.", figureTitle: convexImageSolutionTitle },
  ],
  answer: "Görüntü aynanın arkasında 2 cm’den 4,8 cm’ye gider, boyu 4/3 cm’den 0,4 cm’ye küçülür.",
  check: "İki görüntü de tepe ile 6 cm’deki arka odak arasındadır.",
  pitfall: "−4,8 cm’nin mutlak değerce 2 cm’den büyük olduğunu gözden kaçırmak.",
};
