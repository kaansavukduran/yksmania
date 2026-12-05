import type { GuideSection, WorkedExample } from "./guides/types";

export const prismCameraTitle = "Refleks fotoğraf makinesinde ışığın yolunu izle";
export const prismCameraSolutionTitle = "Çekimde ışık algılayıcıya gider";

export const prismCameraSection: GuideSection = {
  title: prismCameraTitle,
  figureTitle: prismCameraTitle,
  paragraphs: [
    "Optik vizörden bakarken objektiften gelen ışık eğik aynaya ulaşır. Ayna ışığı yukarı yöneltir. Odaklama ekranından geçen ışık beşgen prizmaya girer. İki yansıtıcı kaplamadan dönen ışık sağdaki vizör merceğine çıkar.",
    "Çekim anında ayna ışığın yolundan kaldırılır ve perde açılır. Bu kez objektiften gelen ışık algılayıcıya ulaşır. Aynalı optik vizör kısa süre karanlık kalır. Görselde bir merkez ışını izleniyor, objektifin tüm görüntü oluşturma süreci gösterilmiyor.",
    "Camdaki 22,5° geliş, cam–hava sınır açısı olan yaklaşık 41,8°’den küçük. Bu örnekte ışığı çeviren, beşgen prizmanın yansıtıcı kaplamalı iki yüzeyi. Periskopun önceki iki prizmasında ise 45° geliş tam iç yansıma verir.",
  ],
};

export const prismCameraExample: WorkedExample = {
  title: "Vizördeki görüntü çekim anında neden kaybolur?",
  prompt: "Optik vizörlü refleks fotoğraf makinesinde ayna kalktığı ve perde açıldığı anda objektiften gelen merkez ışınının yolu nasıl değişir?",
  strategy: "Yansıtan aynanın önceki ve sonraki konumunu karşılaştır. Sonra ışının ulaştığı parçayı bul.",
  steps: [
    { label: "Vizörden bakarken", expression: "Objektif → eğik ayna → beşgen prizma → vizör", explanation: "Ayna ışığı prizmanın alt açıklığına gönderir." },
    { label: "Çekim anında", expression: "Objektif → açık perde → algılayıcı", explanation: "Ayna kalkınca ışık vizöre çevrilmez. Açılan perde ışığı algılayıcıya bırakır.", figureTitle: prismCameraSolutionTitle },
  ],
  answer: "Ayna ışığın önünden kalkar. Işık algılayıcıya giderken optik vizör kısa süre karanlık kalır.",
  check: "Çekim adımındaki ok sağ alttaki algılayıcıya ulaşır.",
  pitfall: "Işık yolunu değiştiren hareketli aynayla algılayıcı önündeki açılır perdeyi karıştırmak.",
};
