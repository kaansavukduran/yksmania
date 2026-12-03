import type { GuideSection, WorkedExample } from "./guides/types";

export const industryFieldsTitle = "Bir kimya sektöründe hangi işler yapılır?";
export const chemistryProfessionsTitle = "Bir projede beş mesleğin görevi";

export const industryFields = [
  { id: "medicine", name: "İlaç", thing: "Tablet ve kapsül", task: "Bileşen, saflık ve ürünün istenen biçimde hazırlanması denetlenir.", question: "Aynı etken maddeyi taşıyan iki ürünün salım biçimi nasıl karşılaştırılır?" },
  { id: "petrochemical", name: "Petrokimya", thing: "Hammadde akışı", task: "Petrol ve doğal gazdan gelen hammaddeler ayrılır ve başka ürünlere dönüştürülebilir.", question: "Bir ayrım adımının çıkışında hangi fraksiyon toplandı?" },
  { id: "paint", name: "Boya", thing: "Kaplanan yüzey", task: "Renk verici, bağlayıcı ve yüzey arasındaki etkileşim önemlidir.", question: "Aynı boya ahşap ve metal yüzeylerde neden farklı yapışabilir?" },
  { id: "fertilizer", name: "Gübre", thing: "Toprak ve granül", task: "Toprağın ve bitkinin gereksinimi, kullanılacak besin elementini ve miktarı etkiler.", question: "Toprak analizinde bir eksiklik hangi ölçümle doğrulanır?" },
  { id: "treatment", name: "Arıtım", thing: "Giriş ve çıkış suyu", task: "Uygun işlem kirletici türüne göre seçilir. Katı parçacıkla çözünmüş iyon aynı yolla ayrılmayabilir.", question: "Bir arıtma basamağının işe yaradığını hangi iki numuneyi karşılaştırarak anlarsın?" },
  { id: "textile", name: "Tekstil", thing: "İplik ve kumaş", task: "Lif elde etme, boyama ve dokuma aynı üretim zincirindeki farklı işlerdir.", question: "Boyanın lifte kalma süresini etkileyen bir koşul nasıl sınanır?" },
] as const;

export const chemistryProfessionFields = [
  { name: "Eczacı", short: "İlaç bilgisi", task: "Etken madde, farmasötik biçim ve güvenli kullanım bilgisini değerlendirir." },
  { name: "Kimyager", short: "Yapı ve analiz", task: "Maddelerin yapısını, bileşimini veya geçirdiği tepkimeleri inceler." },
  { name: "Kimya öğretmeni", short: "Öğrenme", task: "Bir kimya kavramını anlaşılır örnek ve güvenli sınıf etkinliğiyle öğretir." },
  { name: "Kimya mühendisi", short: "Üretim süreci", task: "İstenen ürünü güvenli ve tutarlı üretmek için süreci tasarlar ve değerlendirir." },
  { name: "Metalurji ve malzeme mühendisi", short: "Malzeme özelliği", task: "Bileşim, işleme ve malzeme özellikleri arasındaki ilişkiyi inceler." },
] as const;

export const industryFieldsTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Sektör", "Görülen örnek", "Yapılan iş"],
  rows: industryFields.map(({ name, thing, task }) => [name, thing, task]),
};

export const chemistryProfessionsTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Meslek", "Öne çıkan iş", "Projedeki örnek katkı"],
  rows: chemistryProfessionFields.map(({ name, short, task }) => [name, short, task]),
};

export const industryWaterExample: WorkedExample = {
  title: "Arıtma projesinde ölçüm ve tasarım",
  prompt: "Bir ekip giriş ve çıkış suyunda çözünmüş bir iyonun derişimini ölçüyor. İkinci ekip tesisin akış koşullarını ve enerji tüketimini karşılaştırıyor. İki işin odakları neler?",
  strategy: "Önce her ekibin neyi ölçtüğünü ve hangi kararı vermeye çalıştığını yaz.",
  steps: [
    { label: "Numuneyi ölç", explanation: "Suyun iki örneğindeki derişim sayısal ve birimli bir sonuçtur. İş, nicel analize örnektir.", figureTitle: industryFieldsTitle },
    { label: "Tesisi değerlendir", explanation: "Akış, enerji ve üretim koşullarını birlikte düşünmek, arıtma sürecini tasarlama ve iyileştirme işidir." },
  ],
  answer: "Birinci ekip nicel analiz, ikinci ekip üretim sürecinin tasarımı ve iyileştirmesiyle uğraşır.",
  check: "İki ekip aynı tesiste çalışır. Yaptıkları işin sorusu farklıdır.",
  pitfall: "Arıtım adı görüldüğünde, örnekteki bütün görevleri tek disipline bağlamak.",
};
