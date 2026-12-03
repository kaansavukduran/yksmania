import type { WorkedExample } from "./guides/types";

export const girdlingExperimentTitle = "Halka çıkarma deneyinde erken ve geç etkiyi ayır";
export const carbonTracerTitle = "İzotoplu karbonu molekül dönüşümüyle izle";

export const girdlingStates = [
  {
    title: "Sağlam karşılaştırma",
    detail: "Sağlam bitkide su ksilemden yapraklara, kaynak yaprağın organik maddeleri ise floemden köke gidebilir.",
  },
  {
    title: "Erken gözlem",
    detail: "Halka yalnız floemi etkilediğinde yapraktan köke şeker taşınması kesilir. Ksilem sağlamsa su iletimi ilk anda sürebilir.",
  },
  {
    title: "Geç gözlem",
    detail: "Başka bir kaynağı kalmayan kök depolarını tüketebilir. Kök işlevi zayıflarsa su ve mineral alımı da azalabilir.",
  },
];

export const traceStates = [
  { title: "Yaprağa giriş", detail: "İşaretli CO₂’nin karbon atomu başlangıçta dışarıdan yaprağa ulaşır." },
  { title: "Şeker üretimi", detail: "Fotosentez, bu karbonu yaprakta üretilen organik moleküllere katabilir." },
  { title: "Floemde taşıma", detail: "İşaretli şeker kaynaktan floeme yüklenir ve çözelti köke doğru ilerleyebilir." },
  { title: "Kök hücresine geçiş", detail: "Şeker floemden ayrılarak havuz konumundaki kök hücrelerine ulaşır." },
  { title: "Nişastaya katılma", detail: "Depo hücresinde aynı işaretli karbon nişastada bulunabilir. Molekül biçimi değişmiştir." },
];

export const girdlingExampleFigures = [
  { title: "Sağlam iki bitkide su ve şeker yolları", step: 0, alt: "İki sağlam bitkide yukarı yönlü su ve aşağı yönlü şeker oku var." },
  { title: "Kesiden sonra su ve şeker okları", step: 1, alt: "Sağdaki bitkide halka şeker okunu durduruyor. Su oku yapraklara ulaşmaya devam ediyor." },
  { title: "Halka kesildikten sonra geç gözlem", step: 2, alt: "Sağdaki bitkinin yaprakları eğik. Kökten yukarı giden su oku kesik çizgili." },
];

export const tracerExampleFigures = [
  { title: "İşaretin yapraktaki şekere katılması", step: 1, alt: "Yıldız, yaprakta yeni oluşmuş şekeri işaretliyor." },
  { title: "İşaretin gövde floeminde ilerlemesi", step: 2, alt: "Yıldız, gövdedeki kesik çizgiyle çizilen floem yolu üzerinde." },
  { title: "İşaretin kökte nişastada görülmesi", step: 4, alt: "Yıldız kökün içinde nişasta etiketine bağlanmış." },
];

const girdlingExample: WorkedExample = {
  title: "Halka çıkarılan bitki neden hemen solmadı?",
  prompt: "Aynı koşullardaki iki saksı bitkisinden birinin gövdesinde yalnız floem yolu kesiliyor. Yapraklar ilk anda diri. Kökten alınan su ile yapraktan gelen şekerin ilk anda ve sonraki günlerdeki yolunu açıkla.",
  strategy: "Önce kesilen iletim yolunu belirle. Ardından kökün şeker gereksinimini ve zaman etkisini düşün.",
  steps: [
    { label: "Su yolunu ayır", explanation: "Ksilem sağlam olduğu için kökten yaprağa su taşınması ilk anda sürebilir.", figureTitle: girdlingExampleFigures[0].title },
    { label: "Kökün şeker yolunu izle", explanation: "Kesilen floem hattından taze şeker köke ulaşmaz. Kök ilk anda mevcut depolarını kullanabilir.", figureTitle: girdlingExampleFigures[1].title },
    { label: "Geç etkiyi çıkar", explanation: "Depolar azaldığında kökün işlevi ve su alımı zayıflayabilir. Süre, tür ve depolara bağlıdır.", figureTitle: girdlingExampleFigures[2].title },
  ],
  answer: "Erken dönemde şeker iletimi kesilir. Ksilem ilk anda çalışabilir. Geç dönemde zayıflayan kök daha az su alabilir.",
  check: "Sağlam bitkinin aynı koşullardaki görünümü, kesilen yolun etkisini karşılaştırmaya yardım eder.",
  pitfall: "İlk anda su taşındığı için floem kesintisinin etkisiz olduğunu düşünmek.",
};

const tracerExample: WorkedExample = {
  title: "Kökteki nişastaya hangi karbon ulaştı?",
  prompt: "Yaprağa verilen CO₂’nin karbonu işaretli. Bir süre sonra işaret gövdenin floeminde, daha sonra kök nişastasında görülüyor. Karbonun geçtiği doku ve molekül biçimlerini sırala.",
  strategy: "Her aşamada karbonun yeri ile bulunduğu molekülü ayrı yaz.",
  steps: [
    { label: "Karbonu organik moleküle yerleştir", explanation: "Yaprakta fotosentez CO₂ karbonunu organik moleküllere bağlar. Karbon, taşınan şekerin parçası olabilir.", figureTitle: tracerExampleFigures[0].title },
    { label: "Taşınan molekülü seç", explanation: "Şeker floeme yüklenir ve çözeltide köke taşınır. Nişasta floemde taşınan biçim olarak varsayılmaz.", figureTitle: tracerExampleFigures[1].title },
    { label: "Depoda son biçimi bul", explanation: "Kökte şekerin karbonu nişastaya katılabilir. Ölçülen işaret aynı karbonu takip eder.", figureTitle: tracerExampleFigures[2].title },
  ],
  answer: "Yaprakta CO₂’den şekere, gövdede floemdeki şekere, kökte depo nişastasına.",
  check: "Gözlemlerin sırası taşıma yolunu destekler. Basınç farkını hesaplamak için ayrıca ölçüm gerekir.",
  pitfall: "İşaret aynı kaldığı için molekülün de aynı kaldığını varsaymak.",
};

export const phloemExperimentSupplements = [
  {
    title: girdlingExperimentTitle, figureTitle: girdlingExperimentTitle,
    examples: [girdlingExample],
    paragraphs: [
      "İki saksı bitkisini aynı ışık ve su koşulunda karşılaştır. Modelde kontrolün iletim bölgeleri sağlamdır. Halkalı örnekte yalnız floem yolu kesilir. Bu bilgi verilmeden, bitkinin daha sonra solmasını yalnız floem kaybına bağlayamazsın.",
      "İlk anda su taşınmasının sürmesi, ksilem yolunun korunduğuyla uyumludur. Zamanla köke organik madde gelişi olmazsa kökün solunumu ve bakım işlevi etkilenebilir. Kaynakta bir ay sonra gözlem sorulur. Depolar, yan kaynaklar ve tür farklı olduğundan bu süre evrensel bir ölüm süresi değildir.",
    ],
    summary: "Erken sonuç şeker iletiminin kesilmesidir. Su alımındaki gecikmiş azalma, kökün organik madde ve enerji durumuna bağlı olabilir.",
  },
  {
    title: carbonTracerTitle, figureTitle: carbonTracerTitle,
    examples: [tracerExample],
    paragraphs: [
      "İşaretli karbon, karbonun hangi dokuda ve hangi bileşikte bulunduğunu ayırt etmeye yarar. Çizimde yıldız aynı karbon atomunu izler. Önce yaprakta CO₂’den organik maddeye, sonra floemdeki şekere, sonunda kökteki nişastaya katılır.",
      "Bu örnekte iz önce gövdenin floeminde, sonra kökün nişastasında gözlenir. İşaretsiz karşılaştırma, ölçümdeki arka planı belirlemeye yardım eder. Böyle bir izleme, akışın yolunu destekler. Basınç farkının büyüklüğünü tek başına vermez.",
    ],
    summary: "İşaret aynı atomu, şeker ve nişasta farklı molekülleri gösterir. Kaynak yaprak → floem → havuz kök sırasını izle.",
  },
];
