import type { GuideSection } from "./guides/types";

export const fetalTimingTitle = "Aynı gelişim için iki hafta sayımı";
export const cordBloodTitle = "Kordon kanındaki kan yapıcı kök hücreler";

export const fetalStages = [
  {
    name: "Fetal döneme geçiş",
    gestation: 10,
    detail: "Döllenmeden sonraki sekiz haftalık embriyonik dönem tamamlanır. Organların taslakları gelişmeye devam eder.",
  },
  {
    name: "Orta dönem",
    gestation: 16,
    detail: "Gövde ve uzuvlar daha belirgin hâle gelir. Hareketler ve refleksler gelişirken organlar olgunlaşmayı sürdürür.",
  },
  {
    name: "Büyüme sürüyor",
    gestation: 24,
    detail: "Fetüs büyür ve organları olgunlaşmaya devam eder. Böbreklerin ürettiği idrar amniyon sıvısına önemli katkı verir. İdrar üretimi bu haftada başlamaz.",
  },
] as const;

const fetalTimingTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Örnek dönem", "Klinik gebelik haftası", "Döllenme sonrası yaklaşık hafta"],
  rows: fetalStages.map(stage => [stage.name, String(stage.gestation), String(stage.gestation - 2)]),
};

export const fetalTimingSupplements = [
  {
    title: fetalTimingTitle,
    figureTitle: fetalTimingTitle,
    appendSection: true as const,
    table: fetalTimingTable,
    paragraphs: [
      "Klinik gebelik yaşı son âdet başlangıcından sayılır. Döllenme sonrası yaş için bu çizimde iki haftalık yaklaşık fark kullanılır. Her döngüde döllenmenin aynı günde olması gerekmez.",
      "Erken kalp taslağında kasılmalar döllenmeden sonraki dördüncü hafta civarında başlayabilir. Sonraki haftalarda dolaşım ve diğer organ sistemleri gelişmeye devam eder.",
      "Fetüsün böbrekleri ilk trimesterde idrar üretmeye başlar. Daha sonraki haftalarda bu sıvı amniyon sıvısının önemli bir kaynağı hâline gelir. Fetüsün gaz alışverişi plasenta üzerinden sürer.",
      "37 tamamlanmış klinik gebelik haftasından önceki canlı doğuma erken doğum denir. Yaklaşık 38 döllenme haftası ile 40 gebelik haftası farklı başlangıçlardan sayılır.",
    ],
    summary: "İki zaman çizgisinin başlangıcı farklıdır. Örnek modelde klinik haftadan iki çıkarınca döllenme sonrası yaklaşık yaş görünür.",
  },
  {
    title: cordBloodTitle,
    appendSection: true as const,
    paragraphs: [
      "Doğumdan sonra kordon ve plasentada kalan kan, kan yapıcı kök hücreler içerebilir. Uygun eşleşme ve tıbbi değerlendirme ile bu hücreler belirli kan veya bağışıklık sistemi hastalıklarında nakil için kullanılabilir.",
      "Bağışlanan kordon kanı uygun koşullarda dondurularak saklanabilir.",
      "Kök hücre bulunması, her hastalık için tedavi olanağı anlamına gelmez. Buradaki konu kordonun damar işlevi ile kordon kanındaki hücrelerin olası kullanımını ayırmaktır.",
    ],
    summary: "Kordon kanındaki bazı hücreler yeni kan hücreleri oluşturabilir. Belirli nakil uygulamalarında uygunluk değerlendirilir.",
  },
];
