import type { GuideSection, WorkedExample } from "./guides/types";

export const earthquakeProtectionTitle = "Sarsıntıda çök, kapan ve tutun";
export const earthquakeHoldExampleTitle = "Masanın ayağını tutarken başı koru";

export const earthquakeProtectionStages = [
  { label: "Çök", detail: "Denge kaybı ve düşme riskini azaltmak için ellerin ve dizlerin üzerine alçal." },
  { label: "Kapan", detail: "Yakında sağlam bir masa varsa altına gir. Başını ve boynunu kolunla koru." },
  { label: "Tutun", detail: "Masanın ayağına bir elinle tutun. Diğer kolunla başını ve boynunu koruyarak sarsıntının bitmesini bekle." },
] as const;

export const earthquakeProtectionSection: GuideSection = {
  title: earthquakeProtectionTitle,
  figureTitle: earthquakeProtectionTitle,
  paragraphs: [
    "Deprem hazırlığı sarsıntıdan önce başlar. Devrilebilen ağır eşyaları sabitle. Güvenli noktaları, çıkış yolunu ve toplanma yerini belirle. Kolay erişilen bir acil durum çantası hazırla.",
    "İçerideyken sarsıntı başlarsa pencerelerden ve devrilebilecek eşyalardan uzak dur. Merdivene, balkona ya da asansöre koşma. Çizimde yakında sağlam bir masa bulunan örnekte Çök, Kapan, Tutun sırasını izle.",
    "Yakında masa yoksa cam ve yüksek eşyalardan uzakta alçalıp başını ve boynunu koru. Tekerlekli sandalye kullanıyorsan tekerlekleri kilitle ve başını, boynunu koru. Sarsıntı bitince çevren güvenliyse belirlenmiş tahliye yolunu izle.",
  ],
};

export const earthquakeProtectionExample: WorkedExample = {
  title: "Sınıfta sarsıntı sürerken hangi hareketi yaparsın?",
  prompt: "Sınıftasın. Hemen yanında sağlam bir sıra var ve sarsıntı devam ediyor. Başını ve boynunu koruyarak nasıl davranırsın?",
  strategy: "Önce bulunulan yerde korunma hareketini düşün. Tahliyeyi sarsıntı sonrasına bırak.",
  steps: [
    { label: "Güvenli noktaya alçal", explanation: "Sıranın yanındaysan ellerin ve dizlerin üzerine çök. Sıranın altında başını ve boynunu koru." },
    { label: "Korumayı sürdür", explanation: "Sıranın ayağına bir elinle tutun. Sarsıntı sona erene kadar diğer kolunla başını koru.", figureTitle: earthquakeHoldExampleTitle },
  ],
  answer: "Çök, kapan ve tutun. Sarsıntı bittikten sonra güvenli tahliye yolunu izle.",
  check: "Şekilde baş masanın altında, bir el masanın ayağında ve diğer kol başın yanında.",
  pitfall: "Sarsıntı sırasında merdivene koşmak düşme ve düşen cisimlerle karşılaşma riskini artırabilir.",
};
