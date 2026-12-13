import type { WorkedExample } from "./guides/types";
import { capillary026 } from "./forge026Physics";
import { capillaryModes } from "./mebiCapillaryLevels";

export const wickPairTitle = "Hangi boruda su daha yüksekte?";
export const boreNames = ["Çok dar", "Biraz dar", "Sol boruyla aynı", "Biraz geniş", "Çok geniş"];

function tube(radius: number) {
  const water = capillaryModes[0];
  const { heightMm } = capillary026(radius, water.tension, water.angle, water.density);
  return { radius, heightMm };
}

export function wickPair(position: number) {
  if (!Number.isInteger(position) || !boreNames[position]) throw new RangeError("Boru seçimi");
  const left = tube(.5), right = tube((3 + position) / 10);
  const result = right.heightMm > left.heightMm ? "Sağdaki su daha yüksekte."
    : right.heightMm < left.heightMm ? "Soldaki su daha yüksekte." : "Su düzeyleri eşit.";
  return { left, right, result, bore: boreNames[position] };
}

const example: WorkedExample = {
  title: "Aynı kaptaki iki cam boru",
  prompt: "Aynı temiz camdan yapılmış, üstü açık iki kılcal boru dik olarak suya daldırılıyor. Sağdaki daha geniş. Dengeye geldiklerinde sağdaki su, kaptaki ve soldaki suya göre nerede kalır?",
  strategy: "Önce camın ıslanmasına, sonra her iki borunun iç genişliğine bak.",
  steps: [
    { label: "Dış düzeyi belirle", expression: "Başlangıç çizgisi → kaptaki su yüzeyi", explanation: "Seviyeyi borunun alt ucundan ölçmek, batırma derinliğini de hesaba katardı." },
    { label: "Yönü bul", expression: "Su camı ıslatır → iki boruda da yükselme", explanation: "Su, cam duvarın yanında yukarı kıvrılır. Ortası çukur bir yüzey oluşur." },
    { label: "Yükseklikleri sırala", expression: "Soldaki boru > sağdaki boru > kap", explanation: "Soldaki dar boruda suyun duvarla temas ettiği çevre, kesit alanına göre daha büyüktür." },
  ],
  answer: "Sağdaki su kaptakinden yukarıda, soldakinden aşağıda kalır.",
  check: "Boruları eşit genişlikte seçersen iki sütun da aynı düzeyde durur.",
  pitfall: "Daha az yükselmeyi alçalma sanma. Alçalmadan söz etmek için suyun dış düzeyin altına inmesi gerekir.",
};

export const wickPairSupplement = {
  title: wickPairTitle, figureTitle: wickPairTitle, appendSection: true as const, examples: [example],
  paragraphs: [
    "Su ile camın birbirini çekmesine adezyon, su moleküllerinin birbirini çekmesine kohezyon denir. Kohezyon suyun yüzey gerilimine katkıda bulunur. Su temiz camı ıslatınca yüzey, boru duvarına doğru yükselir.",
    "Yüzey gerilimi, suyun camla buluştuğu çember boyunca suyu yukarı çeker. Boru daralınca çember küçülür. İçindeki suyun kesit alanı daha hızlı küçülür. Böylece dar boruda bu çekim daha uzun bir su sütununun ağırlığını dengeleyebilir.",
    "Kâğıt havlunun lifleri arasındaki dar boşluklar da suyu yukarı çekebilir. Burada tek tip, dik ve açık boruları karşılaştırıyoruz. Kâğıdın gözenekleri ise farklı yönlerde birbirine bağlanır.",
  ],
  summary: "Aynı sıcaklıktaki suyun ıslattığı temiz cam borularda dar olanın denge düzeyi daha yüksektir. Yükseklikten yükselme hızı okunamaz.",
};
