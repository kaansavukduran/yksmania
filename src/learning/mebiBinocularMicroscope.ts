import type { GuideSection, WorkedExample } from "./guides/types";

export const microscopePhotoTitle = "Mikroskopta objektifi ve göz merceğini bul";
export const microscopeHeadTitle = "Prizmadan iki göz merceğine";
export const microscopeSolutionTitle = "Işığın iki kola ayrıldığı yer";

export function microscopePowers(reflectedPercent: number) {
  return { left: 100 - reflectedPercent, right: reflectedPercent };
}

export const microscopePhotoSection: GuideSection = {
  title: microscopePhotoTitle,
  figureTitle: microscopePhotoTitle,
  paragraphs: [
    "Tablanın üstüne örnek konur. Hemen yukarısındaki döner parçada objektifler, başlığın tepesinde göz merceği tüpleri bulunur. Fotoğrafta sağdaki tüpün mercek yüzeyi görülüyor.",
  ],
};

export const microscopeHeadSection: GuideSection = {
  title: microscopeHeadTitle,
  figureTitle: microscopeHeadTitle,
  paragraphs: [
    "Örnekten geçen ışığı objektif toplar. İki gözlü bir mikroskopta başlığın içindeki ışık ayırıcı, aynı örnekten gelen demeti iki kola böler. Bir kısmı düz geçer, kalan kısmı yön değiştirir.",
    "Dik prizma, yandan gelen kolu yukarıdaki ikinci göz merceğine çevirir. İki göz böylece aynı örnek alanını görür. Objektif ve göz mercekleri görüntüyü oluşturur. Buradaki prizmanın görevi ışık yolunu katlamaktır.",
    "Sürgü ideal ayırıcıdaki yansıma payını değiştirir. İki kola gelen toplam güç 100 birim kalır. %50 konumunda ikisi eşit güç alır. Gerçek bir başlıkta cam yüzeyleri ve kaplamalar ışığın bir bölümünü kaybettirebilir.",
  ],
};

export const microscopeHeadExample: WorkedExample = {
  title: "Göz merceklerine düşen gücü karşılaştır",
  prompt: "Objektiften 100 birim ışık geliyor. Kayıpsız ayırıcı ışığın %40’ını sağ kola yansıtıyor. İki göz merceğine kaçar birim gider ve sağdaki dik prizma ışığı hangi yöne çevirir?",
  strategy: "Önce sağa yansıyan payı bul. Sonra giren ışıktan çıkar ve düz giden payı hesapla.",
  steps: [
    { label: "Sağ kol", expression: "100 × 0,40 = 40 birim", explanation: "Yansıyan demet önce yana doğru ilerler." },
    { label: "Sol kol", expression: "100 − 40 = 60 birim", explanation: "Ayırıcıdan düz geçen demet soldaki göz merceğine gider." },
    { label: "Yön değişimi", expression: "Yana doğru → yukarı", explanation: "Sağdaki prizma yana giden kolu yukarıdaki göz merceğine çevirir.", figureTitle: microscopeSolutionTitle },
  ],
  answer: "Sol 60 birim, sağ 40 birim. Sağdaki prizma ışığı yukarı çevirir.",
  check: "60 + 40 = 100. İki kolun toplamı örnekte gelen ışığı karşılar.",
  pitfall: "Ayırıcının iki kola da başlangıçtaki 100 birimi yolladığını düşünmek.",
};
