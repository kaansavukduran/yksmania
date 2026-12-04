export const phosphateNumberTitle = "Fosfat sayısı değişince adı ne olur?";
export const atpCycleTitle = "Hidroliz ve sentez: net tepkimeyi ve enerji yönünü birlikte oku";
export const substratePhosphateTitle = "Substrat düzeyinde fosforilasyon: fosfat doğrudan aktarılır";
export const lightPhosphorylationTitle = "Fotofosforilasyon: ilk enerji kaynağı ışık, ortak mekanizma kemiozmoz";

export const adenosineForms = [
  { name: "Adenozin", longName: "Adenin ve riboz", phosphates: 0 },
  { name: "AMP", longName: "Adenozin monofosfat", phosphates: 1 },
  { name: "ADP", longName: "Adenozin difosfat", phosphates: 2 },
  { name: "ATP", longName: "Adenozin trifosfat", phosphates: 3 },
] as const;

export const atpCycleDirections = [
  {
    name: "Hidroliz",
    inputs: "ATP + H₂O",
    outputs: "ADP + Pi",
    energyLabel: "Hücre işine aktarım",
    energyEnters: false,
    detail: "Hidrolizde su kullanılır. Açığa çıkan serbest enerjinin bir bölümü uygun bir eşleme ile hücre işinde kullanılabilir.",
  },
  {
    name: "Fosforilasyon",
    inputs: "ADP + Pi",
    outputs: "ATP + H₂O",
    energyLabel: "Enerji girdisi",
    energyEnters: true,
    detail: "ATP sentezinde ADP’ye inorganik fosfat eklenir ve enerji gerekir. ATP üretilebilmesi için uygun enerji aktarım yolu ve enzimler gerekir.",
  },
] as const;

export const adenosineCycleSupplements = [
  {
    title: phosphateNumberTitle,
    figureTitle: phosphateNumberTitle,
    appendSection: true as const,
    paragraphs: ["İleri ile önce fosfatsız adenozini, sonra bir, iki ve üç fosfatlı yapıları karşılaştır. Dört adımda adenin ve riboz aynı kalır. İlk fosfat riboza fosfoester bağıyla, sonraki fosfatlar komşu fosfata fosfoanhidrit bağıyla bağlanır."],
    summary: "Adenin + riboz = adenozin. Sırasıyla 1, 2 ve 3 fosfat eklenmesi AMP, ADP ve ATP yapılarını verir.",
  },
  {
    title: atpCycleTitle,
    figureTitle: atpCycleTitle,
    paragraphs: [],
    summary: "Hidrolizde su kullanılır ve uygun koşullarda net serbest enerji açığa çıkar. Sentez ters yönde ilerler ve enerji gerektirir.",
    workedStep: { title: "Fosfatı ve suyu say", index: 1 },
  },
  {
    title: substratePhosphateTitle,
    figureTitle: substratePhosphateTitle,
    paragraphs: [],
    summary: "Bazı metabolizma basamaklarında, fosfatlı organik ara üründeki fosfat doğrudan ADP’ye aktarılır. ADP, ATP olur.",
    workedStep: { title: "Oksijensiz de ATP olabilir", index: 1 },
  },
  {
    title: lightPhosphorylationTitle,
    figureTitle: lightPhosphorylationTitle,
    paragraphs: ["Su, oksijenli fotosentezde doğrusal elektron akışının elektron kaynağıdır. Döngüsel elektron akışı ATP sentezine katkı sağlarken bu akıştan doğrudan oksijen çıkışı beklenmez. Dolayısıyla suyun parçalanması, ışık enerjisine bağlı her ATP oluşumunun parçası değildir."],
    summary: "Doğrudan fosfat aktarımını zar gradyanından ayır. Gradyan varsa ilk enerji kaynağını izle.",
  },
];
