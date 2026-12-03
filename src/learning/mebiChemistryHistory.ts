import type { GuideSection, WorkedExample } from "./guides/types";

export const historicalCraftsTitle = "Zanaatta araç, işlem ve ürün";
export const scienceEvidenceTitle = "Ölçümden açıklamaya";
export const chemistryPeriodTitle = "Kimya tarihinin dönemleri";

type LessonTable = NonNullable<GuideSection["table"]>;

export const historicalCrafts = [
  { label: "Mezopotamya", object: "Boya ve cam", process: "Öğütme ve karıştırma", detail: "MEBİ örnekleri arasında cam süsler ve derinin renklendirilmesi var. Malzeme üretimi ile ona ilişkin bilimsel açıklama ayrı işlerdir." },
  { label: "Eski Mısır", object: "Kap ve metal eşya", process: "Döküm", detail: "Eski Mısır’da alaşımlar ve döküm metal işçiliğiyle, salamura saklama ve mumyalama farklı amaçlarla ilişkilendirilir." },
  { label: "Hindistan", object: "Çanak çömlek", process: "Fırında pişirme", detail: "Çanak çömlek ve fırın, malzemenin ısıyla değişmesini anlatan tarihsel örneklerdir. Aynı coğrafyanın bütün dönemleri tek yöntemle açıklanmaz." },
  { label: "Antik Yunan", object: "Boya ve cam", process: "Malzeme hazırlama", detail: "Boya ve cam zanaat örnekleridir. Dört unsur görüşü ise maddenin yapısı hakkında ayrı bir tarihsel açıklama girişimidir." },
  { label: "Çin", object: "Mürekkep örneği", process: "Karışım hazırlama", detail: "Mürekkep ve madde işleme araçları kaynak örnekleridir. Terazi bir araçtır, kaydedilen sayı ölçümdür." },
  { label: "İslam dünyası", object: "Sirke ve emaye", process: "Mayalanma ve kaplama", detail: "Bu kaynak örnekleri farklı işlemler içerir. Mayalanma ile bir yüzeyi camımsı bir katmanla kaplama aynı dönüşüm değildir." },
  { label: "Orta Asya", object: "Tunç araç", process: "Alaşım oluşturma", detail: "Metal işleme ve tunç alaşımı, aynı maddenin farklı özellikler için işlenebilmesini örnekler. Bir nesnenin dönemini yalnız malzeme adıyla belirlemeyiz." },
] as const;

export const historicalCraftsTable: LessonTable = {
  layout: "table",
  headers: ["Tarihsel bağlam", "Malzeme veya ürün örneği", "İşlem örneği"],
  rows: historicalCrafts.map(({ label, object, process }) => [label, object, process]),
};

export const scienceEvidenceSteps = [
  { label: "Gözle", evidence: "Görülen değişim", detail: "Renk değişimi veya kabarcık gibi bir durum gözlemdir. Nedenin belirlenmesi için başka veri gerekebilir." },
  { label: "Ölç", evidence: "Sayı ve birim", detail: "Tartımda aynı kabın darası ve sistem sınırı kullanılır. Önce ve sonra ölçülen kütleye hangi maddelerin dahil olduğu yazılır." },
  { label: "Sına", evidence: "Adil karşılaştırma", detail: "Belirli bir etkeni sınamak için diğer ilgili koşullar aynı tutulur. Sonuçlar tekrarlanıp açıklama yeni gözlemlerle karşılaştırılır." },
] as const;

export const historicalTransitionTable: LessonTable = {
  layout: "table",
  headers: ["Bilgi türü", "Örnek", "Ayırıcı soru"],
  rows: [
    ["Amaç", "Altın elde etme veya ölümsüzlük arayışı", "Kişi neyi hedefliyor?"],
    ["Araç", "İmbik, fırın, kroze, terazi ve su banyosu", "İş hangi araçla yapılıyor?"],
    ["İşlem", "Damıtma, süzme, mayalama ve kristallendirme", "Maddeye ne uygulanıyor?"],
    ["Ürün", "Cam, seramik, alaşım veya esans", "Ortaya hangi örnek çıkıyor?"],
    ["Sınanabilir açıklama", "Kontrollü tartım ve nicel karşılaştırma", "Öneri hangi gözlemle sınanır?"],
  ],
};

export const chemistryPeriodTable: LessonTable = {
  layout: "table",
  headers: ["Ders kaynağındaki ad", "Yaklaşık dönem", "Öne çıkan çalışma"],
  rows: [
    ["Simya", "MS 300–1600", "Madde dönüştürme arayışları ve zanaat teknikleri."],
    ["Tıbbi kimya", "1600–1700", "Maddelerin tıp ve tedavi bağlamında incelenmesi."],
    ["Flojiston kuramı", "1700–1800", "Yanmayı açıklamak üzere kullanılan tarihsel kuram."],
    ["Nicel kimya", "1800 sonrası", "Ölçüm, kütle ve nicel ilişkilerin giderek yaygınlaşması."],
  ],
};

export const scienceEvidenceExample: WorkedExample = {
  title: "Terazinin bulunması hangi bilgiyi verir?",
  prompt: "İki tarihsel çalışma aynı tür terazi kullanıyor. Birinde kapta kalan madde tartılıyor, diğerinde kabın dışına kaçan gaz da hesaba katılıyor. Kütle korunumu tartışılırken hangi ölçüm sınırının kapsamı daha geniştir?",
  strategy: "Teraziyi kullanılan araç, tartılan bütün maddeleri ölçüm sınırı olarak ele al.",
  steps: [
    { label: "Aracı ayır", explanation: "Her iki çalışmada da terazi var. Araçla ölçümün kapsadığı maddeler iki ayrı bilgidir." },
    { label: "Sınırı karşılaştır", explanation: "İkinci çalışma kabın dışına çıkan gazı da toplam madde hesabına katar.", figureTitle: scienceEvidenceTitle },
  ],
  answer: "İkinci ölçüm ve hesap, dışarı çıkan gazı da kapsar.",
  check: "Tartım sonucuna hangi gazların ve katıların dahil olduğunu her çalışma için ayrı yaz.",
  pitfall: "Aynı terazi kullanıldığında bütün madde miktarlarının aynı şekilde ölçüldüğünü varsaymak.",
};
