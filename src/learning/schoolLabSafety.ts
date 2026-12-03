import type { GuideSection, WorkedExample } from "./guides/types";

export const labSafetyStagesTitle = "Laboratuvarda güvenli çalışma sırası";

export const labSafetyStages = [
  {
    short: "Hazırlan",
    stage: "Deneyden önce",
    marker: "Yönerge ve gözlük",
    action: "Yönergeyi öğretmenle gözden geçir. Gözlüğü ve gerekli koruyucu donanımı tak, saçı topla ve kapalı ayakkabı giy.",
    reasons: "Acil çıkış ve göz yıkama yerini öğren. Telefonu kaldır, bol giysi ve takıları kontrol et. Kontakt lens konusunda laboratuvarın kurallarını izle, koruyucu gözlüğü her durumda kullan.",
  },
  {
    short: "Kontrol et",
    stage: "Çalışırken",
    marker: "Etiket ve sağlam araç",
    action: "Etiketi okunur tut. Kırık veya çatlak camı kullanma, öğretmene bildir. Gerekli yerde yalnız uygun pipet yardımcısını kullan.",
    reasons: "Maddeye çıplak elle dokunma, tatma veya doğrudan koklama. Yeme içmeyi laboratuvar dışında tut. Başında yetkili kişi bulunmayan bir deneye başlama veya alevi denetimsiz bırakma.",
  },
  {
    short: "Haber ver",
    stage: "Beklenmedik durumda",
    marker: "Çalışmayı durdur",
    action: "Kırık, dökülme, duman veya temas halinde çevrendekileri uyar ve öğretmene haber ver. Okulun acil durum planını uygula.",
    reasons: "Kırığı elinle toplama veya döküleni başka bir maddeyle gidermeye çalışma. Gerekiyorsa öğretmen acil yardım için 112’yi arar ve güvenlik bilgi formuna göre yönlendirir.",
  },
  {
    short: "Toparla",
    stage: "Deneyden sonra",
    marker: "Atık ve tezgâh",
    action: "Kimyasal atıkları etiketli uygun kaba ver. Artan kimyasalı ana şişeye geri dökme ve atığı lavaboya boşaltma.",
    reasons: "Tezgâhı yönergeye göre düzenle, ekipmanı öğretmenle kapat ve ellerini yıka. Kimyasalların saklanmasında birbirine uyumsuz ürünler ayrı tutulur.",
  },
] as const;

export const labSafetyStagesTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Aşama", "İlk iş", "Dikkat edilecek durum"],
  rows: labSafetyStages.map(({ stage, action, reasons }) => [stage, action, reasons]),
};

export const labSafetyExample: WorkedExample = {
  title: "Çatlak cam ve okunmayan etiket",
  prompt: "Etkinlik başlamadan masada boynu çatlamış bir cam kap ve etiketi tanınmayan bir şişe görüyorsun. Bunlarla çalışmaya başlamadan önce ne yaparsın?",
  strategy: "Camın mekanik riski ve içeriği bilinmeyen şişenin kimyasal riski için ayrı karar ver.",
  steps: [
    { label: "Çatlağı bildir", explanation: "Camın kırılma riski var. Kabı kullanmadan öğretmene haber ver.", figureTitle: labSafetyStagesTitle },
    { label: "Etiketi doğrulat", explanation: "İçerik ve güvenlik bilgisi doğrulanana kadar şişeyi açma veya kullanma." },
  ],
  answer: "İki aracı da kullanmadan durumu öğretmene bildir. Sağlam kap ve kimliği doğrulanmış maddeyle yönergeye göre ilerle.",
  check: "Sağlam bir kap, etiketi bilinmeyen bir maddenin riskini gidermez. İki sorun ayrı çözülür.",
  pitfall: "Bir maddenin kimliğini rengine veya kokusuna göre tahmin etmek.",
};
