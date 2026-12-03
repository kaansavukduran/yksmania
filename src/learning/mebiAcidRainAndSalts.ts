import type { GuideSection, WorkedExample } from "./guides/types";

type LessonTable = NonNullable<GuideSection["table"]>;

export const dailyAcidContextTitle = "Maden suyu, gazlı içecek ve B9 örneği";
export const acidRainEffectsTitle = "Asit birikimi hangi yüzeyi etkiler?";
export const cleanerLabelSafetyTitle = "Temizlik ürünlerinin etiketini koru";
export const saltIonMotionTitle = "Bir tuzda iyonlar ne zaman hareket eder?";
export const saltUsesTitle = "Beş tuzu adı ve kullanımıyla ayır";

export const dailyAcidContextTable: LessonTable = {
  layout: "table",
  headers: ["Örnek", "Verilen kimya", "Etiketten ayrı kontrol"],
  rows: [
    ["Maden suyu", "Çözünmüş mineral iyonları ve CO₂ içerebilir.", "Mineral miktarları numuneye bağlıdır."],
    ["Gazlı içecek", "Çözünmüş CO₂ gazlı yapıyla ilişkilidir.", "Şeker miktarı ürün etiketinden okunur."],
    ["Folat ve folik asit", "Folatlar B9 vitamini ailesidir. Bazı gıdalar doğal folat içerir.", "Folik asit, zenginleştirilmiş gıda ve takviyelerde kullanılan bir formdur."],
    ["Sodyum hidroksit", "NaOH, sabun üretiminde kullanılabilen aşındırıcı bir bazdır.", "Katkı, son ürün ve temas riski ayrı değerlendirilir."],
  ],
};

export const acidRainEffects = [
  { label: "Taş eser", route: "Karbonatla temas", result: "Yüzey aşınması", detail: "Kireç taşı ve mermerin başlıca bileşeni CaCO₃ asitle etkileşebilir. Oyma ayrıntıları zamanla aşınabilir." },
  { label: "Toprak", route: "Toprağa sızma", result: "İyon hareketi", detail: "Asit birikimi kalsiyum gibi besleyici iyonların yıkanmasını ve bazı alüminyum türlerinin çözünmesini artırabilir." },
  { label: "Orman", route: "Kök ve yaprak", result: "Besin stresi", detail: "Topraktaki besin ve çözünmüş alüminyum değişimleri kökleri etkileyebilir. Yüksek alanlarda asidik sisin yapraklarla teması da önemlidir." },
  { label: "Göl ve akarsu", route: "Havzadan akış", result: "pH değişimi", detail: "Suyun ve havzanın asidi tamponlama kapasitesi sınırlıysa pH düşebilir. Canlıların etkilenme düzeyi türe ve su koşullarına bağlıdır." },
] as const;

export const acidRainEffectsTable: LessonTable = {
  layout: "table",
  headers: ["Alıcı", "Temas yolu", "Olası etki"],
  rows: acidRainEffects.map(({ label, route, detail }) => [label, route, detail]),
};

export const acidRainEffectExample: WorkedExample = {
  title: "Aynı yağışta neden iki göl aynı değişmez?",
  prompt: "Aynı asidik yağış iki göle ulaşıyor. A havzasının toprağı gelen asidi B’ye göre daha iyi tamponluyor. Hangisinde pH’ın daha fazla düşmesi beklenir?",
  strategy: "Yağış miktarı sabitken, yüzeye ulaşan asitten ne kadarının tamponlandığını karşılaştır.",
  steps: [
    { label: "Yolu izle", explanation: "Asit birikimi havzaya, oradan akışla göle ulaşabilir.", figureTitle: acidRainEffectsTitle },
    { label: "Tamponlamayı karşılaştır", explanation: "A’nın havzası gelen asidin daha büyük bölümünü etkisizleştirebilir. Aynı diğer koşullarda B’nin suyunda etki daha büyük kalır." },
  ],
  answer: "B gölünde daha büyük pH düşüşü beklenir.",
  check: "Karşılaştırma, diğer koşullar eşit tutulduğunda geçerlidir. Sayısal düşüş için ölçüm gerekir.",
  pitfall: "Aynı yağışın ulaştığı her su kütlesinde aynı pH değişimi olacağını varsaymak.",
};

export const cleanerSafety = [
  { label: "Saklama", action: "Etiketli kap", outcome: "Ürün tanınır", detail: "Ürünü kendi etiketli, kapalı ambalajında ve çocukların erişemeyeceği yerde sakla. Etiketteki saklama koşullarını izle." },
  { label: "Kullanma", action: "Uygun yüzey", outcome: "Temas azalır", detail: "Yüzey uyumunu, havalandırmayı ve gerekli koruyucu ekipmanı ürün etiketinden doğrula. Buharı koklayarak kontrol etme." },
  { label: "Ayırma", action: "Ayrı ürünler", outcome: "Karıştırma", detail: "Çamaşır suyunu başka temizlik ürünü veya dezenfektanla karıştırma. Zararlı buharlar çıkabilir; göz ve solunum yolları zarar görebilir." },
  { label: "Atık", action: "Etiketi oku", outcome: "Uygun toplama", detail: "Kalan ürünü giderde başka maddelerle birleştirme. Ürün etiketi ve yerel evsel tehlikeli atık yönergelerini izle." },
] as const;

export const cleanerSafetyTable: LessonTable = {
  layout: "table",
  headers: ["Aşama", "Yapılacak kontrol"],
  rows: cleanerSafety.map(({ label, detail }) => [label, detail]),
};

export const saltPhases = [
  { label: "Katı kristal", mobile: false, detail: "İyonlar örgüde titreşir ama bu modelde yükü kristalin bir ucundan ötekine taşıyamaz." },
  { label: "Erimiş tuz", mobile: true, detail: "Örgü baskınlığını kaybedince zıt yüklü iyonlar sıvıda yer değiştirebilir." },
  { label: "Sulu çözelti", mobile: true, detail: "Yeterince çözünen tuzların suyla çevrelenmiş iyonları hareket edebilir. Çözünürlük ve derişim iletkenliği etkiler." },
] as const;

export const saltUses = [
  { formula: "NaCl", name: "Yemek tuzu", class: "Yaklaşık nötr çözelti", use: "Gıda, salamura, iyon değiştirici su yumuşatma sistemlerinin yenilenmesi, tekstil ve kâğıt." },
  { formula: "CaCO₃", name: "Kireç taşı bileşeni", class: "Suda az çözünür", use: "Mermer ve kireç taşı, çimento, cam ve seramik, bazı gıda ve ilaçlarda ve plastiklerde dolgu." },
  { formula: "NaHCO₃", name: "Yemek sodası", class: "Hafif bazik çözelti", use: "Kabartma tozu bileşeni, bazı gıda ve içecekler, arıtma, temizlik, kâğıt, deri ve tekstil." },
  { formula: "Na₂CO₃", name: "Çamaşır sodası", class: "Bazik çözelti", use: "Cam, temizlik ve sabun, tekstil, kâğıt, bazı yapı malzemeleri ve gıdalarda asitlik düzenleme." },
  { formula: "NH₄Cl", name: "Nişadır", class: "Asidik çözelti", use: "Gübre, kuru pil, metal işleme, bazı ilaç, kozmetik ve gıda formülleri, tekstil, deri ve kontrplak." },
] as const;

export const saltUsesTable: LessonTable = {
  layout: "table",
  headers: ["Formül", "Günlük ad", "Suda davranış", "Örnek kullanım alanı"],
  rows: saltUses.map(({ formula, name, class: kind, use }) => [formula, name, kind, use]),
};
