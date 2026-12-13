import { pressureState } from "./forge011Physics";
import { waterDensity } from "./mebiHydrostaticFilling";
import type { WorkedExample } from "./guides/types";

export const pressureMatchTitle = "Katı ve su aynı basıncı ne zaman gösterir?";
const example: WorkedExample = {
  title: "Aynı göstergeyi ikinci kez yakala",
  prompt: "8 N ile bastırılan 20 cm² tablanın göstergesi, su yüzeyinin 40 cm altındaki algılayıcıyla aynı değeri gösteriyor. Kuvvet değişmeden alanı yarıya indirince algılayıcıyı nereye taşırsın?",
  strategy: "Her iki göstergenin de açık hava basıncını sıfır kabul ettiğine dikkat et. Önce tablayı değiştir, sonra algılayıcıyı kaydır.",
  steps: [
    { label: "Tablayı daralt", expression: "20 cm² → 10 cm²", explanation: "Aynı kuvvet yarım alana yayılıyor. Tablanın basıncı iki katına çıkar." },
    { label: "Daha derine in", expression: "40 cm → 80 cm", explanation: "Aynı durgun suda derinliği iki katına çıkarınca suyun basınç katkısı da iki katına çıkar." },
  ],
  answer: "80 cm derinlikte her iki gösterge de 8 kPa okur.",
  check: "20 cm² ve 40 cm ayarına dönünce iki okuma da 4 kPa olur.",
  pitfall: "Su yüzeyinden ölçmen gereken uzaklığı kabın tabanından ölçmek.",
};

export const pressureMatchNote = {
  title: pressureMatchTitle, figureTitle: pressureMatchTitle, appendSection: true as const, examples: [example],
  paragraphs: [
    "Tablanın zemine dik uyguladığı kuvvet F, temas alanı A olsun. Ortalama basınç P = F/A. Kuvveti artırırsan aynı alana daha çok yük biner. Alanı artırırsan aynı yük daha geniş bir yüzeye dağılır. Tablanın kendi ağırlığını ihmal ediyoruz. Tabanın önden arkaya boyu sabit, yalnızca genişliği değişiyor.",
    "Sağdaki algılayıcıyı durgun suya indir. Suyun basınç katkısı ρgh ile gösterilir. ρ suyun yoğunluğu, g yer çekimi ivmesi, h ise yüzeyden aşağıya doğru ölçülen derinliktir. Burada ρ = 1000 kg/m³ ve g = 10 m/s².",
    "Göstergeler dış havaya göre ayarlı. Su yüzeyinde gösterge sıfırı okur, oysa açık hava basıncı vardır. Mutlak basıncı bulmak için havanın katkısını da ekle. 1 kilopaskal (kPa), 1000 paskaldır (Pa).",
  ],
  summary: "Tablanın basıncı F/A, suyun katkısı ρgh. Kuvveti 8 N tut. Alanı 20 cm²’den 10 cm²’ye indirince gösterge 4 kPa yerine 8 kPa okur. Suda aynı değişim için algılayıcıyı 40 cm’den 80 cm’ye indir. Havanın katkısı 100 kPa ise bu son noktada mutlak basınç 108 kPa olur.",
};

export type Pressures = { force: number; area: number; depth: number; lowAir: boolean };
export const initialPressures: Pressures = { force: 8, area: 20, depth: 40, lowAir: false };
export const kPa = (pa: number) => (pa / 1000).toLocaleString("tr-TR") + " kPa";
export function pressureMatch({ force, area, depth, lowAir }: Pressures) {
  if (force < 0 || force > 10 || force % 2 !== 0 || ![10, 20, 40].includes(area) ||
    depth < 0 || depth > 100 || depth % 5 !== 0) throw new RangeError("Düzeneğin ölçüm aralığı aşıldı.");
  const air = lowAir ? 90 : 100;
  const { solidPa, headPa, totalPa } = pressureState(force, area, depth, waterDensity, air, false);
  const difference = Math.abs(solidPa - headPa);
  const move = solidPa > headPa ? "aşağı indir" : "yukarı çek";
  const instruction = difference
    ? (solidPa > headPa ? "Tablanın basıncı " : "Suyun katkısı ") + kPa(difference) +
      " daha büyük. Eşitlemek için algılayıcıyı " + move + "."
    : !force ? "Dik kuvvet sıfır ve algılayıcı yüzeyde. Her iki gösterge sıfırda."
    : "İki gösterge eşit. Aynı kuvvetle başka bir alan seçersen hangi gösterge değişir?";
  const reading = "Tabla " + kPa(solidPa) + ", suyun katkısı " + kPa(headPa) + ".";
  return { air, solidPa, headPa, totalPa, reading, instruction };
}
