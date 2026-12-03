import type { GuideSection, WorkedExample } from "./guides/types";

export const polygonRuleTitle = "Şeklin tarif ettiği işlemi kenarlardan oku";
export const carryValuesTitle = "Aynı harfi her basamakta aynı rakamla değiştir";
export const fourOperationBoardTitle = "Dört işlemde ortak rakam havuzunu takip et";

export const polygonSquare = { vertices: [2, 6, 9, 3], center: 4 };
export const polygonTriangle = (x: number) => ({ vertices: [1, 8, x], center: 2 });
export function polygonValue(vertices: readonly number[], center: number) {
  const differences = vertices.map((value, index) => Math.abs(value - vertices[(index + 1) % vertices.length]));
  return { differences, value: differences.reduce((sum, difference) => sum + difference, center) };
}

export const polygonRuleExample: WorkedExample = {
  title: "Bir kareyle üçgeni aynı işlem değeriyle eşleştir",
  prompt: "Her kenarın ucundaki sayılar arasındaki uzaklıkları topla ve ortadaki sayıyı ekle. Kenarları boyunca 2, 6, 9, 3 ve ortasında 4 yazan karenin değeri, çevresinde 1, 8, x ve ortasında 2 olan üçgeninkine eşit. x, 8’den büyük bir tam sayı. x kaç?",
  strategy: "Önce karenin değerini hesapla. Üçgende x’in 8’den büyük olmasını uzaklıkları işaretle yazmak için kullan.",
  steps: [
    { label: "Karede dört kenarı dolaş", explanation: "Ardışık uzaklıklar 4, 3, 6 ve 1. Ortadaki 4’ü de ekle.", expression: "4 + 3 + 6 + 1 + 4 = 18", figureTitle: polygonRuleTitle },
    { label: "Üçgenin uzaklıklarını yaz", explanation: "1 ile 8 arası 7. x büyük olduğu için 8 ile x arası x − 8, x ile 1 arası x − 1.", expression: "7 + (x − 8) + (x − 1) + 2 = 2x" },
    { label: "İki değeri eşitle", explanation: "Üçgende x = 9 için uzaklıklar 7, 1, 8 ve merkez 2. Toplam 18.", expression: "2x = 18 ⇒ x = 9" },
  ],
  answer: "x = 9",
  check: "9, 8’den büyük. Her kenarı bir kez saydık ve iki şeklin değeri 18 oldu.",
  pitfall: "Son köşeden ilk köşeye dönülen kenarı da topla. Köşe sayısını kendi başına işlem kuralı olarak kullanma.",
};

export const carryLetters = [["A", "B", "A"], ["B", "C", "C"], ["", "C", "A"]] as const;
export const carryTarget = 1202;
export const carrySolution = { A: 3, B: 7, C: 6 } as const;
type CarryColumn = { name: string; addends: number[]; incoming: number; outgoing: number; digit: number };
export const carryColumns = ["Birler", "Onlar", "Yüzler"].reduce<CarryColumn[]>((columns, name, index) => {
  const addends = carryLetters.flatMap(row => {
    const letter = row[2 - index];
    return letter ? [carrySolution[letter]] : [];
  });
  const incoming = columns.at(-1)?.outgoing ?? 0;
  const sum = addends.reduce((total, digit) => total + digit, incoming);
  columns.push({ name, addends, incoming, outgoing: Math.floor(sum / 10), digit: sum % 10 });
  return columns;
}, []);
export const carryValuesExample: WorkedExample = {
  title: "Sütunlardaki eldeyi bul ve harfleri yerleştir",
  prompt: "ABA + BCC + CA = 1202. A, B ve C birbirinden farklı, sıfırdan büyük rakamlar. A + B + C kaç?",
  strategy: "Birler sütunundan C’nin adaylarını çıkar. Onlar ve yüzler sütunundaki eldelerle aynı harflerin değerlerini denetle.",
  steps: [
    { label: "Birler sütununu kur", explanation: "İki A ve bir C toplanıyor. Toplam 2, 12 veya 22 olabilir, çünkü birler basamağı 2.", expression: "2A + C = 2 + 10e₁", figureTitle: carryValuesTitle },
    { label: "Onlar ve yüzleri bağla", explanation: "Onlarda B + 2C ve birlerden gelen elde var. Birler dışında kalan üç basamak 120 olduğundan, yüzlerde A + B ile onlardan gelen elde 12 eder.", expression: "B + 2C + e₁ = 10e₂ ve A + B + e₂ = 12" },
    { label: "Rakam koşullarını uygula", explanation: "Birler toplamı en az 3, dolayısıyla e₁ 1 veya 2. Onlar sütununun toplamı pozitif ve 0 ile biter, dolayısıyla e₂ 1 veya 2. Birler ve yüzler denklemlerinden C = 2 + 10e₁ − 2A ve B = 12 − e₂ − A yaz. Bu değerleri onlar denklemine koy. e₁ = 1 ve e₂ = 2 için A = 3 çıkar. Diğer üç elde çifti kesirli A verir. Ardından B = 7, C = 6 bulunur.", expression: "5A = 16 + 21e₁ − 11e₂" },
  ],
  answer: "A + B + C = 16",
  check: "3, 7 ve 6 birbirinden farklı. Eldeler sırasıyla 1, 2 ve 1.",
  pitfall: "Üç rakamın toplamında elde 2 olabilir. Bir harfin başka sütunda değişmesine izin verme.",
};

export const operationRows = [
  { operation: "×", total: 14, solution: [2, 7], label: "Çarpım" },
  { operation: "÷", total: 3, solution: [3, 1], label: "Bölüm" },
  { operation: "+", total: 11, solution: [5, 6], label: "Toplam" },
  { operation: "−", total: 4, solution: [8, 4], label: "Fark" },
];
export const operationBoardTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Satır", "İşlem", "Sonuç"],
  rows: operationRows.map(({ label, operation, total }) => [label, operation, String(total)]),
};
export const operationBoardExample: WorkedExample = {
  title: "Her rakam yalnız bir işlem kutusuna girsin",
  prompt: "1’den 8’e kadar olan rakamların her biri bir kez yerleştirilecek. İkişer kutulu dört satırda çarpım 14, bölüm 3, toplam 11 ve fark 4. Bölünen ile fark satırındaki eksilenin çarpımı kaç?",
  strategy: "Adayı en az olan satırdan başla. Her yerleştirmeden sonra kullanılan rakamları havuzdan düş.",
  steps: [
    { label: "Çarpımı yerleştir", explanation: "14’ün iki çarpanı 1 ve 14 veya 2 ve 7. 14 havuzun dışında olduğundan 2 ve 7 kullanılır.", figureTitle: fourOperationBoardTitle },
    { label: "Bölüm ile farkı kur", explanation: "Bölüm için 3 ÷ 1 ve 6 ÷ 2 var. 2 kullanıldı, bu yüzden bölünen 3. Kalan 4, 5, 6 ve 8 arasındaki 4 farkını yalnız 8 − 4 verir." },
    { label: "Toplamı ve sorulanı denetle", explanation: "5 ve 6 toplamda 11 olur. İstenen satırların solundaki rakamlar 3 ve 8.", expression: "3 × 8 = 24" },
  ],
  answer: "24",
  check: "Dört sonuç tutuyor. 1’den 8’e kadar her rakam bir kez kullanıldı.",
  pitfall: "Bölme ve çıkarmada yerleri ters çevirme. Çarpma ve toplamada ise yer değiştirmek aynı çözüm düzenini verir.",
};
