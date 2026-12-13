import { waterHeating } from "./forge011Chemistry";
import type { WorkedExample } from "./guides/types";
import { argonNuclei, ionizedArgon } from "./mebiPhysicalStates";

export const phaseTraceTitle = "Aynı sıcaklıkta ne değişti?";
const energy = [0, 83.5, 167, 250.5, 334, 543, 752, 1316, 1880, 2444, 3008, 3108];
export const lastHeat = energy.length - 1;
export const heatStops = [
  { stop: 0, name: "Buz" }, { stop: 2, name: "Buz ve su" }, { stop: 5, name: "Sıvı" },
  { stop: 8, name: "Su ve buhar" }, { stop: 10, name: "Buhar" },
];
export const phaseStop = (stop: number) => stop === 0 ? 0 : stop < 4 ? 2 : stop < 7 ? 5 : stop < 10 ? 8 : 10;
const paths: Record<number, number[]> = {
  3: [0, 1, 2], 6: [0, 1, 2, 5, 4, 3], 9: [0, 1, 2, 5, 8, 7, 6, 3], 12: [0, 1, 2, 5, 8, 11, 10, 9, 6, 7, 4, 3],
};

export function waterTrace(stop: number, frame: number) {
  if (!Number.isInteger(stop) || stop < 0 || stop > lastHeat || !Number.isInteger(frame) || frame < 0) throw new RangeError("TRACE_FRAME");
  const r = waterHeating(energy[stop]);
  const liquid = Math.round(r.liquid * 12);
  const gas = Math.round(r.gas * 12);
  const ice = 12 - gas - liquid;
  const temperature = Math.round(r.temperature);
  const particles = Array.from({ length: 12 }, (_, i) => {
    const angle = frame * 2 + i;
    if (i < gas) {
      const col = (i + frame) % 3;
      const row = (Math.floor(i / 3) + frame) % (gas / 3);
      return { kind: "gaz", x: 66 + col * 112 + 20 * Math.cos(angle), y: 33 + row * 53 + 9 * Math.sin(angle) };
    }
    const local = i - gas;
    if (local < liquid) {
      const path = paths[liquid];
      const offset = path.indexOf(local);
      const slot = offset < 0 ? local : path[(offset + frame) % path.length];
      const row = Math.floor(slot / 3);
      return { kind: "sıvı", x: 147 + slot % 3 * 29 + row % 2 * 8 + 2 * Math.sin(angle),
        y: 193 - row * 28 + 2 * Math.cos(angle) };
    }
    const row = Math.floor((local - liquid) / 3);
    return { kind: "buz", x: 143 + local % 3 * 36 + 2.5 * Math.sin(angle),
      y: 193 - liquid / 3 * 28 - row * 35 + 2.5 * Math.cos(angle) };
  });
  const count = `${ice} buz · ${liquid} sıvı · ${gas} gaz`;
  const note = ice && liquid ? "Buz ve sıvı birlikteyken ısı alışverişi fazların payını değiştirir. Termometre 0 °C’de kalır."
    : gas && liquid ? "Kaynama sırasında verilen ısıyla daha fazla su buharlaşır. Isı çekersen buharın bir bölümü yoğuşur. İki hâl birlikteyken sıcaklık 100 °C’de kalır."
    : ice ? "Buzdaki moleküller düzenli konumlarının çevresinde titreşir."
    : gas ? "Buharda moleküller geniş aralıklarla yer değiştirir. Her biri hâlâ bir su molekülüdür."
    : "Sıvıda moleküller yakın kalırken komşu değiştirebilir. Tek fazda ısı verdiğinde sıcaklık artabilir.";
  return { stop, temperature, ice, liquid, gas, particles, count, note };
}

export function argonTrace(field: 1 | -1) {
  return Array.from({ length: argonNuclei + ionizedArgon }, (_, i) => {
    const row = Math.floor(i / 4);
    const col = i % 4;
    const type = (row + col) % 4;
    const charge = type === 0 ? 1 : type === 2 ? -1 : 0;
    return { x: 55 + col * 83, y: 33 + row * 52, charge, push: charge ? charge * field : 0 };
  });
}

export const boilingQuestion = {
  prompt: "Sabit basınçta kaynayan saf bir sıvıdan iki görüntü alınıyor. İkincisinde buhar payı daha fazla. İki görüntüde de sıvı ve buhar dengede. Ne söylenebilir?",
  options: [
    { text: "Sıcaklık artmıştır.", why: "Buhar payının artması daha çok sıvının gaz hâline geçtiğini gösterir. Saf sıvının kaynama sıcaklığı aynı basınçta sabit kalır." },
    { text: "Isı almış, sıcaklık aynı kalmıştır.", why: "Kaynama sürerken alınan enerji sıvının bir bölümünü buhara dönüştürür. Termometre bu sırada aynı değeri gösterir." },
    { text: "Isı alışverişi olmamıştır.", why: "Termometre aktarılan enerjiyi ölçmez. Buhar payının arttığını da hesaba kat." },
  ],
  correct: 1,
} as const;

const example: WorkedExample = {
  title: "İki karede de termometre sıfırı gösteriyor",
  prompt: "1 atm’deki saf su modelinde buzu gösteren işaretlerin sayısı ilk karede 9, ikinci karede 3. İki karede de sıcaklık 0 °C. Isı hangi yönde aktarıldı?",
  strategy: "Termometrenin yanında buz ve sıvı paylarını da oku.",
  steps: [
    { label: "İlk kare", explanation: "12 işaretin 9’u buzu, 3’ü sıvıyı gösteriyor." },
    { label: "İkinci kare", explanation: "Bu kez 3 işaret buzu, 9 işaret sıvıyı gösteriyor. Buz payı dörtte bire düşmüş." },
    { label: "Yönü belirle", explanation: "Buzun bir kısmı eridi. Örnek çevreden ısı aldı." },
  ],
  answer: "Çevreden su örneğine ısı aktarıldı. Erime sürerken sıcaklık sabit kaldı.",
  check: "Kareleri ters sırada okursan buz payı artar. Donarken örnek çevreye ısı verir.",
  pitfall: "Sıcaklık değişmediği için enerji de aktarılmadığını düşünmek.",
};

export const phaseTraceSupplement = {
  title: phaseTraceTitle, figureTitle: phaseTraceTitle, appendSection: true as const,
  paragraphs: [
    "Bir gram saf suyu 1 atm sabit basınçta, madde kaybı olmadan izliyorsun. Termometre sıcaklığı gösterir. Aynı değerde iki kare görürsen hangi hâlin payının arttığına bak.",
    "Çizimdeki 12 işaret, bir gram suyun hangi oranda buz, sıvı veya buhar hâlinde olduğunu gösterir. Örneğin 9 buz işareti, suyun dörtte üçünün buz olduğunu anlatır. İkinci görünümde başka bir maddeye, kısmen iyonlaşmış argona geç. Elektrik alanını ters çevirip pozitif iyon ve serbest elektrona etkiyen kuvvetleri karşılaştır.",
  ],
  summary: "Sabit basınçta saf madde erirken veya kaynarken ısı alır, iki faz dengedeyken sıcaklık sabittir. Plazmada pozitif iyonlara ve serbest elektronlara aynı elektrik alan zıt yönlerde kuvvet uygular.",
  examples: [example],
};
