import { ebob034Pair } from "./ebobEkokSource034Model";
import type { GuideSection, WorkedExample } from "./guides/types";

export const ebobSpreadsheetTitle = "Elektronik tabloda EBOB ve EKOK";

// TTKB 2026, p. 127, 9.3.2.2(b). The function names are from Microsoft Excel's Turkish reference.
// https://support.microsoft.com/tr-tr/excel/functions/gcd-function
// https://support.microsoft.com/tr-tr/excel/functions/lcm-function
export const ebobSpreadsheetFormulas = {
  gcd: "=OBEB(A2:B2)",
  lcm: "=OKEK(A2:B2)",
};

export const ebobSpreadsheetCases = [ebob034Pair(72, 120), ebob034Pair(84, 126)];

const worksheetComparison: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Hücre", ...ebobSpreadsheetCases.map(({ a, b }) => `${a} ve ${b}`)],
  rows: [
    ["A2", ...ebobSpreadsheetCases.map(({ a }) => String(a))],
    ["B2", ...ebobSpreadsheetCases.map(({ b }) => String(b))],
    [`C2 · ${ebobSpreadsheetFormulas.gcd}`, ...ebobSpreadsheetCases.map(({ gcd }) => String(gcd))],
    [`D2 · ${ebobSpreadsheetFormulas.lcm}`, ...ebobSpreadsheetCases.map(({ lcm }) => String(lcm))],
  ],
};

const { a, b, gcd, lcm, quotients } = ebobSpreadsheetCases[1];
const recalculateWithNewInputs: WorkedExample = {
  title: "Hücreler değişince sonucu yeniden hesapla",
  prompt: `A2 hücresine ${a}, B2 hücresine ${b} yazılıyor. C2’de EBOB, D2’de EKOK için hangi formüller çalışır ve hangi sonuçlar çıkar?`,
  strategy: "Her iki formülde de sayıların yazılı olduğu A2:B2 aralığını kullan.",
  steps: [
    {
      label: "Girdileri yerleştir",
      explanation: `A2’ye ${a}, B2’ye ${b} yaz. Şekilde ikinci sayı çiftine geç.`,
      figureTitle: ebobSpreadsheetTitle,
    },
    { label: "C2’de EBOB’u bul", explanation: "OBEB iki sayıyı da kalansız bölen en büyük sayıyı verir.", expression: `${ebobSpreadsheetFormulas.gcd} → ${gcd}` },
    { label: "D2’de EKOK’u bul", explanation: "OKEK iki sayının da katı olan en küçük pozitif sayıyı verir.", expression: `${ebobSpreadsheetFormulas.lcm} → ${lcm}` },
  ],
  answer: `C2’de ${gcd}, D2’de ${lcm}.`,
  check: `${a} ÷ ${gcd} = ${quotients[0]} ve ${b} ÷ ${gcd} = ${quotients[1]}. ${lcm} ÷ ${a} = ${quotients[2]} ve ${lcm} ÷ ${b} = ${quotients[3]}.`,
  pitfall: "C2 veya D2’ye sonucu sabit yazarsan A2 ve B2 değiştiğinde hücre yeniden hesaplanmaz.",
};

export const ebobSpreadsheetSupplement = {
  title: ebobSpreadsheetTitle,
  figureTitle: ebobSpreadsheetTitle,
  paragraphs: [
    "A2 ve B2’ye birer pozitif tam sayı yaz. A2:B2, bu iki hücrenin oluşturduğu aralıktır. Türkçe Excel’de en büyük ortak bölen için OBEB, en küçük ortak kat için OKEK işlevi kullanılır.",
    `${ebobSpreadsheetFormulas.gcd} formülünü C2’ye, ${ebobSpreadsheetFormulas.lcm} formülünü D2’ye yaz. Sayı çiftini değiştir ve C2 ile D2’yi yeniden oku. Sonucu değiştirmen gerekmez. İki formül de aynı giriş hücrelerine bağlıdır.`,
  ],
  summary: `Türkçe Excel’de C2’ye ${ebobSpreadsheetFormulas.gcd}, D2’ye ${ebobSpreadsheetFormulas.lcm} yaz. A2 ve B2 değişince iki sonuç yeniden hesaplanır.`,
  appendSection: true as const,
  table: worksheetComparison,
  examples: [recalculateWithNewInputs],
};
