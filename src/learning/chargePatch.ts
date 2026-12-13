import type { WorkedExample } from "./guides/types";

export const chargePatchTitle = "İletken ve yalıtkanda aynı yük başka dağılır";
export const samples = ["İletken metal", "Yalıtkan plastik"] as const;
export const trials = ["Nötr küre", "Soldan yükle", "Sağdan yükle"] as const;
export type Sample = typeof samples[number];
export type Trial = typeof trials[number];

export function chargePatch(sample: Sample, trial: Trial) {
  const metal = sample === samples[0], neutral = trial === trials[0];
  const fromLeft = trial === trials[1];
  const marks = Array.from({ length: neutral ? 0 : 6 }, (_, i) => {
    const degrees = metal ? 60*i : (fromLeft ? 180 : 0) + (i-2.5)*16;
    const angle = degrees*Math.PI/180;
    return { x: 96*Math.cos(angle), y: 96*Math.sin(angle) };
  });
  const left = marks.filter(point => point.x < 0).length;
  const right = marks.length-left;
  const entry = neutral ? "Yük aktarılmadı." : fromLeft ? "Soldan elektron verildi." : "Sağdan elektron verildi.";
  const result = neutral ? "Küre nötr. Artı ve eksi yükler birbirini dengeliyor."
    : metal ? "Fazla yük dış yüzeye eşit dağıldı. Metalde elektronlar serbestçe yer değiştirebilir."
      : `Fazla yük ${fromLeft ? "solda" : "sağda"} kaldı. Kuru plastikte elektronlar küre boyunca serbestçe ilerleyemez.`;
  return { sample, metal, marks, left, right, entry, result };
}

const example: WorkedExample = {
  title: "Aynı yük, farklı iz",
  prompt: "Bir metal ve bir kuru plastik küreye ayrı deneylerde soldan aynı miktarda elektron veriliyor. Küreler topraktan yalıtılmış ve dış elektrik alan yok. Kaynak uzaklaştığında sağ yarıda hangi kürenin fazla yükünü görürüz?",
  strategy: "Önce her kürenin toplam yükünü, sonra yükün nerelere ulaşabildiğini düşün.",
  steps: [
    { label: "İşareti belirle", expression: "Elektron alındı → net yük negatif", explanation: "Başlangıçta nötr olan küreler aynı miktarda elektron aldı. Kaynağın kaybettiği elektronları küreler kazandı." },
    { label: "Metali incele", expression: "Sol ve sağ eşit", explanation: "Serbest elektronlar yeniden dağılır. Dış alan olmadığından düzgün metal kürenin eşit alanlı iki yarısı dengede eşit miktarda fazla yük taşır." },
    { label: "Plastiği incele", expression: "Fazla yük solda", explanation: "Kuru plastik yalıtkan kabul edildi. Verilen elektronlar gözlem süresince aktarım bölgesinde kaldı." },
  ],
  answer: "Sağ yarıda yalnız metal kürenin fazla yükünü görürüz. İki kürenin net yükleri eşit ve negatiftir.",
  check: "Her çizimde altı eksi işareti sayabilirsin. Yalıtkanda işaretsiz kalan bölgelerde de atomlar ve elektronlar vardır.",
  pitfall: "Topraktan yalıtmak, metalin kendi içindeki elektron hareketini engellemez. Yalnızca toprakla yük alışverişini keser.",
};

export const chargePatchSupplement = {
  title: chargePatchTitle, figureTitle: chargePatchTitle, examples: [example],
  paragraphs: [
    "Kürelerin her birini ayrı bir deneyde, kuru ortamda ve topraktan yalıtılmış olarak düşün. Elektron veren kaynağı uzaklaştır. Yükün verildiği tarafı değiştirince hangi malzemede sonuç değişiyor?",
  ],
  summary: "Dış alan yokken düzgün bir iletken kürede fazla yük dengede dış yüzeye eşit dağılır. İdeal yalıtkanda yük, verildiği bölgede kalır.",
};
