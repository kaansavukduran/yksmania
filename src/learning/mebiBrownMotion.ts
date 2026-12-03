import type { GuideSection } from "./guides/types";

export const brownMotionTitle = "Ortalama enerji, hız ve hareket";

type Position = readonly [number, number];

export const gasAndTracerPaths = [
  {
    name: "Gaz molekülü",
    path: [[0.75, 0.75], [2.0, 1.4], [3.4, 2.95], [4.75, 1.85], [5.7, 2.35]] as const,
    description: "Tek bir gaz molekülü, çarpışmalar arasında doğrusal yol alır ve çarpışmada yön değiştirebilir.",
  },
  {
    name: "Askıdaki izleyici",
    path: [[0.75, 1.25], [1.34, 2.2], [2.15, 1.7], [2.70, 2.5], [3.56, 1.19]] as const,
    description: "Akışkan moleküllerinin eşit olmayan çarpışmaları, daha büyük askıdaki taneciğin düzensiz hareketine yol açar. Bu hareket Brown hareketidir.",
  },
] satisfies ReadonlyArray<{ name: string; path: readonly Position[]; description: string }>;

export const motionTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["İzlenen", "Yön değişiminin nedeni", "Modelin gösterdiği"],
  rows: [
    ["Gaz molekülü", "Molekülün başka bir tanecikle veya çeperle çarpışması", "Çarpışmaların arasındaki doğrusal parçalar"],
    ["Askıdaki büyük izleyici", "Akışkan moleküllerinin değişen toplam etkisi", "Eş zaman aralıklarında kaydedilen düzensiz konumlar"],
  ],
};
