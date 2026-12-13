import { r035, r035Compare, r035Text } from "./rationalSource035Model";

// Attach to the existing Source016 section in both readers.
export const recipeMeasuresTitle = "Karışımda önce bütünün kaç parça olduğunu bul";
export const recipeMeasuresSupplement = {
  title: recipeMeasuresTitle,
  figureTitle: recipeMeasuresTitle,
  paragraphs: [
    "Karıştırmadan önce özü ve suyu ayrı kaplarda ölç. Eklediğin her litre özü aynı miktarda su yerine kullanırsan toplam değişmez. Pay cetvelinde özün bittiği çizgiyi üçgen işarete getirmeyi dene.",
  ],
  summary: "Özün suya oranı 3/5, bütün içindeki payı 3/8. Aynı oranla büyütmek için son hacmi sekize böl. Öz için üç, su için beş pay ayır. Eklenecek miktarı bulurken başlangıçtaki hacimleri çıkar.",
  recall: [{
    prompt: "12 L öz ve 20 L suyla başlayıp aynı oranda 48 L elde etmek için ne eklersin?",
    answer: "Bir pay 48 ÷ 8 = 6 L. Son durumda 18 L öz, 30 L su gerekir. Başlangıç miktarlarını çıkarınca 6 L öz ve 10 L su eklemelisin.",
  }],
};

export const recipeTotals = [32, 40, 48, 56] as const;
export const recipe = { essence: 3, water: 5, litresPerPart: 4 } as const;
const parts = recipe.essence + recipe.water;
const firstEssence = recipe.essence * recipe.litresPerPart;
const firstWater = recipe.water * recipe.litresPerPart;
const firstTotal = firstEssence + firstWater;
const target = r035(recipe.essence, parts);
const format = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });

export function measureRecipe(total: number, addedEssence: number) {
  if (!recipeTotals.some(n => n === total) || !Number.isInteger(addedEssence) ||
      addedEssence < 0 || addedEssence > total - firstTotal)
    throw new RangeError("Eklenen öz toplam artışı aşamaz.");
  const growth = total - firstTotal;
  const addedWater = growth - addedEssence;
  const essence = firstEssence + addedEssence;
  const water = firstWater + addedWater;
  const share = r035(essence, total);
  const comparison = r035Compare(share, target);
  const ratio = r035(essence, water);
  const percentage = r035(100 * essence, total);
  const percent = (10n % percentage.d === 0n ? "" : "yaklaşık ") + "%" +
    format.format(Number(percentage.n) / Number(percentage.d));
  const shareText = r035Text(share);
  const partSize = total / parts;
  const needed = recipe.essence * partSize - firstEssence;
  const verdict = !growth ? "Başlangıçta her pay 4 L. Öz, sekiz payın üçünü dolduruyor."
    : comparison < 0 ? "Öz payı hedefin altında. Ekleyeceğin suyun bir bölümünü özle değiştir."
    : comparison > 0 ? "Öz payı hedefin üstünde. Ekleyeceğin özün bir bölümünü suyla değiştir."
    : "Oran korundu. Her iki miktar da başlangıcın " + r035Text(r035(total, firstTotal)) + " katı.";
  return {
    growth, addedEssence, addedWater, essence, water, total, partSize, needed, comparison,
    shareText, percent, verdict, ratioText: ratio.n + " : " + ratio.d,
    label: essence + " L öz ve " + water + " L su. Toplam " + total + " L. Öz payı " + shareText +
      (comparison === 0 ? ", hedefte." : comparison > 0 ? ", hedefin üstünde." : ", hedefin altında."),
    shareWidth: 320 * essence / total,
    targetWidth: 320 * recipe.essence / parts,
  };
}
