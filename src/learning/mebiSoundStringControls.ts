import type { GuideSection, WorkedExample } from "./guides/types";

export const soundStringControlsTitle = "Telin boyu, gerilimi ve kalınlığı";
export const soundStringExampleTitle = "Aynı gerilimde kalın telin frekansı";
export const soundStringControls = ["Kalınlığı değiştir", "Gerilimi değiştir", "Boyu değiştir"] as const;

const reference = { radiusMm: 0.2, tensionN: 10, lengthM: 0.5, densityKgM: 0.001 };

export function soundStringPair(mode: number, ratio: number) {
  const a = reference;
  const b = {
    radiusMm: mode === 0 ? a.radiusMm * ratio : a.radiusMm,
    tensionN: mode === 1 ? a.tensionN * ratio : a.tensionN,
    lengthM: mode === 2 ? a.lengthM / ratio : a.lengthM,
    densityKgM: mode === 0 ? a.densityKgM * ratio ** 2 : a.densityKgM,
  };
  return [a, b].map((string) => {
    const speedMps = Math.sqrt(string.tensionN / string.densityKgM);
    const wavelengthM = 2 * string.lengthM;
    return { ...string, speedMps, wavelengthM, frequencyHz: speedMps / wavelengthM };
  });
}

export const soundStringControlsSection: GuideSection = {
  title: soundStringControlsTitle,
  figureTitle: soundStringControlsTitle,
  paragraphs: [
    "İki ucu sabit bir telin temel titreşiminde araya yarım dalga sığar. Titreşen uzunluk L ise dalga boyu λ = 2L. Tel üzerindeki dalga sürati v = √(F/μ). F teli geren kuvvet, μ telin birim uzunluğunun kütlesidir. İkisini birleştirince temel frekans f = v/(2L) olur.",
    "Aynı maddeden ve aynı kesit biçiminden iki telde yarıçap büyüdükçe kesit alanı ve birim uzunluk kütlesi artar. Boy ve gerilim eşse kalın telde sürat ve frekans daha düşük olur. Tellerin maddesi farklıysa yalnız kalınlıktan birim uzunluk kütlesi çıkmaz.",
    "Gerilimi artırırken boyu ve teli sabit tut. Dalga sürati artar, dalga boyu aynı kalır. Titreşen boyu kısaltırken aynı teli ve gerilimi koru. Bu kez sürat aynı kalır, temel dalga boyu küçülür. İki durumda da frekans artabilir ancak değişen büyüklükler ayrıdır.",
  ],
  table: {
    layout: "table",
    headers: ["Değişen büyüklük", "Aynı tutulanlar", "Temel frekans"],
    rows: [
      ["Yarıçap ×2", "Madde, kesit biçimi, boy, gerilim", "Yarıya iner"],
      ["Gerilim ×4", "Tel ve titreşen boy", "İki katına çıkar"],
      ["Titreşen boy ÷2", "Tel ve gerilim", "İki katına çıkar"],
    ],
  },
};

export const soundStringExample: WorkedExample = {
  title: "Yarıçap iki katına çıkınca ses nasıl değişir?",
  strategy: "Önce birim uzunluk kütlesini, sonra sürati, son olarak sabit dalga boyu ile frekansı bul.",
  prompt: "İki tel aynı maddeden, ikisi de yuvarlak kesitli. Her ikisinin titreşen boyu 0,50 m, gerilimi 10 N. İnce telin birim uzunluk kütlesi 1 g/m. Kalın telin yarıçapı ince telin iki katı. İki telin temel frekansını karşılaştır.",
  steps: [
    { label: "Birim uzunluk kütlesi", expression: "μₐ = 0,001 kg/m, μᵦ = 4μₐ = 0,004 kg/m", explanation: "Yuvarlak kesitte alan yarıçapın karesiyle değişir." },
    { label: "Sürat", expression: "vₐ = √(10/0,001) = 100 m/s, vᵦ = √(10/0,004) = 50 m/s", explanation: "Gerilim iki telde de 10 N. Sürat farklılığını birim uzunluk kütlesi oluşturur." },
    { label: "Frekans", expression: "λ = 2 × 0,50 = 1 m. fₐ = 100 Hz, fᵦ = 50 Hz", explanation: "Boy aynı olduğu için iki temel dalga boyu eşit. Kalın telin temel sesi daha pestir.", figureTitle: soundStringExampleTitle },
  ],
  answer: "İnce tel 100 Hz, kalın tel 50 Hz. Kalın telin temel frekansı yarıya iner.",
  check: "Gerilim ve dalga boyu aynı, kalın telin birim uzunluk kütlesi dört kat. Sürat ve frekans bu nedenle yarıya iner.",
  pitfall: "Yarıçapı iki katına çıkardığında kesit alanı iki değil dört kat olur.",
};
