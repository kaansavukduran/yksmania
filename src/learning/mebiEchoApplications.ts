import type { GuideSection, WorkedExample } from "./guides/types";
import { fetalUltrasoundTitle } from "./earlyDevelopmentTimeline";

export const sonarEchoTitle = "Sonarda gidiş ve dönüş";
export const sonarExampleFigure = "Sonar ölçümünün iki yolu";
export const ultrasoundEchoTitle = "Ultrason: sesin yankısı";
export const soundInWaterMps = 1500;

export const sonarRoundTripMs = (depthM: number) => 2 * depthM / soundInWaterMps * 1000;

export const sonarEchoSection: GuideSection = {
  title: sonarEchoTitle,
  figureTitle: sonarEchoTitle,
  paragraphs: [
    "Aktif sonar sudaki dönüştürücüden kısa bir ses darbesi gönderir. Darbenin bir bölümü balık, taban veya başka bir yüzeyden yansıyabilir. Aynı dönüştürücü yankıyı alınca gönderme ile alma arasındaki süreyi ölçer.",
    "Çizimde darbe deniz tabanına dik gidip aynı yoldan geri dönüyor. Süre iki yolu kapsar. Su içinde ses hızı 1.500 m/s kabul edilirse derinlik d = v·t/2 olur. Gerçek denizde ses hızı sıcaklık, tuzluluk ve basınca bağlı değişir.",
    "Derinliği artır ve tabandan yansıyan darbenin dönüş süresini karşılaştır. Tek başına süre yankının geldiği yüzeye olan uzaklığı verir. Bir balık sürüsünün konumu veya büyüklüğü için yankının yönü ve diğer ölçümler de gerekir.",
  ],
};

export const ultrasoundEchoSection: GuideSection = {
  title: "Ultrasonda doku sınırından yansıma",
  figureTitle: ultrasoundEchoTitle,
  paragraphs: [
    "Ultrason probu, insanın işitemeyeceği kadar yüksek frekanslı ses darbeleri gönderir. Ses farklı dokuların sınırlarına ulaştığında bir bölümü yansıyabilir. Prob bu yankıları algılar.",
    "Cihaz yankının dönüş süresi ve şiddeti gibi bilgileri kullanarak görüntü oluşturur. Sonarda dalga suda, burada vücut dokusunda ilerler. Uzaklık hesabında ilgili ortamdaki ses hızı kullanılır.",
  ],
};

export const ultrasoundPhotoSection: GuideSection = {
  title: "Ultrasonla elde edilmiş bir görüntü",
  figureTitle: fetalUltrasoundTitle,
  paragraphs: [
    "Buradaki gerçek görüntü, yaklaşık 12 haftalık bir gebelikte kaydedilmiştir. Çizimdeki gidiş ve dönüş ilkesi, probun topladığı yankılarla görüntüye dönüşür. Tek görüntüde görülen şekiller örneğe özgüdür.",
  ],
};

export const sonarEchoExample: WorkedExample = {
  title: "80 milisaniyede dönen yankının geldiği taban",
  scopeNote: "Ek pratik. Burada gidiş ve dönüş süresini sayısal uzaklığa dönüştürüyoruz.",
  prompt: "Gemiden dikine gönderilen darbe tabandan yansıyor. Aynı dönüştürücü yankıyı 80 ms sonra alıyor. Suda ses hızını 1.500 m/s kabul et. Dönüştürücü ile taban arası kaç metredir?",
  strategy: "Milisaniyeyi saniyeye çevir. Toplam yolun gidiş ve dönüş olduğunu işaretle.",
  steps: [
    { label: "Toplam süre", expression: "80 ms = 0,080 s", explanation: "Ölçüm gönderme ile alma arasındadır. İki yol eşit olduğundan tek yol 0,040 s sürer." },
    { label: "Tek yöndeki uzaklık", expression: "1.500 × 0,040 = 60 m", explanation: "Dönüştürücü ile taban arasındaki düz çizgi tek yönü temsil eder.", figureTitle: sonarExampleFigure },
  ],
  answer: "Dönüştürücü ile deniz tabanı arası 60 m’dir.",
  check: "Gidiş 60 m ve dönüş 60 m. Toplam 120 m, 1.500 m/s ile 0,080 saniyede alınır.",
  pitfall: "Hızı 0,080 saniyeyle çarparsan 120 m toplam yolu bulursun. Tabanın uzaklığı toplam yolun yarısıdır.",
};
