import type { WorkedExample } from "./guides/types";

export const mitochondrionStructureTitle = "Mitokondrinin zarlarını ve bölmelerini tanı";

const structureExample: WorkedExample = {
  title: "Kristanın sağladığı alanı bul",
  prompt: "Bir mitokondri çiziminde dış zarın kapladığı alan sabit kalıyor. İç zar daha fazla kıvrım yapıyor. Elektron taşıma zinciri ve ATP sentaz için kullanılabilecek zar yüzeyi nasıl değişir?",
  strategy: "İç zar çizgisini takip et. Proteinlerin yerini bulduktan sonra kıvrımların hangi alana katkı verdiğini belirle.",
  steps: [
    {
      label: "İki zarı ayır",
      explanation: "Dış zar organeli çevreler. Kristalar matrikse doğru uzanan iç zar kıvrımlarıdır.",
      figureTitle: mitochondrionStructureTitle,
    },
    { label: "Proteinlerin yerini belirle", explanation: "Elektron taşıma zinciri ve ATP sentaz iç zar boyunca yer alır." },
    { label: "Yüzey alanı ile üretimi ayır", explanation: "Kıvrımlar, iç zar için daha geniş yüzey sağlayabilir. Gerçek ATP üretimi oksijen ve elektron taşıyıcılarının durumu gibi girdilere de bağlıdır." },
  ],
  answer: "Proteinler için kullanılabilecek iç zar yüzeyi artabilir.",
  check: "Çizimde iç zarın kıvrımlarını, dış zarı ve matriksi tek tek göster.",
  pitfall: "Tek başına daha çok kristadan belirli bir ATP miktarı çıkarma.",
};

export const mitochondrionStructureSupplement = {
  title: mitochondrionStructureTitle,
  figureTitle: mitochondrionStructureTitle,
  paragraphs: [],
  summary: "Dış zar organeli çevreler. İç zarın kıvrımları kristaları oluşturur. Zarlar arasındaki boşlukta protonlar birikebilir. İç zarın çevrelediği matriks DNA, ribozom ve çeşitli solunum enzimleri içerir.",
  examples: [structureExample],
};
