import type { GuideSection, WorkedExample } from "./guides/types";

export const tsunamiTitle = "Deniz tabanından kıyıya tsunami";
export const tsunamiDrawdownTitle = "Kıyıya önce çukur ulaşırsa";
export const tsunamiArrivalTitle = "Kıyıya önce tepe ulaşırsa";

export const tsunamiStages = [
  {
    label: "Deniz tabanı yer değiştirir",
    detail: "Örnekte deniz tabanının bir bölümü aniden yükselir. Üstündeki su sütunu da yer değiştirir.",
  },
  {
    label: "Dalga açığa ve kıyıya yayılır",
    detail: "Dalga enerjisi iki yöne yayılabilir. Açık denizde dalga boyu uzun, yüzey değişimi görece küçük olabilir.",
  },
  {
    label: "Kıyıya önce çukur ulaşır",
    detail: "Bir dalga çukuru önce ulaşırsa kıyıda su aniden çekilebilir. Çekilme, bazı tsunamilerde görülen bir uyarı işaretidir.",
  },
  {
    label: "Kıyıya önce tepe ulaşır",
    detail: "Bir dalga tepesi önce ulaşırsa kıyıda su hızla yükselebilir. Önceden su çekilmesi gerekmez.",
  },
] as const;

export const tsunamiSection: GuideSection = {
  title: tsunamiTitle,
  figureTitle: tsunamiTitle,
  paragraphs: [
    "Bir denizaltı depremi deniz tabanını aniden yukarı veya aşağı oynattığında üstteki su büyük ölçekte yer değiştirebilir. Bu değişim bir dalga dizisi başlatabilir. Denizaltı heyelanı ve volkanik olaylar da suyu yerinden oynatarak tsunami oluşturabilir.",
    "Tsunami dalgaları açık suda uzun dalga boyuyla ilerleyebilir. Sığ kıyı sularına yaklaşırken hızları düşer ve dalga yüksekliği artabilir. Şeklin son iki seçeneği iki farklı ilk varış biçimidir.",
    "Kıyıda kuvvetli veya uzun sarsıntı, alışılmadık ani su çekilmesi ya da yükselmesi doğal uyarı olabilir. Böyle bir durumda sarsıntı geçince tahliye işaretlerini izleyerek kıyıdan uzaklaş ve yüksek bir yere yönel. Resmî güvenli dönüş bildirimi gelene kadar kıyıya dönme.",
  ],
};

export const tsunamiExample: WorkedExample = {
  title: "Kıyıda su geri çekilmeden tsunami ulaşabilir mi?",
  prompt: "Kuvvetli bir denizaltı depreminden sonra A kıyısına dalganın çukuru, B kıyısına tepesi önce ulaşıyor. İlk su seviyesi değişimi iki kıyıda aynı mı görünür?",
  strategy: "Bir dalganın çukuru ile tepesinin ortalama su yüzeyine göre konumunu karşılaştır.",
  steps: [
    { label: "A kıyısı", explanation: "Çukur ortalama yüzeyin altında. Sığ kıyıda su çekilebilir.", figureTitle: tsunamiDrawdownTitle },
    { label: "B kıyısı", explanation: "Tepe ortalama yüzeyin üstünde. İlk değişim yükselme olabilir.", figureTitle: tsunamiArrivalTitle },
  ],
  answer: "A’da ilk değişim çekilme, B’de yükselme olabilir.",
  check: "İlk varış seçeneklerini şekil üzerinde ayrı aç. Her birinde suyun eski kıyı çizgisine göre yerini karşılaştır.",
  pitfall: "Su çekilmesini beklemek tehlikeyi kaçırabilir. Doğal veya resmî uyarılar varsa tahliye yolunu izle.",
};
