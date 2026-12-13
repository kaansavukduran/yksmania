export const forceDialTitle = "Kuvvetin yönünü değiştirince okunan değer değişir mi?";
export const forceDialNote = {
  title: forceDialTitle, figureTitle: forceDialTitle, appendSection: true as const,
  paragraphs: [
    "Aynı halkayı önce doğuya, sonra batıya çek. Her iki denemede de dinamometre 5 N gösterebilir. N, kuvvet birimi newtonun simgesidir. Sayı ve birim, kuvvetin büyüklüğünü verir. Kuvveti belirtmek için hangi doğrultuda ve hangi yöne çektiğini de söylemelisin.",
    "Doğu ve batı aynı doğrultunun iki yönüdür. Doğudan kuzeye dönersen doğrultu da değişir. Kuvvet vektöreldir. Büyüklüğü ise skalerdir. 5 kg kütleyi tarif etmek için de yön gerekmez.",
  ],
  summary: "Halkanın yeri sabit. Doğuyu artı seçersek doğuya 5 N ve batıya 5 N kuvvetlerin bu eksendeki değerleri +5 N ve −5 N olur. İki kuvvetin de büyüklüğü 5 N. Aynı anda uygulansalardı toplamları sıfır olurdu. Sıfır vektörün yönü yoktur.",
};

export type Pull = { strength: number; step: number };
export const firstPull: Pull = { strength: 5, step: 0 };
const directions = ["doğu", "kuzeydoğu", "kuzey", "kuzeybatı", "batı", "güneybatı", "güney", "güneydoğu"];
const lines = ["doğu–batı", "kuzeydoğu–güneybatı", "kuzey–güney", "kuzeybatı–güneydoğu"];
export const turnPull = (state: Pull, by: number): Pull =>
  state.strength ? { ...state, step: (state.step + by + 8) % 8 } : state;

export function forceDial({ strength, step }: Pull) {
  if (![strength, step].every(Number.isInteger) || strength < 0 || strength > 8 || step < 0 || step > 7)
    throw new RangeError("Kuvvet veya yön ölçüm aralığında değil.");
  const angle = step * Math.PI / 4;
  const direction = strength ? directions[step] : "yönsüz";
  const line = strength ? lines[step % 4] : "yok";
  const along = step < 4 ? strength : -strength;
  const reading = strength ? strength + " N · " + direction + " yönü · " + line + " doğrultusu" :
    "0 N · Sıfır kuvvetin belirli bir yönü veya doğrultusu yok.";
  return {
    direction, line, reading, degrees: step * 45, along: strength ? along : null,
    dx: strength * Math.cos(angle), dy: strength * Math.sin(angle),
  };
}

export function comparePulls(old: Pull, now: Pull) {
  if (!old.strength || !now.strength) return old.strength === now.strength
    ? "İki ölçüm de sıfır. Yön karşılaştırması yapılamaz."
    : "Ölçümlerden biri sıfır. Büyüklükler farklı, yönler karşılaştırılamaz.";
  const same = old.strength === now.strength;
  if (old.step === now.step) return same ? "İki denemede de kuvvet aynı." : "Yön aynı, büyüklük değişti.";
  const turn = Math.abs(old.step - now.step);
  const difference = turn === 4 ? "Doğrultu aynı, yönler zıt." : turn % 4 === 2
    ? "İki okun doğrultusu birbirine dik." : "Doğrultu da yön de değişti.";
  return (same ? "Büyüklük aynı. " : "Büyüklük de değişti. ") + difference;
}
