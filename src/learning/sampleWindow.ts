import type { WorkedExample } from "./guides/types";
import { classify224, isHomogeneous224 } from "./depth224";

export const sampleWindowTitle = "Bir damla bütün kabı anlatır mı?";
export const vessels = ["A · Şekerli su", "B · Süt", "C · Şekerli su"] as const;
export const views = ["Tüm kap", "Üst örnek", "Dip örneği"] as const;
export const answers = ["Homojen", "Heterojen", "Gözlem yetersiz"] as const;
export type Vessel = 0 | 1 | 2;
export type View = 0 | 1 | 2;

export function sampleWindow(vessel: Vessel, view: View) {
  const milk = vessel === 1;
  const solid = vessel === 0 && view !== 1;
  const whole = view === 0;
  const target = whole ? "kabın tamamı" : view === 1 ? "yalnız üstten alınan örnek" : "yalnız dipten alınan örnek";
  if (solid) return {
    target, scene: whole ? "crystals" : "lattice", answer: answers[1],
    evidence: whole ? "Berrak sıvının dibinde katı şeker kristalleri var."
      : "Sıvıda tek tek dağılmış şeker moleküllerinin yanında bir kristalde düzenli sıralanmış şeker molekülleri var.",
    why: "Çözeltinin yanında katı kristaller de var. İki faz görüldüğünden seçilen bölüm heterojendir.",
  };
  if (whole) return {
    target, scene: "plain", answer: answers[2],
    evidence: milk ? "Süt her yerde aynı beyazlıkta görünüyor. Gözle ayrı bir katman seçilmiyor."
      : "Sıvı her yerde berrak görünüyor. Gözle ayrı bir katman seçilmiyor.",
    why: "Tekdüze görünüm tek başına yeterli kanıt sağlamaz. Gözün ayıramadığı damlacıklar olabilir. Üst ve dip örneklerine bak.",
  };
  const kind = classify224(milk
    ? { dPhase: "sıvı", mPhase: "sıvı", scale: "kolloid" }
    : { dPhase: "katı", mPhase: "sıvı", scale: "moleküler" });
  return {
    target, scene: milk ? "drops" : "solution", answer: isHomogeneous224(kind) ? answers[0] : answers[1],
    evidence: milk ? "Sulu ortamda sınırları seçilen yağ damlacıkları ve protein kümeleri var."
      : "Şeker molekülleri su molekülleri arasında tek tek dağılmış. Seçilen örnekte kristal yok.",
    why: milk ? "Süt bir kolloiddir. Yağ damlacıkları ayrı bir faz oluşturur. Damlacıklar eşit dağılmış görünse bile karışım heterojendir."
      : "İki tür molekül tek sıvı fazda dağılmış. Bu örnek homojen bir çözeltidir. " + (vessel === 0
        ? "Dipteki kristalleri de katınca tüm kabın sınıfı değişir."
        : "C kabında şekerin tamamı çözünmüş. Üst ve dip örnekleri aynı sınıfta."),
  };
}

export const cleanAirQuestion = {
  prompt: "Başka bir kapta yalnızca azot ve oksijen gazları var. İki gaz her yerde aynı oranda karışmış. Örnek nasıl sınıflandırılır?",
  options: [
    { text: "İki tür molekül olduğu için heterojen", why: "Bileşen sayısı faz sayısını vermez. İki gazın molekülleri aynı fazda bulunabilir." },
    { text: "Tek gaz fazında dağıldığı için homojen", why: "İki gaz tek fazda ve aynı oranda dağılmış. Bu bir gaz çözeltisidir." },
    { text: "Gaz içerdiği için aerosol", why: "Aerosolde gazın içinde sıvı damlacıklar veya katı parçacıklar bulunur. Burada iki bileşen de gaz." },
  ],
  correct: 1,
} as const;

const example: WorkedExample = {
  title: "Bir bardak, iki doğru sınıflandırma",
  prompt: "Dengedeki şekerli suyun dibinde katı şeker kalmış. Üstten alınan sıvı ile bardağın tümü aynı sınıfta mı?",
  strategy: "Önce incelenen örneğin sınırını çiz. Sonra o sınır içinde kaç faz görüldüğüne bak.",
  steps: [
    { label: "Üst sıvı", explanation: "Çözünmüş şeker molekülleri su içinde tek tek dağılmış. Alınan sıvı tek fazlı bir çözelti." },
    { label: "Bütün kap", explanation: "Sıvı çözelti ve dipteki çözünmemiş katı birlikte iki faz oluşturuyor." },
    { label: "Sonucu sınırla", explanation: "Üst sıvının homojenliği, kabın tamamı için geçerli bir sonuç vermiyor." },
  ],
  answer: "Üst sıvı homojen, tüm kap heterojendir.",
  check: "Kristallerin bulunduğu dipten alınan örnekte iki faz birlikte görülür.",
  pitfall: "Doymuş bir çözeltinin mutlaka heterojen olduğunu düşünmek. Ayrı fazı oluşturan, kabın dibindeki katı şekerdir.",
};

export const sampleWindowSupplement = {
  title: sampleWindowTitle, figureTitle: sampleWindowTitle, appendSection: true as const,
  paragraphs: [
    "Karışımı sınıflandırmadan önce hangi kısmı incelediğini belirle. Tüm kap görünümünde yalnızca çıplak gözle seçebildiğin ayrıntıları kullan. Üst ve dip örneklerinde tanecik modelini incele.",
    "Faz, bir örneğin kendi içinde tekdüze olan bölümüdür. Birden fazla tür molekül aynı fazda bulunabilir. Damlacıklar ise çevrelerindeki sıvıdan ayrı bir faz oluşturabilir.",
  ],
  summary: "Bir çözeltide bileşenler molekül veya iyon düzeyinde tek fazda dağılır. Gözle tekdüze görünen örnekte damlacıklar bulunabilir. Üstten alınan sıvı kabın dibinde ayrı bir katı olup olmadığını göstermez.",
  examples: [example],
};
