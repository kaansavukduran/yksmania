import type { GuideSection, WorkedExample } from "./guides/types";

export const landWaterPollutionTitle = "Toprak, plastik, metal ve pil";

export const pollutionPaths = [
  { label: "Plastik", route: "Parça taşınması", destination: "Dere", effect: "Atık daha küçük parçalara ayrılabilir. Yağmur akışı parçaları dereye taşıyabilir.", prevention: "Atığı akış yoluna girmeden topla." },
  { label: "Fosfat girdisi", route: "Yüzey akışı", destination: "Göl", effect: "Fazla besin girdisi çoğalmayı destekleyebilir. Ayrışma sırasında çözünmüş oksijen azalabilir.", prevention: "Toprağa ve karışıma giren besin yükünü azalt." },
  { label: "Atık yağ", route: "Drenaj", destination: "Su yüzeyi", effect: "Bazı yağlar yüzeyde tabaka oluşturur. Yağ ile suda çözünen organik madde aynı yolu izlemeyebilir.", prevention: "Atık yağı uygun toplama sistemine ver." },
  { label: "Metal iyonu", route: "Sızma", destination: "Yer altı", effect: "Taşınma çözünen türe, toprak koşuluna ve su akışına bağlıdır. Bazı türler çökelti veya tortuya bağlanır.", prevention: "Salımı kaynağında tut. Türü ölç." },
  { label: "Atık pil", route: "Sızıntı", destination: "Toprak", effect: "İçerik pil türüne göre değişir. Hasarlı pilde sızan maddeler toprağa geçebilir.", prevention: "Pil türüne uygun ayrı toplama yolunu kullan." },
  { label: "Tesis atığı", route: "Atık su", destination: "Alıcı su", effect: "Bir tesisten çıkan akım çözünmüş veya askıda maddeler içerebilir. Uygun arıtma kirleticinin türüne bağlıdır.", prevention: "Atık akımın içeriğine göre arıtım ve ölçüm yap." },
] as const;

export const landWaterPollutionTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Örnek atık", "Bir taşınma yolu", "İlk önlem"],
  rows: pollutionPaths.map(({ label, route, prevention }) => [label, route, prevention]),
};

export const landWaterPollutionExample: WorkedExample = {
  title: "Bir derede iki sorun için aynı önlem yeterli mi?",
  prompt: "Yağmurdan sonra bir derede plastik parçalar görülüyor. Yakındaki göle de çözünmüş fosfat girişi artmış. Parça tutucu ızgara iki sorunu çözebilir mi?",
  strategy: "Kirliliğin taşındığı biçimi ayır. Önlemi o biçime göre seç.",
  steps: [
    { label: "Plastik parça", explanation: "Uygun boydaki ızgara, kendisinden büyük parçaları tutabilir." },
    { label: "Çözünmüş fosfat", explanation: "Çözünmüş iyonlar aynı ızgaradan geçebilir. Besin girdisini azaltmak için ayrı önlem gerekir.", figureTitle: landWaterPollutionTitle },
  ],
  answer: "Izgara bazı parçaları tutabilir. Çözünmüş fosfat için ayrı bir önlem gerekir.",
  check: "Görünür parça azalması ve fosfat derişimi iki ayrı ölçümdür.",
  pitfall: "Suda görünen atık tutulduğunda çözünmüş kirleticilerin de aynı oranda azaldığını varsaymak.",
};
