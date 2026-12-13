import type { WorkedExample } from "./guides/types";
import { controlledPair026, experimentGroups026 } from "./forge026BiologyA";

export const lightPairsTitle = "Işık süresini hangi gruplarla karşılaştıralım?";
export const controls = [0, 2] as const;
export const treatments = [1, 3] as const;
export type LightChoice = { control: 0 | 2; treatment: 1 | 3; answer?: boolean };
export const firstPair: LightChoice = { control: 0, treatment: 3 };
export const lightRows = controls.map((control, row) => controlledPair026(control, treatments[row], "light"));
export const lightContrast = lightRows.map(({ a, b, difference }) =>
  a.water + " mL için " + b.id + " − " + a.id + " = " + difference + " cm").join(". ") + ".";
export const groupName = (index: number) => {
  const group = experimentGroups026[index];
  return group.id + " · " + group.water + " mL";
};
export function compareLight({ control, treatment, answer }: LightChoice) {
  const pair = controlledPair026(control, treatment, "light");
  const { a, b, meanA, meanB, valid, difference } = pair;
  const matching = lightRows.find(row => row.b.id === b.id)!.a;
  const equation = b.id + " − " + a.id + " = " + meanB + " − " + meanA + " = " + String(difference).replace("-", "−") + " cm";
  const reason = valid
    ? "Su miktarı iki grupta da " + a.water + " mL. " + a.id + " kontrol grubudur. Su miktarı ise sabit tutulan değişkendir."
    : "Su miktarı da değişti (" + a.water + " ve " + b.water + " mL). Gözlenen farkı yalnız ışık süresine bağlayamayız. " + b.id + " ile aynı satırdaki " + matching.id + " grubunu kontrol olarak seç.";
  const feedback = answer === undefined ? "" : (answer === valid ? "Doğru. " : "Satırları yeniden incele. ") + reason;
  return { ...pair, equation, feedback };
}

export const lightPairsExample: WorkedExample = {
  title: "Işık süresi daha uzunken uzama neden daha az görünüyor?",
  prompt: "C grubunda ortalama uzama 7 cm, B grubunda 6 cm. Işık süresi C’de 4, B’de 8 saat. Bu iki gözlem daha uzun aydınlığın uzamayı azalttığını gösterir mi?",
  strategy: "Önce farkı hesapla. Ardından iki grubun su miktarlarını karşılaştır. Aynı ışık süresi farkını su miktarı eşitken de sınayabilirsin.",
  steps: [
    { label: "Gözlemi yaz", expression: "B − C = 6 − 7 = −1 cm", explanation: "B grubundaki ortalama uzama 1 cm daha az. Eksi işareti, bitkilerin kısaldığı anlamına gelmez." },
    { label: "İkinci farkı bul", explanation: "C grubunda 40 mL, B grubunda 20 mL su var. İki koşul birlikte değişti. Su miktarı bu karşılaştırmada karıştırıcı değişkendir." },
    { label: "B için uygun kontrolü seç", expression: "B − A = 6 − 4 = 2 cm", explanation: "A ve B aynı satırda, su miktarları 20 mL. Işık süresi 8 saat olan grupta ortalama uzama daha fazla." },
  ],
  answer: "Hayır. B ile C arasındaki fark tek başına ışık süresinin etkisini göstermez.",
  check: "40 mL satırında D ile C’yi karşılaştır. 11 − 7 = 4 cm. İki satırda da fark pozitif, büyüklüğü farklı.",
  pitfall: "En büyük ve en küçük ortalamayı seçmek de yanıltabilir. A ile D arasında 7 cm fark var ama su miktarı da değişiyor.",
};

export const lightPairsNote = {
  title: lightPairsTitle,
  figureTitle: lightPairsTitle,
  appendSection: true as const,
  paragraphs: [
    "Bir öğrenci en çok ve en az uzayan iki grubu seçip farkı ışığa bağladı. Bu yorumu sınamak için önce su miktarlarını oku. Işık süresi bağımsız değişken, ölçülen boy artışı bağımlı değişkendir.",
    "Dört grupta tür, başlangıç boyu, gözlem süresi ve tuz düzeyi aynı. Her grupta üç ayrı bitkinin kaç santimetre uzadığı kaydedilmiş. Üç değeri toplayıp üçe bölersen grubun ortalamasını bulursun.",
  ],
  summary: "Işık süresini karşılaştırırken 4 saat ışık alan kontrol grubuyla 8 saat ışık alan deney grubunu aynı su miktarında eşleştir. " + lightContrast + " A ile D arasında su da değiştiği için 7 cm farkın ne kadarının ışıktan kaynaklandığını söyleyemeyiz.",
  examples: [lightPairsExample],
};
