import type { WorkedExample } from "./guides/types";

export const pairLoupeTitle = "İki klor arasındaki çizgi neyi gösterir?";
export type PairSample = "Cl₂" | "HCl";
export type PairFocus = "iç" | "ara";
export const gaps = ["Yakın", "Biraz uzak", "Uzak"] as const;

export function pairLoupe(sample: PairSample, focus: PairFocus, step: number) {
  if (!Number.isInteger(step) || step < 0 || step >= gaps.length) throw new RangeError("Geçersiz uzaklık adımı");
  const inside = focus === "iç", polar = sample === "HCl";
  const end = polar ? "H" : "Cl";
  const atoms = ["Cl", end, "Cl", end] as const;
  const x = [30, 90, 174 + 48*step, 234 + 48*step];
  const i = inside ? 0 : 1;
  const span = x[i+1] - x[i];
  const selected = atoms[i] + (inside ? "–" : "···") + atoms[i+1];
  const heading = inside
    ? selected + (polar ? " · Polar kovalent bağ" : " · Apolar kovalent bağ")
    : selected + (polar ? " · Dipol–dipol ve London" : " · London çekimi");
  const why = inside
    ? "İki atom aynı molekülde. Büyüteçteki iki nokta paylaşılan elektron çiftini gösterir. " +
      (polar ? "Klor bu çifti hidrojenden daha güçlü çeker. Mavi gölgenin klora doğru koyulaşması, bağ elektronlarının bu tarafta daha sık bulunmasını temsil eder." : "İki klor da bağ elektronlarını eşit çeker. Mavi gölge iki yana eşit yayılır.")
    : "Seçtiğin uçlar iki ayrı molekülde. Aralarında ortak bir elektron çifti yok. " +
      (polar
        ? "Birinin kısmen pozitif H ucu ötekinin kısmen negatif Cl ucunu çeker. London çekimi de var."
        : "Birinde elektronların anlık olarak bir yana yığılması ötekinin elektron dağılımını etkiler. Bu geçici kutuplar birbirini çeker.");
  const distance = gaps[step] + " konumda iki molekülde toplam 2 kovalent bağ var. " +
    (step === 0 ? "Komşu moleküllerin çekimi bu üç konumun en güçlüsü."
      : "Başlangıca göre moleküller arası çekim azaldı. Her molekülün kendi bağ uzunluğu aynı kaldı.");
  return { sample, inside, polar, atoms, x, i, span, heading, why, distance, step };
}

const example: WorkedExample = {
  title: "Dört klor atomu kaç molekülde?",
  prompt: "İki Cl₂ molekülünü Cl–Cl···Cl–Cl biçiminde gösterdin. Sağdaki molekülü bütün hâlinde uzaklaştırırsan üç çizim işaretinden hangisinin iki ucu birbirinden uzaklaşır?",
  strategy: "Önce aynı elektron çiftini paylaşan atomları eşleştir. Sonra hangi atomların birlikte yer değiştirdiğini izle.",
  steps: [
    { label: "Molekülleri say", expression: "Cl₂ + Cl₂", explanation: "Soldaki iki klor bir molekül, sağdaki iki klor ikinci moleküldür." },
    { label: "Bağları say", expression: "2 × 1 = 2 kovalent bağ", explanation: "Her kesintisiz çizgi bir ortak çifti gösterir. Sağdaki iki atom beraber kayarken aralarındaki uzaklık değişmez." },
    { label: "Ortayı incele", expression: "Cl···Cl", explanation: "Birinci molekülün sağ ucu yerinde kalır. İkincinin sol ucu sağa gider. Bu komşular arasındaki London çekimi azalır." },
  ],
  answer: "Yalnız ortadaki noktalı çizginin iki ucu birbirinden uzaklaşır. İki Cl₂ molekülü de korunur.",
  check: "Uzaklaştıktan sonra da iki kesintisiz çizgi ve dört klor atomu sayabilirsin.",
  pitfall: "Dört atom da klor olduğu için üç çizim işaretini de aynı tür bağ saymak.",
};

export const pairLoupeSupplement = {
  title: pairLoupeTitle, figureTitle: pairLoupeTitle, appendSection: true as const, examples: [example],
  paragraphs: [
    "Bir molekülü oluşturan atomlar birlikte hareket edebilir. İki klor molekülüne bak. Dört atomun da sembolü Cl. Peki aralarındaki her çizgi aynı anlama mı gelir?",
    "Büyüteci önce bir molekülün içine, sonra komşu moleküllerin birbirine bakan uçlarına getir. İkinci molekülü uzaklaştır. Hangi iki atomun arası açıldı?",
    "İçerideki kovalent bağ güçlü bir etkileşimdir. Bu örneklerde bağı koparmak, komşu iki molekülü birbirinden uzaklaştırmaktan daha çok enerji gerektirir. Aynı deneyi hidrojen klorürle (HCl) yap. Uçlardaki δ+ ve δ− işaretleri kısmi yükleri gösterir.",
  ],
  summary: "Cl–Cl içindeki iki atom bir elektron çiftini paylaşır. İki Cl₂ molekülü arasında London çekimi vardır. HCl molekülleri arasında kalıcı kutuplardan gelen dipol–dipol çekimi de bulunur. Moleküller birbirinden uzaklaşırken iç bağlar korunabilir.",
};
