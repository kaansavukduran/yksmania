import type { GuideSection, WorkedExample } from "./guides/types";

export const roadMiragePhotoTitle = "Sıcak asfalt üzerinde serap";
export const roadMirageTitle = "Sıcak yolda ışığın eğilen yolunu izle";
export const roadMirageSolutionTitle = "Gerçek ışın yoldan önce yukarı döner";
export const eyeHeightM = 1.6;
export const turningHeightM = .25;
export const skyEndHeightM = 3.1;
const groundIndex = 1.00025;

export function roadMirageAt(gradientUnits: number) {
  const gradient = gradientUnits * 1e-5;
  const indexAt = (height: number) => groundIndex + gradient * height;
  const invariant = indexAt(turningHeightM);
  const awayFromTurn = (height: number) => invariant / gradient * Math.acosh(indexAt(height) / invariant);
  const turningX = awayFromTurn(eyeHeightM);
  const skyEndX = turningX + awayFromTurn(skyEndHeightM);
  const apparentGroundX = eyeHeightM / Math.tan(Math.acos(invariant / indexAt(eyeHeightM)));
  const heightAt = (x: number) => turningHeightM + invariant / gradient * (Math.cosh(gradient * (x - turningX) / invariant) - 1);
  return { turningX, skyEndX, apparentGroundX, heightAt };
}

export const roadMiragePhotoSection: GuideSection = {
  title: "Asfalttaki yansıma görünümü",
  figureTitle: roadMiragePhotoTitle,
  paragraphs: [
    "Fotoğrafta uzaktaki araçların hemen altındaki parlak bölgeye bak. Yol ıslakmış gibi görünebilir. Sıcak asfaltın ısıttığı en alçak hava tabakasında kırılma indisi genellikle yukarıdaki serin havaya göre biraz daha küçüktür.",
    "Farklı yüksekliklerde değişen indis ışığın yolunu büker. Araç ve gökyüzü yönünden gelen bazı ışınlar alçalır, yere değmeden yukarı döner ve göze ulaşır. Model, fotoğrafta ölçülmüş sıcaklık ve uzaklık değerleri kullanmadan bu yolu gösterir.",
  ],
};

export const roadMirageSection: GuideSection = {
  title: roadMirageTitle,
  figureTitle: roadMirageTitle,
  paragraphs: [
    "Başlangıçta yolun üzerindeki hava en sıcak, yukarıdaki hava daha serin. Uygulama kırılma indisinin yükseklikle sabit hızda arttığı basit bir örnek kullanır. Işın, ayrı bir ayna yüzeyi olmadan yavaşça yön değiştirir.",
    "Gerçek ışın en alçak noktasında bir an yataydır. Sonra daha yüksekten göze ulaşır. Göz ışığın ulaştığı doğrultuyu aşağıya doğru dümdüz uzatır. Böylece görüntü yol düzeyinde ya da daha aşağıda sanılır.",
    "Şekilde yükseklik, yatay uzaklığa göre büyütülmüştür. Sürgü, metre başına indis artışını değiştirir. İki noktanın yüksekliği sabit tutulur. İndis farkı büyüdükçe aynı yüksekliklere ulaşan örnek ışın daha kısa yatay yol alır.",
  ],
};

export const roadMirageExample: WorkedExample = {
  title: "Yolda su birikmiş gibi görünürken ışık nereye değiyor?",
  prompt: "Sıcak asfaltın üzerindeki modelde ışın yere değmeden alçalıp yükseliyor. Yolun altında görülüyormuş gibi duran görüntü nasıl açıklanır?",
  strategy: "Gerçek eğri ışın ile göze ulaşan son doğrultunun düz uzantısını karşılaştır.",
  steps: [
    { label: "Gerçek yol", expression: "Değişen hava indisi → eğilen ışın", explanation: "Işın zemindeki bir yüzey yerine hava içinde dönüyor." },
    { label: "Görünür yol", expression: "Göze gelen yön → düz geri uzantı", explanation: "Görüntü bu uzantı üzerinde, yol yönünde görünür.", figureTitle: roadMirageSolutionTitle },
  ],
  answer: "Gerçek ışın hava içinde döner. Göz gelen ışının doğrultusunu düz geri uzattığı için görüntü asfalt yönünde görünür.",
  check: "Şekilde düz kesikli uzantı yola ulaşıyor. Gerçek eğri yolun en alt noktası zeminden yukarıda.",
  pitfall: "Kesikli uzantıyı göze ulaşmış gerçek ışının gittiği yol sanmak.",
};
