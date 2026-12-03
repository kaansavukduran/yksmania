export const pollinationToSeedTitle = "Tozlaşmadan tohuma giden yolu izle";

export const fertilizationProducts = [
  { target: "Yumurta", maternal: 1, paternal: 1, name: "Zigot" },
  { target: "İki polar çekirdek", maternal: 2, paternal: 1, name: "Endosperm öncülü" },
];

export const pollinationToSeedStages = [
  { title: "Tozlaşma", detail: "Polen tepeciğe ulaştı. Henüz tüp oluşmadı ve sperm çekirdekleri hedeflerine ulaşmadı." },
  { title: "Polen tüpü", detail: "Uygun polen çimlenir. Tüp hücresinin uzantısı dişicik borusu içinden yumurtalığa doğru ilerler." },
  { title: "Mikropile giriş", detail: "Polen tüpü tohum taslağının mikropil açıklığından girer. İki sperm hücresi embriyo kesesine taşınır." },
  { title: "Çift döllenme", detail: "Bir sperm yumurtayla birleşir. Diğeri iki polar çekirdeğin bulunduğu merkez hücreyle birleşir. Ürünler zigot ve birincil endosperm çekirdeğidir." },
  { title: "Tohum gelişimi", detail: "Zigot embriyoya, birincil endosperm çekirdeği besi dokusuna gelişir. Tohum kabuğu ana bitkinin tohum taslağı örtülerinden oluşur." },
];

export const pollinationToSeedSupplement = {
  title: pollinationToSeedTitle, figureTitle: pollinationToSeedTitle, appendSection: true as const,
  paragraphs: [
    "Kendi kendine tozlaşmada polen aynı çiçeğe veya aynı bireyin başka çiçeğine ulaşabilir. Çapraz tozlaşmada polen aynı türün farklı bireyleri arasında taşınır. Bir böcek veya rüzgâr poleni taşısa da tepecikteki polen tek başına döllenmeyi göstermez.",
    "Dişicik borusu dişi organın bir parçasıdır. Polen tüpü ise polen tanesinden gelişir ve bu dokunun içinde ilerler. Tepecik, tohum taslağının açıklığı olan mikropilden ayrıdır.",
    "Tipik çift döllenmede zigot iki kromozom takımı, birincil endosperm çekirdeği üç takım alır. İki sperm aynı hedefe gitmez. Tohum kabuğuna sperm çekirdeği katılmaz. Döllenmeden sonraki tohum gelişimi ve uygun koşullardaki çimlenme farklı zamanlarda gerçekleşir.",
  ],
  summary: "Tepeciğe varıştan sonra tüp mikropile ilerleyebilir. İki sperm ayrı hedeflere ulaşır. Embriyo ve besi dokusu farklı ürünlerden gelişir.",
};
