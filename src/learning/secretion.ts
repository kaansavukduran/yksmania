import type { WorkedExample } from "./guides/types";

export const secretionTitle = "Salgı proteini hücreden nasıl çıkar?";
const steps = [
  [
    "Granüllü ER",
    "Ribozom amino asitleri birbirine bağlar. Bu salgı proteini yapılırken endoplazmik retikulumun (ER) içine geçer. Yüzeye bağlı ribozomlar ER’ye granüllü görünüm verir.",
    66,
    62,
  ],
  [
    "Taşıma keseciği",
    "ER zarından küçük bir kese tomurcuklanır. Protein kesenin içindedir. Sitoplazmaya dökülmeden Golgi’ye taşınır.",
    145,
    90,
  ],
  [
    "Golgi aygıtı",
    "Taşıma keseciği Golgi’nin giriş yüzüyle kaynaşır. Protein burada değişiklik geçirebilir. Golgi, hücre dışına gönderilecek ürünü ayırıp paketler.",
    226,
    126,
  ],
  [
    "Salgı keseciği",
    "Golgi’nin çıkış yüzünden ayrılan kesecik hücre zarına gelir. Protein hâlâ keseciğin içindedir. Zara yaklaşmak, dışarı çıkmak için yeterli mi?",
    128,
    192,
  ],
  [
    "Hücre dışı",
    "Kesecik zarı hücre zarıyla kaynaşır. Kesenin içi dış ortama açılır. Proteinin bu yolla salınmasına ekzositoz denir.",
    128,
    265,
  ],
] as const;

export function secretionAt(index: number, blocked: boolean) {
  const last = steps.length - 1;
  const held = index === last && blocked;
  const [name, explanation, x, y] = steps[held ? last - 1 : index];
  return {
    name,
    x,
    y,
    held,
    released: !held && index === last,
    explanation: held
      ? "Protein üretildi ve paketlendi. Kaynaşma engellendiği için kesecik kapalı kaldı. Protein salgı keseciğinin içinde kaldı."
      : explanation,
  };
}
export const secretionSteps = steps.map(([name]) => name);

const example: WorkedExample = {
  title: "Üretim mi, çıkış mı aksadı?",
  prompt:
    "Bir bez hücresinde işaretli proteinler salgı keseciklerine ulaşıyor. Kesecikler hücre zarının hemen altında birikiyor. Hücre dışında işaret görülmüyor. Son kaynaşma mı, protein üretimi mi durmuş olabilir?",
  strategy:
    "Proteinin ulaştığı son bölmeyi bul. Oraya gelene kadar gerçekleşmiş olması gereken adımları ele.",
  steps: [
    {
      label: "İşareti bul",
      explanation:
        "İşaretli protein keseciğin içinde. Demek ki ribozom çalışmış ve paketleme gerçekleşmiş.",
    },
    {
      label: "Son sınırı incele",
      explanation:
        "Kesecik ve hücre zarı kaynaşmadan bu yolun içeriği dış ortama boşalamaz.",
    },
  ],
  answer: "İki olasılık içinde bulgu, son kaynaşmanın durmasıyla uyumludur.",
  check:
    "Üretim baştan durmuş olsaydı yeni işaretli protein keseciğe ulaşamazdı.",
  pitfall: "Salgı görülmeyince doğrudan ribozomu sorumlu tutmak.",
};
export const secretionSupplement = {
  title: secretionTitle,
  figureTitle: secretionTitle,
  appendSection: true as const,
  examples: [example],
  paragraphs: [
    "Tükürük bezindeki bir hücrenin ürettiği amilaz enzimi ağızda nişastanın sindirimine yardım eder. Bu proteinin işe yarayacağı yer hücrenin dışıdır.",
    "Zarla çevrili küçük bir taşıma kesesine vezikül denir. Şemada yıldızla işaretli proteini izle. Önce normal yolu tamamla. Sonra yalnız son kaynaşmayı engelle ve yıldızın hangi tarafta kaldığına bak.",
    "Bu, hayvan hücresinde klasik salgı yolunun basitleştirilmiş bir kesitidir. Sitoplazmada görev yapan pek çok protein serbest ribozomlarda üretilir ve bu yoldan geçmez.",
  ],
  summary:
    "Salgı proteini granüllü ER’ye bağlı ribozomda yapılır. Taşıma keseciğiyle Golgi’ye ulaşır. Salgı keseciğinin hücre zarıyla kaynaşması içeriği dışarı bırakır.",
};
