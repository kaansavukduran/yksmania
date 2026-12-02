import type { GuideSection, WorkedExample } from "./guides/types";
import { circle, fmt, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const compositionFromGraphTitle = "İlk çıktıyı ikinci grafiğe taşı";
export const compositionFromGraphExampleTitle = "Aynı giriş, iki bileşke sırası";

const f = (x: number) => 1 + x / 2;
const g = (x: number) => 3 - x;
const order = [{ first: "g", second: "f", inner: g, outer: f }, { first: "f", second: "g", inner: f, outer: g }] as const;

export function compositionValues(x: number, step: number) {
  const { first, second, inner, outer } = order[step];
  const intermediate = inner(x);
  return { first, second, intermediate, output: outer(intermediate) };
}

export const compositionFromGraphFigure: FigureDef = {
  caption: "İlk grafik bir çıktı verir. Kesikli yatay yol bu çıktıyı y = x doğrusuna taşır. Aynı sayı ikinci grafiğin girdisi olur.",
  alt: "Aynı koordinat düzleminde artan f, azalan g ve kesikli y = x doğrusu var. Seçili işlemde ilk değer yatay taşınır ve ikinci fonksiyondan çıktı alınır. Girdi ve iki çıktı metinde okunur.",
  param: { label: "Girdi", min: 0.2, max: 0.8, step: 0.1, init: 0.4 },
  steps: ["Önce g, sonra f", "Önce f, sonra g"],
  draw: (x, step) => {
    const { first, second, intermediate, output } = compositionValues(x, step);
    const firstPoint = v(x, intermediate);
    const transfer = v(intermediate, intermediate);
    const result = v(intermediate, output);
    return {
      els: [
        seg(v(0, 0), v(3.3, 0)), seg(v(0, 0), v(0, 3.3)),
        txt(v(3.25, 0), "x", "s"), txt(v(0, 3.25), "y", "w"),
        seg(v(0, 0), v(3, 3), { tone: "muted", dash: true }),
        seg(v(0, f(0)), v(3, f(3)), { tone: "c" }),
        seg(v(0, g(0)), v(3, g(3)), { tone: "b" }),
        txt(v(3, f(3)), "f", "e", { bold: true }), txt(v(0.5, g(0.5)), "g", "nw", { bold: true }),
        seg(v(x, 0), firstPoint, { tone: "a", dash: true }),
        seg(firstPoint, transfer, { tone: "a", dash: true }),
        seg(transfer, result, { tone: "a", dash: true }),
        circle(firstPoint, 0.055, { tone: "a", fill: "a", bold: true }),
        circle(result, 0.07, { tone: "a", fill: "a", bold: true }),
      ],
      readout: [
        `${first}(${fmt(x, 2)}) = ${fmt(intermediate, 2)}. Bu değer ${second} fonksiyonuna girer.`,
        `${second}(${fmt(intermediate, 2)}) = ${fmt(output, 2)}.`,
      ],
    };
  },
};

const example: WorkedExample = {
  title: compositionFromGraphExampleTitle,
  prompt: "0 ≤ x ≤ 3 aralığında f(x) = 1 + x/2, g(x) = 3 − x. x = 0,4 için f(g(x)) ve g(f(x)) sonuçlarını karşılaştır.",
  strategy: "İçte yazılan fonksiyonu önce uygula. Çıktıyı ikinci fonksiyonun yatay eksenine taşı.",
  steps: [
    { label: "g’den f’ye geç", explanation: "g(0,4) = 2,6. Bu değer f’nin girdisi olur ve f(2,6) = 2,3 çıkar.", figureTitle: compositionFromGraphTitle },
    { label: "f’den g’ye geç", explanation: "f(0,4) = 1,2. Bu değer g’nin girdisi olur ve g(1,2) = 1,8 çıkar.", figureTitle: compositionFromGraphTitle },
    { label: "İki sonucu karşılaştır", explanation: "1,8 < 2,3. Aynı girdide bileşkenin sırası sonucu değiştirdi." },
  ],
  answer: "g(f(0,4)) = 1,8 < f(g(0,4)) = 2,3.",
  check: "Ara çıktılar 1,2 ve 2,6. İkisi de ikinci kuralın tanım aralığı [0,3] içinde.",
  pitfall: "Önce dışta yazılan kuralı uygulamak veya ara çıktıyı eski girdiyle karıştırmak.",
};

export const compositionFromGraphSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: compositionFromGraphTitle,
  figureTitle: compositionFromGraphTitle,
  paragraphs: [
    "Bileşkede ilk fonksiyonun ürettiği değer, ikinci fonksiyonun yatay ekseninde aranır. y = x çizgisi aynı sayıyı bir eksenden diğerine taşımaya yardım eder.",
    "İşlem sırası değiştiğinde hangi grafiğin ilk çıktıyı verdiği de değişir. Her ikinci girdinin kendi grafiğinin tanım aralığında kaldığını denetle.",
  ],
  summary: "İçteki kuralı önce oku. Çıktısını ikinci grafiğin girdisi yap ve iki bileşkeyi ayrı hesapla.",
  appendSection: true,
  examples: [example],
};
