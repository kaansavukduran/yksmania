import type { WorkedExample } from "./guides/types";

export const graphiteLayersTitle = "Grafitte bağlar ve tabakalar farklı roller taşır";
export const graphiteLayersExampleTitle = "Kalem izinde hangi bağlar korunur?";

type Site = readonly [number, number];
const ring: readonly Site[] = [[0, 2], [-1, 1], [-1, -1], [0, -2], [1, -1], [1, 1]];
export const graphiteCenter: Site = [1, 1];
export const graphiteBonds = [...new Map(
  [0, 2, 4].flatMap((offset) => {
    const sites = ring.map(([x, y]): Site => [x + offset, y]);
    return sites.map((site, index) => {
      const next = sites[(index + 1) % sites.length];
      const id = [site.join(","), next.join(",")].sort().join("/");
      return [id, [site, next] as const] as const;
    });
  }),
).values()];

export function sameSite(a: Site, b: Site) {
  return a[0] === b[0] && a[1] === b[1];
}

export const graphiteNeighbors = graphiteBonds.flatMap(([a, b]) =>
  sameSite(a, graphiteCenter) ? [b] : sameSite(b, graphiteCenter) ? [a] : [],
);

export const graphiteLayersExample: WorkedExample = {
  title: graphiteLayersExampleTitle,
  prompt: "Grafitli kalem kâğıtta iz bırakıyor. Modelde işaretli iç karbon kaç komşuya bağlıdır? İki tabaka kayınca bu sayı değişir mi?",
  strategy: "Önce tek tabakadaki bağları say. Sonra alt tabakayı kaydırırken üstteki aynı atomu izle.",
  steps: [
    { label: "Üç komşuyu say", explanation: "İşaretli karbonun aynı düzlemde üç ayrı komşusu var.", figureTitle: graphiteLayersTitle },
    { label: "Alt tabakayı kaydır", explanation: "Sürgüyü hareket ettirince iki tabaka birbirine göre yer değiştirir. Aynı tabaka içindeki üç çizgi korunur.", figureTitle: graphiteLayersTitle },
  ],
  answer: "Karbonun üç kovalent bağı aynı kalır. Tabakalar arasındaki daha zayıf etkileşimler kaymaya izin verir.",
  check: "Alt tabakayı sola ve sağa kaydır. İşaretli karbonun komşularını her iki konumda yeniden say.",
  pitfall: "Tabakalar arası yakınlık, tabaka içinde çizilmiş bir kovalent bağ anlamına gelmez.",
};
