import type { WorkedExample } from "./guides/types";

export const integralBoundsTitle = "Artan grafiği iki dikdörtgen toplamıyla sınırla";
export const integralBoundsExampleTitle = "Üç yükseklikten integral aralığını bul";
export const integralRegionsTitle = "Ortak alanı işaretleriyle topla";
export const integralRegionsExampleTitle = "İki integralde ortak alan neden yok olur?";

export function integralBounds(fraction: number) {
  const points: [number, number][] = [[0, 1], [0.5, 1 + 2 * fraction], [1, 3], [1.5, 3 + 2 * fraction], [2, 5]];
  const area = points.slice(1).reduce((sum, [x, y], index) => {
    const [previousX, previousY] = points[index];
    return sum + (x - previousX) * (previousY + y) / 2;
  }, 0);
  return { points, area, lower: 1 + 3, upper: 3 + 5 };
}

export function integralRegions(height: number) {
  const g: [number, number][] = [[0, 1], [2, 3], [4, 1]];
  const f: [number, number][] = [[2, 1], [4, 1 + height], [6, 1]];
  const crossingX = 2 + 4 / (2 + height);
  const crossing: [number, number] = [crossingX, 3 - (crossingX - 2)];
  const shared = crossing[1] - 1;
  const firstIntegral = -4;
  const secondIntegral = 2 * height;
  return {
    f,
    g,
    regions: [[g[0], g[1], crossing, f[0]], [f[0], crossing, g[2]], [crossing, f[1], f[2], g[2]]],
    areas: [-firstIntegral - shared, shared, secondIntegral - shared],
    firstIntegral,
    secondIntegral,
    sum: firstIntegral + secondIntegral,
  };
}

export const integralBoundsExample: WorkedExample = {
  title: integralBoundsExampleTitle,
  prompt: "f, [0, 2] aralığında sıkı artan ve sürekli. f(0) = 1, f(1) = 3, f(2) = 5. Belirli integral hangi iki değer arasındadır? 6 mümkün mü?",
  strategy: "Aralığı ikiye ayır. Her birim genişliğinde sol uç alt sınırı, sağ uç üst sınırı verir.",
  steps: [
    { label: "İki alt yüksekliği topla", explanation: "İlk parçanın içindeki değerler 1’den, ikinci parçadakiler 3’ten büyüktür. Genişlikler 1 olunca alt toplam 1 + 3 = 4.", figureTitle: integralBoundsTitle },
    { label: "İki üst yüksekliği topla", explanation: "İlk parçanın değerleri 3’ten, ikinci parçanın değerleri 5’ten küçüktür. Üst toplam 3 + 5 = 8. Bu eşitsizlikler iç noktalarda kesin olduğundan alan için sınırlar da kesindir." },
    { label: "Bir mümkün grafiği göster", explanation: "f(x) = 1 + 2x üç verileni de sağlar. İki yamuk alanı 2 ve 4, toplam 6." },
  ],
  answer: "4 < ∫₀² f(x) dx < 8. 6 mümkündür.",
  check: "Grafiğin ara noktalarını kaydırınca uç yükseklikler sabit kalır ve alan değişir.",
  pitfall: "Uç değerlerinin ortalaması yalnız doğrusal örnekte gerçek alanı verir. Sadece üç yükseklik alanı tek başına belirlemez.",
};

export const integralRegionsExample: WorkedExample = {
  title: integralRegionsExampleTitle,
  prompt: "Taban çizgisi h olsun. Şekilde g ile h arasındaki bölgeler A₁ ve A₂, f ile h arasındakiler A₂ ve A₃. Çizimin ilk ayarında, ∫₀⁴(h − g) dx + ∫₂⁶(f − h) dx kaçtır?",
  strategy: "Her farkta hangi grafiğin üstte olduğunu bul. A₂’nin iki integraldeki işaretlerini ayrı yaz.",
  steps: [
    { label: "İlk üçgeni eksi al", explanation: "0 ile 4 arasında h altta, g üstte. Üçgenin tabanı 4, yüksekliği 2. ∫₀⁴(h − g) dx = −4 = −A₁ − A₂.", figureTitle: integralRegionsTitle },
    { label: "İkinci üçgeni artı al", explanation: "2 ile 6 arasında f üstte. Üçgenin tabanı 4, yüksekliği ilk ayarda 4. ∫₂⁶(f − h) dx = 8 = A₂ + A₃." },
    { label: "Ortak bölgenin işaretlerini karşılaştır", explanation: "−A₂ ve +A₂ birbirini götürür. Geriye −4 + 8 = 4 kalır." },
  ],
  answer: "4 birim².",
  check: "Yüksekliği 2’ye düşürürsen iki üçgen alanı birbirine eşit olur ve işaretli toplam sıfıra iner.",
  pitfall: "İlk fark h − g olduğundan, birinci üçgenin geometrik alanı pozitif olsa da integrale katkısı negatiftir.",
};
