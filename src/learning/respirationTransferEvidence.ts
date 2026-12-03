import type { WorkedExample } from "./guides/types";

export const respirationTransferTitle = "Sitozolik NADH’ın kendisi iç zarı geçmez";

const respirationTransferExample: WorkedExample = {
  title: "Piruvatın yolu ile elektron eşdeğerinin yolunu ayır",
  prompt: "Bir çizimde glikolizden çıkan piruvat ve NADH aynı okla mitokondri matriksine gidiyor. Malat-aspartat mekiği çalışan bir ökaryot hücre için bu çizimi nasıl düzeltirsin?",
  strategy: "İç zarı geçen molekül ile başka bir moleküle aktarılan elektron eşdeğerini ayır.",
  steps: [
    { label: "Piruvatın girişi", expression: "Sitozoldeki piruvat → matriksteki piruvat", explanation: "Piruvat uygun taşıma sistemiyle iç zarı geçebilir." },
    { label: "Sitozolik NADH", expression: "Sitozolik NADH → sitozolik NAD⁺", explanation: "Sitozolik NADH’ın elektron eşdeğeri malat üzerinden aktarılır. NADH molekülünün kendisi iç zarı geçmez.", figureTitle: respirationTransferTitle },
    { label: "Matriksteki taşıyıcı", expression: "Matriksteki NAD⁺ → matriksteki NADH", explanation: "Bu mekikte matriksteki ayrı NAD⁺ havuzu indirgenir. Artık iç tarafta oluşan NADH elektronlarını zincire verebilir." },
  ],
  answer: "Piruvat için taşıma oku, NADH için malat üzerinden elektron eşdeğeri aktarımını gösteren ayrı bir ok çiz.",
  check: "Kendi molekülüyle taşınan piruvat, elektron eşdeğeriyle aktarılan sitozolik NADH katkısından ayrıldı.",
  pitfall: "Matrikste NADH oluştuğu için onu sitozolden gelen aynı NADH molekülü sanmak.",
};

export const respirationTransferSupplement = {
  title: respirationTransferTitle,
  figureTitle: respirationTransferTitle,
  paragraphs: [],
  summary: "Sitozolik NADH mitokondrinin iç zarından doğrudan geçmez. Malat-aspartat mekiğinde elektron eşdeğeri malat üzerinden aktarılır ve matrikste yeni NADH oluşur. Piruvatın kendi molekülü matrikse taşınır.",
  examples: [respirationTransferExample],
};
