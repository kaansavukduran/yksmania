import type { GuideSection, WorkedExample } from "./guides/types";

export const lensRaysTitle = "İki odak ve üç temel ışın";
export const lensRaysSolutionTitle = "Kalın kenarlı merceğin iki 2F doğrultusu";

const distance = 6;
const height = 1.5;
const centerSlope = -0.22;
type RayCase = {
  label: string;
  focus: number;
  incomingCrossing: number | null;
  throughCenter?: boolean;
  observation: string;
};

export const lensRaysCases: readonly RayCase[] = [
  { label: "İnce · paralel", focus: distance, incomingCrossing: null, observation: "Çıkan ışın sağdaki F’den geçer." },
  { label: "İnce · odaktan gelen", focus: distance, incomingCrossing: -distance, observation: "Mercekten sonra ışın eksene paralel ilerler." },
  { label: "İnce · 2F’den gelen", focus: distance, incomingCrossing: -2 * distance, observation: "Çıkan ışın sağdaki 2F’den geçer." },
  { label: "İnce · optik merkez", focus: distance, incomingCrossing: null, throughCenter: true, observation: "İnce mercek modelinde yön değişmeden devam eder." },
  { label: "İnce · odak içinden", focus: distance, incomingCrossing: -distance / 2, observation: "Çıkan ışının geri uzantısı solda ekseni keser." },
  { label: "İnce · 2F’nin dışından", focus: distance, incomingCrossing: -3 * distance, observation: "Çıkan ışın sağdaki F ile 2F arasında ekseni keser." },
  { label: "Kalın · paralel", focus: -distance, incomingCrossing: null, observation: "Çıkan ışının geri uzantısı soldaki F’de ekseni keser." },
  { label: "Kalın · odağa yönelen", focus: -distance, incomingCrossing: distance, observation: "Sağ F’ye yönelen ışın paralel çıkar." },
  { label: "Kalın · 2F’ye yönelen", focus: -distance, incomingCrossing: 2 * distance, observation: "Çıkan ışının geri uzantısı soldaki 2F’de ekseni keser." },
  { label: "Kalın · ekseni keserek gelen", focus: -distance, incomingCrossing: -8, observation: "Çıkan ışının geri uzantısı sol F ile optik merkez arasından geçer." },
  { label: "Kalın · optik merkez", focus: -distance, incomingCrossing: null, throughCenter: true, observation: "İnce mercek modelinde yön değişmeden devam eder." },
];

export function thinLensRayAt(step: number) {
  const selected = lensRaysCases[step] ?? lensRaysCases[0];
  const lensHeight = selected.throughCenter ? 0 : height;
  const incomingSlope = selected.throughCenter ? centerSlope :
    selected.incomingCrossing === null ? 0 : -lensHeight / selected.incomingCrossing;
  const outgoingSlope = incomingSlope - lensHeight / selected.focus;
  const outgoingCrossing = Math.abs(outgoingSlope) < 1e-10 ? null : -lensHeight / outgoingSlope;
  return { selected, lensHeight, incomingSlope, outgoingSlope, outgoingCrossing };
}

export const lensRaysSection: GuideSection = {
  title: lensRaysTitle,
  figureTitle: lensRaysTitle,
  paragraphs: [
    "Önce ince ve kalın kenarlı mercekte asal eksen, F, 2F ve optik merkezi bul. Işığı soldan sağa izle. Soldaki gelen ok ile sağdaki çıkan ok gerçek yoldur. Kesikli çizgi bir yolu uzatmaya yarar.",
    "İnce kenarlı mercekte soldaki odaktan gelen ışın paralel çıkar. Kalın kenarlı mercekte bu kez gelen ışın sağdaki odağa doğru yönelmiş olmalıdır. O noktaya gerçekten ulaşmadan merceğe girer ve paralel çıkar.",
    "Optik merkezden geçen ışın iki mercekte de ince mercek yaklaşımında sapmadan çizilir. 2F ve odak içi durumlarında çıkan ışının ekseni nerede kestiğini veya yalnız uzantısının kesiştiğini ayrı oku.",
  ],
};

export const lensRaysExample: WorkedExample = {
  title: "Sağdaki 2F’ye yönelen ışın nereden geliyormuş gibi çıkar?",
  prompt: "Havadaki kalın kenarlı bir ince merceğe, mercek olmasa sağ taraftaki 2F’den geçecek bir ışın geliyor. Mercekten çıktığında ışının geri uzantısı hangi noktadan geçer?",
  strategy: "Gelen ışının sağa doğru kesikli doğrultusu ve çıkan ışının sola geri uzatılması ayrı çizgilerdir.",
  steps: [
    { label: "Gelen yol", expression: "Hedef: sağdaki 2F", explanation: "Çizgideki gerçek gelen ışın optik düzleme gelince kırılır." },
    { label: "Çıkan yol", expression: "Geri uzantı: soldaki 2F", explanation: "Gerçek ışın sağda uzaklaşır, geri uzantısı ise sol 2F’den geçer.", figureTitle: lensRaysSolutionTitle },
  ],
  answer: "Merceğin solundaki 2F’den geliyormuş gibi çıkar.",
  check: "İleri giden çizgiyi ve geriye çizilen uzantıyı ayrı izle.",
  pitfall: "Sağ taraftaki 2F’yi çıkan ışının gerçek odağı gibi çizmek.",
};
