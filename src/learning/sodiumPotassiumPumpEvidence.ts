import type { WorkedExample } from "./guides/types";

export const sodiumPotassiumPumpTitle = "Zar pompasında sodyum ve potasyumu say";

const netChargeExample: WorkedExample = {
  title: "Pompa çalışınca hangi yöne daha çok yük gider?",
  prompt: "Bir pompa çevriminde üç Na⁺ hücre dışına, iki K⁺ hücre içine taşınıyor. Bir çevrimde net pozitif yük hangi yöne ve kaç birim taşınır?",
  strategy: "Dışarı taşınan ve içeri taşınan pozitif yükleri ayrı say.",
  steps: [
    { label: "Dışarı giden yük", explanation: "Üç Na⁺, dışarıya üç birim pozitif yük taşır.", figureTitle: sodiumPotassiumPumpTitle },
    { label: "İçeri giren yük", explanation: "İki K⁺, içeriye iki birim pozitif yük taşır." },
    { label: "Net yönü bul", expression: "3 − 2 = 1", explanation: "Dışa hareket içe hareketten bir pozitif yük fazladır." },
  ],
  answer: "Net bir birim pozitif yük dışarı taşınır.",
  check: "Her iki iyon da +1 yüklüdür. Farkı oluşturan, taşınan iyonların sayısı ve yönüdür.",
  pitfall: "Pompanın bir çevrimde taşıdığı net yükten zarın dinlenme gerilimini tek başına hesaplamak.",
};

export const sodiumPotassiumPumpSupplement = {
  title: sodiumPotassiumPumpTitle,
  figureTitle: sodiumPotassiumPumpTitle,
  paragraphs: [
    "Nöron zarının iki yanında iyon yoğunluğu farklıdır. Na⁺ genellikle dışarıda, K⁺ içeride daha yoğundur. Pompa ATP kullanarak bir çevrimde üç Na⁺ iyonunu dışarı, iki K⁺ iyonunu içeri taşır ve bu farkların sürmesine yardım eder.",
    "İmpuls grafiğini okurken pompayla kanalları ayır. Grafikteki hızlı yükselme ve düşme, voltaj kapılı kanallardan geçen iyonlarla ilişkilidir. Pompa iyon yoğunluklarının korunmasına daha uzun süreçte katkı verir.",
  ],
  summary: "Pompa her ATP ile üç Na⁺ iyonunu dışarı, iki K⁺ iyonunu içeri taşır. Bir çevrimde net bir pozitif yük dışarı gider. Hızlı aksiyon potansiyeli evreleri voltaj kapılı kanallarla ilişkilidir.",
  appendSection: true as const,
  examples: [netChargeExample],
};
