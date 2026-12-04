import type { GuideSection } from "./guides/types";

export const arteryNarrowingTitle = "Arterin daralması ve tıkanması";
export const circulationEventsTitle = "Dolaşımda olayın nerede olduğunu bul";

const circulationEvents: NonNullable<GuideSection["table"]> = {
  layout: "table",
  rowHeaders: true,
  headers: ["Olay", "Nerede?", "Ne değişir?"],
  rows: [
    [
      "Ateroskleroz",
      "Arter duvarı",
      "Plak, kanın geçtiği açıklığı daraltabilir.",
    ],
    [
      "Varis",
      "Toplardamar",
      "Kapak çalışması bozulunca geriye kaçış ve genişleme görülebilir.",
    ],
    [
      "Kalp krizi",
      "Koroner dolaşım",
      "Oksijeni azalan kalp kası zarar görebilir.",
    ],
    [
      "İnme",
      "Beyin dolaşımı",
      "Tıkanma ya da kanama beyin dokusuna zarar verebilir.",
    ],
  ],
};

export const circulationMechanismSupplements = [
  {
    title: arteryNarrowingTitle,
    figureTitle: arteryNarrowingTitle,
    appendSection: true as const,
    paragraphs: [
      "Bir atardamarın içinde kanın geçtiği boşluğa lümen denir. Aterosklerozda bir plak damar duvarında gelişir ve bu açıklığın bir bölümünü kaplayabilir. Pıhtı lümeni kısmen ya da tamamen kapatabilir. Çizimde akış okunun nereye kadar ilerlediğine bak.",
      "Trombüs, oluştuğu damardaki pıhtıdır. Bir parçası kopup kanla taşınırsa embolüs olabilir. Parçanın başka yerde akışı kesmesi emboli örneğidir.",
    ],
    summary:
      "Plak arter duvarında, pıhtı kanın geçtiği boşlukta gösterilir. Tıkanan yolun ilerisindeki doku daha az kan alabilir.",
  },
  {
    title: circulationEventsTitle,
    appendSection: true as const,
    paragraphs: [
      "Bir soruda önce etkilenen damarı veya dokuyu bul. Damar duvarında plak, toplardamar kapağında kaçak, kalp kasına giden kanın azalması ve beyin damarında akışın bozulması ayrı durumlardır.",
    ],
    summary:
      "Önce sorunun etkilenen yapısını bul. Sonra duvar, kapak, kan akışı ve doku etkisini ayır.",
    table: circulationEvents,
  },
];
