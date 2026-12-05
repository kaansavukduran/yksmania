import type { WorkedExample } from "./guides/types";

export const electromagnetUsesTitle = "Elektromıknatıs uygulamaları";
export const electromagneticConversionTitle = "Hoparlör ve dinamik mikrofon";
export const bellCycleTitle = "Elektrikli zilin bir çevrimi";

export const electromagnetUses = [
  { name: "İbreli ölçü aleti", input: "Ölçülecek akım", step: "Alan içindeki akım geçen bobine dönme etkisi", output: "İbrenin sapması" },
  { name: "Maglev", input: "Denetlenen bobin akımı", step: "Bu örnekte kılavuz raya doğru manyetik çekim", output: "Temassız askıda kalma" },
  { name: "Elektrikli zil", input: "Kapalı devrede akım", step: "Elektromıknatıs kolu çeker, kol kontağı açar", output: "Vuruş ve dönüş" },
  { name: "Hoparlör", input: "Değişken akım", step: "Bobin ve bağlı zar hareket eder", output: "Ses dalgası" },
  { name: "Dinamik mikrofon", input: "Ses dalgası", step: "Zarla birlikte hareket eden bobinde gerilim oluşur", output: "Elektrik sinyali" },
  { name: "Elektrik motoru", input: "Devreden geçen akım", step: "Alan içindeki bobinde kuvvet çifti", output: "Milin dönmesi" },
] as const;

export const bellPhases = [
  { label: "Kontak kapalı", current: true, contactClosed: true, arm: false, detail: "Kapalı devrede akım akar. Bobin demir kolu çekmeye başlar." },
  { label: "Kol çekildi", current: false, contactClosed: false, arm: true, detail: "Tokmak vurdu. Kol kontağı ayırdı ve bobine akım sağlayan devre açıldı." },
  { label: "Yay geri getirdi", current: true, contactClosed: true, arm: false, detail: "Yay kolu başlangıç konumuna getirdi. Düğme basılıysa kontak devreyi tekrar kapatır." },
] as const;

const bellExample: WorkedExample = {
  title: "Zil düğmesi basılıyken neden vuruş tekrarlanır?",
  prompt: "Zil düğmesi basılı tutuluyor. Tokmak ilk kez vurduktan sonra bobin kısa bir an akımsız kalıyor. Düğme bırakılmadan akım nasıl yeniden başlar?",
  strategy: "Düğme ile bobini besleyen, hareketli kola bağlı seri kontağı ayrı düşün.",
  steps: [
    { label: "Kolu çeken etkiden başla", explanation: "Başta kontak kapalı. Akım geçen bobin demir kolu çekince tokmak zile vurur.", figureTitle: bellCycleTitle },
    { label: "Elektrik yolunu izle", explanation: "Kol hareketiyle seri kontak açılır. Bobin akımı kesilince çekme etkisi zayıflar." },
    { label: "Çevrimi tamamla", explanation: "Yay kolu geri getirerek kontağı yeniden kapatır. Düğme basılı kaldığı sürece bobine yeniden akım gider." },
  ],
  answer: "Akım, yay seri kontağı yeniden kapattığında geri gelir. Düğme basılı kaldıkça çekme, açılma ve geri dönüş tekrarlanır.",
  check: "Kontak açık konumda kalırsa yeni bir vuruş için gereken akım geri gelmez.",
  pitfall: "Akımın bir an kesilmesini düğmenin bırakılmasına bağlama. Bu çevrimde kontağı hareketli kol açar.",
};

export const electromagnetUseSupplements = [
  {
    title: electromagnetUsesTitle,
    figureTitle: electromagnetUsesTitle,
    paragraphs: [
      "Uygulamaları karşılaştırırken girişte neyi değiştirdiğini ve çıkışta ne gözlediğini ayır. İbreli hareketli bobinli ölçü aletinde ibre sapar. Motorda kuvvet çifti bir milin dönmesini sağlar.",
      "Gösterilen elektromanyetik askı örneğinde araç üzerindeki elektromıknatıs üstteki çelik kılavuza çekilir. Denetim sistemi aralığı algılar ve akımı ayarlar. Başka maglev tasarımları itmeden de yararlanabilir.",
      "Röle ve bazı eski telgraflarda elektromıknatıs hareketli kolu çeker. Röle bu hareketle başka bir devrenin kontağını değiştirir. Elektromıknatıslı vinç uygun demir ve çeliği kaldırır. Jeneratör ve alternatörde hareketten elektrik gerilimi elde edilir. Hızlandırıcılarda manyetik alan yüklü demeti yönlendirir, elektrik alanı enerjisini artırabilir.",
    ],
    summary: "Ölçü aleti ibreyi, motor mili, zil tokmağı hareket ettirir. Röle kontağı değiştirir. Maglev örneğinde denetlenen çekim temassız askı sağlar. Jeneratör harekete karşılık elektrik gerilimi üretir. Hızlandırıcıda manyetik alan demeti yönlendirir.",
    table: {
      layout: "table" as const,
      headers: ["Düzenek", "Giriş", "Gözlenen çıkış"],
      rows: electromagnetUses.map(({ name, input, output }) => [name, input, output]),
    },
    appendSection: true as const,
  },
  {
    title: electromagneticConversionTitle,
    figureTitle: electromagneticConversionTitle,
    paragraphs: [
      "Hoparlörde ses sinyalinin akımı bobinden geçer. Bobin mıknatısın alanında ileri geri hareket eder. Bağlı zar havayı titreştirir.",
      "Hareketli bobinli dinamik mikrofonda ses önce zarı ve bobini hareket ettirir. Manyetik alanda hareket eden bobinin uçlarında zamanla değişen gerilim oluşur. Alan ve hareketin uygun yönleri gerekir. Her mikrofon bu ilkeyle çalışmaz.",
    ],
    summary: "Hoparlörde elektrik sinyalinden ses oluşur. Dinamik mikrofonda sesin hareket ettirdiği bobinden elektrik sinyali elde edilir.",
    appendSection: true as const,
  },
  {
    title: bellCycleTitle,
    figureTitle: bellCycleTitle,
    paragraphs: ["Düğme basılıyken kapalı kontak bobini besler. Kol çekildikten sonra aynı kol kontağı açar. Çekim zayıflayınca yay kolu geri getirir ve kontak kapanır. Bu üç durumu sırayla dene."],
    summary: "Kontak kapalı → akım → kol çekilir ve vurur → kontak açılır → yay geri getirir. Düğme basılı kalırsa çevrim yeniden başlar.",
    examples: [bellExample],
    appendSection: true as const,
  },
];
