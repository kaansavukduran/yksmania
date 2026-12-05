import type { GuideSection, WorkedExample } from "./guides/types";

export const porroPrismTitle = "Dürbündeki iki prizmanın görevini ayır";
export const porroPrismSolutionTitle = "İki dik düzlemde dört tam yansıma";

export const porroPrismSection: GuideSection = {
  title: porroPrismTitle,
  figureTitle: porroPrismTitle,
  paragraphs: [
    "Porro düzeninde her dik ikizkenar prizmanın giriş ve çıkışı aynı geniş yüzdedir. Bir prizmanın birbirine dik iç yüzeylerinde iki tam yansıma olur. Işın aynı yüzün başka bir yerinden ters yöne çıkar.",
    "İkinci prizma ilkine göre 90° döndürülmüştür. İlk prizma bir yatay bileşeni, ikinci prizma ona dik olan bileşeni ters çevirir. Dört yansımadan sonra ışın giriş yönüne paralel ve yine aynı yönde, fakat başka bir konumdan çıkar.",
    "Bu prizma çifti objektifin oluşturduğu ters görüntüyü düzeltir ve uzun optik yolu daha kısa bir gövdeye sığdırır. Çizimde objektif ve göz merceği arasındaki prizma bloku açıldı. İki üçgeni tek düzlemde üst üste okumak yerine iki yansıma düzlemini ayrı izle.",
  ],
};

export const porroPrismExample: WorkedExample = {
  title: "Dürbündeki prizma sayısı ve dönüş yönü",
  prompt: "İki dik Porro prizmasının her birinde bir ışın iki yüzeye 45° ile ulaşıyor ve toplam iç yansıyor. Işın kaç kez yansır ve prizma çiftinden sonra girişe göre hangi yönde ilerler?",
  strategy: "Birinci prizmanın çıkış yönünü kullanarak ikinci prizmanın girişini yaz.",
  steps: [
    { label: "İlk prizma", expression: "2 temas; ileri → geri", explanation: "İki dik yansıtıcı yüz çıkışı ters çevirir." },
    { label: "İkinci prizma", expression: "2 temas daha; geri → ileri", explanation: "İkinci prizma ışığı yeniden ilk yöne çevirir. Çıkış hattı yana kaymıştır.", figureTitle: porroPrismSolutionTitle },
  ],
  answer: "Toplam 4 tam yansıma. Işın ilk girişe paralel ve aynı yönde ilerler.",
  check: "İki yansıtıcı düzlem grubu birbirine diktir. Birinci ve ikinci prizmanın çıkış oklarını ayır.",
  pitfall: "Bir prizmanın ters yönlü çıkışını bütün prizma bloğunun çıkışı sanmak.",
};
