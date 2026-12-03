import type { GuideSection } from "./guides/types";

export const rootStimuliTitle = "Kökün yönünü hangi uyaran değiştiriyor?";
export const oakWoundTitle = "Meşe gövdesinde yara kenarındaki büyüme";
export const grapeTendrilTitle = "Asma sülüğünün desteğe sarılması";
export const mirabilisEarlyTitle = "Akşamsefası açılırken ilk kare";
export const mirabilisLateTitle = "Akşamsefası açılırken sonraki kare";

export const rootStimuli = [
  { label: "Nem farkı", gradient: "Daha nemli", bend: 1, kind: "Pozitif hidrotropizma", evidence: "Kök, daha nemli sağ tarafa yöneliyor. Kimyasal bileşim eş tutulursa yön değişimi nem farkıyla ilişkilendirilebilir." },
  { label: "Uygun mineral farkı", gradient: "Uygun mineral", bend: 1, kind: "Pozitif kemotropizma", evidence: "Kök, sağdaki uygun mineral bölgesine doğru büyüyor. Nem ve diğer çevre koşulları eş tutulur." },
  { label: "Yüksek tuz derişimi", gradient: "Aşırı tuz", bend: -1, kind: "Negatif kemotropizma", evidence: "Kök, sağdaki yüksek tuz bölgesinden uzağa büyüyor. Tuz aynı zamanda suyun alınmasını değiştirebilir. Kimyasal etkiyi sınamak için su potansiyeli de karşılaştırılır." },
] as const;

const rootComparison: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Değişen koşul", "Kökün büyüme yönü", "Örnek yanıt"],
  rows: rootStimuli.map(item => [item.label, item.bend === 1 ? "Uyarana doğru" : "Uyarandan uzağa", item.kind]),
};

export const plantMovementSupplements = [
  {
    title: rootStimuliTitle, figureTitle: rootStimuliTitle, paragraphs: [
      "Bir organın uyaranın geldiği tarafa doğru ya da o taraftan uzağa büyümesine bakarak tropizma belirlenir. Kök daha nemli tarafa büyüyorsa nem yönü, kimyasalın derişimi değişiyorsa o değişimin yönü işaretlenir. Uygun mineral örneği her gübre ve her derişim için geçerli bir kural oluşturmaz.",
      "Şeklin üç adımında yalnız sağdaki bölgeyi ve kökün yönünü karşılaştır. Yerçekimi yönünü ve gözlem süresini eş tut. Toprağın bir tarafına tuz eklemek hem iyon derişimini hem su potansiyelini değiştirebilir. Yönelim sebebini ayırabilmek için bunları ayrı denetle.",
    ], table: rootComparison, appendSection: true as const,
    summary: "Nemli bölgeye yönelme pozitif hidrotropizma örneği. Uygun mineral bölgesine yaklaşma ve aşırı tuzdan uzaklaşma kimyasal bir uyaranla ilişkilendirilebilir. Nem ve su potansiyeli de denetlenir.",
  },
  {
    title: oakWoundTitle, figureTitle: oakWoundTitle, paragraphs: [
      "Meşe gövdesinde yaralanmış bölgenin ortasında odun açıkta. Kenarlarda çevre dokudan gelişen kabarık yeni doku görülüyor. Travmatropizmayı belirlemek için yaralanmanın yeriyle organın sonraki büyüme yönü karşılaştırılır. Yara örtülmesi bir onarım örneğidir. Bu tek kare büyüme ekseninin yaradan uzaklaştığını göstermez.",
    ], appendSection: true as const,
    summary: "Yaranın kenarındaki yeni doku görülebilir. Travmatropizma demek için yaralanmanın konumu ve organın daha sonra hangi tarafa büyüdüğü birlikte izlenir.",
  },
  {
    title: grapeTendrilTitle, figureTitle: grapeTendrilTitle, paragraphs: [
      "Asmanın sülüğü yatay tele temas etmiş ve telin çevresinde birden çok tur yapmış. Tel destek, kahverengi sarmal bitkinin ince sülüğüdür. Tigmotropizmada, yani temas uyaranına bağlı yönlü büyümede, desteğin yeri büyümenin yönüyle ilişkilidir. Bir yaprak dokunulan taraftan bağımsız hep aynı şekilde kapanıyorsa bu gözlem nastiye örnek olabilir.",
    ], appendSection: true as const,
    summary: "Sülük, desteğin yerini izleyerek sarılır. Temasın geldiği yön ile büyümenin yönü arasındaki ilişki tigmotropizmayı ayırt eder.",
  },
  {
    title: mirabilisEarlyTitle, figureTitle: mirabilisEarlyTitle, paragraphs: [
      "Bu karede aynı akşamsefası çiçeğinin çanak görünümlü renkli örtüsü henüz tam açılmamış. Akşamsefası çoğunlukla öğleden sonra veya akşam açar. Açılma, ışığın geldiği doğrultuya dönmekten farklı bir biçim değişimidir. Günlük saat ve çevre koşulları açılma zamanını etkileyebilir.",
    ], appendSection: true as const,
    summary: "Kırmızı çiçek henüz kısmen açık. Ardından gelen karede aynı çiçeğin açıklığı artar.",
  },
  {
    title: mirabilisLateTitle, figureTitle: mirabilisLateTitle, paragraphs: [
      "Aynı çekimin ilerleyen karesinde çiçeğin ağzı genişlemiş ve başçıklar daha görünür. Kareler doğal açılmanın görünüşünü karşılaştırır. Çekimde gün ışığı yönü, doğal geçen süre ve saat ölçülmemiş. Fotonastiyi sınamak için ışığın şiddeti veya süresi değiştirilirken açılmanın ışığın geldiği yöne bağımlı olup olmadığına bakılır.",
    ], appendSection: true as const,
    summary: "Aynı çiçek daha açık. Bu iki kare açılmayı gösterir. Işık, sıcaklık ve saatin etkisini ayırmak için koşullar ayrı karşılaştırılır.",
  },
];
