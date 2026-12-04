import type { GuideSection } from "./guides/types";

export const arteryNarrowingTitle = "Arterin daralması ve tıkanması";
export const circulationEventsTitle = "Dolaşımda olayın nerede olduğunu bul";
export const venousValveTitle = "Toplardamar kapağında akış yönünü karşılaştır";
export const bloodCountMeaningTitle =
  "Kan hücresi sayısını ve hemoglobini ayır";

const circulationEvents: NonNullable<GuideSection["table"]> = {
  layout: "table",
  rowHeaders: true,
  headers: ["Olay", "Nerede?", "Ne değişir?"],
  rows: [
    [
      "Ateroskleroz",
      "Arter duvarı",
      "Plak, kanın geçtiği açıklığı daraltabilir.",
    ],
    [
      "Varis",
      "Toplardamar",
      "Kapak çalışması bozulunca geriye kaçış ve genişleme görülebilir.",
    ],
    [
      "Kalp krizi",
      "Koroner dolaşım",
      "Oksijeni azalan kalp kası zarar görebilir.",
    ],
    [
      "İnme",
      "Beyin dolaşımı",
      "Tıkanma ya da kanama beyin dokusuna zarar verebilir.",
    ],
  ],
};

const bloodCountMeaning: NonNullable<GuideSection["table"]> = {
  layout: "table",
  rowHeaders: true,
  headers: ["Kavram", "Ne değişir?"],
  rows: [
    [
      "Anemi",
      "Kanın oksijen taşıma kapasitesi azalır. Hemoglobin derişimi önemli bir ölçümdür.",
    ],
    [
      "Talasemi",
      "Kalıtsal değişiklik hemoglobinin globin zincirlerinin üretimini etkiler.",
    ],
    [
      "Lösemi",
      "Kan yapıcı hücrelerin bir grubu anormal biçimde çoğalır. Akyuvar sayısı değişken olabilir.",
    ],
    [
      "Kangren",
      "Kanlanma kaybı veya enfeksiyon gibi nedenlerle bir doku bölgesi canlılığını yitirir.",
    ],
  ],
};

export const circulationMechanismSupplements = [
  {
    title: arteryNarrowingTitle,
    figureTitle: arteryNarrowingTitle,
    appendSection: true as const,
    paragraphs: [
      "Bir atardamarın içinde kanın geçtiği boşluğa lümen denir. Aterosklerozda bir plak damar duvarında gelişir ve bu açıklığın bir bölümünü kaplayabilir. Pıhtı lümeni kısmen ya da tamamen kapatabilir. Çizimde akış okunun nereye kadar ilerlediğine bak.",
      "Trombüs, oluştuğu damardaki pıhtıdır. Bir parçası kopup kanla taşınırsa embolüs olabilir. Parçanın başka yerde akışı kesmesi emboli örneğidir.",
    ],
    summary:
      "Plak arter duvarında, pıhtı kanın geçtiği boşlukta gösterilir. Tıkanan yolun ilerisindeki doku daha az kan alabilir.",
  },
  {
    title: circulationEventsTitle,
    appendSection: true as const,
    paragraphs: [
      "Bir soruda önce etkilenen damarı veya dokuyu bul. Damar duvarında plak, toplardamar kapağında kaçak, kalp kasına giden kanın azalması ve beyin damarında akışın bozulması ayrı durumlardır.",
    ],
    summary:
      "Önce sorunun etkilenen yapısını bul. Sonra duvar, kapak, kan akışı ve doku etkisini ayır.",
    table: circulationEvents,
  },
  {
    title: venousValveTitle,
    figureTitle: venousValveTitle,
    appendSection: true as const,
    paragraphs: [
      "Bacak toplardamarındaki kapak, kan kalbe doğru akarken açılır. Akış ters yönde başlayınca yaprakçıklar birbirine yaklaşır ve geri kaçışı sınırlar. Yaprakçıklar arasında bir aralık kalırsa kanın bir bölümü geri akabilir.",
      "Kapak ve damar duvarı değişiklikleri, toplardamarın genişleyip kıvrımlı görünmesine katkıda bulunabilir. Bu süreçte arter plağının yaptığı daralmadan farklı bir damar yapısı etkilenir.",
    ],
    summary:
      "Toplardamar kapağının şekli ve kanın yönü birlikte değişir. Geri kaçış, artan toplardamar basıncı ve genişlemeyle ilişkilidir.",
  },
  {
    title: bloodCountMeaningTitle,
    appendSection: true as const,
    paragraphs: [
      "Hemoglobin oksijen taşıyan proteindir. Bir soruda hemoglobin derişimi verildiğinde onu alyuvar adedi veya hematokritle karıştırma. Kan yapımı, kan kaybı ve alyuvar yıkımı hemoglobin değerini etkileyebilen ayrı süreçlerdir.",
      "Lösemi, olgunlaşma ve çoğalma düzeni bozulan kan yapıcı hücrelerle ilişkilidir. Her akyuvar artışı lösemi anlamına gelmez. Kangrende asıl ayırt edici olay ise bir dokunun canlılığını kaybetmesidir.",
    ],
    summary:
      "Anemi, talasemi, lösemi ve kangrenin hangi hücreyi, proteini veya dokuyu etkilediğini ayrı ayrı bul.",
    table: bloodCountMeaning,
  },
];
