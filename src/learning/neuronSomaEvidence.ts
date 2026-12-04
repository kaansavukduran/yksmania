import type { WorkedExample } from "./guides/types";

export const neuronSomaTitle = "Nöronun gövdesini yakından incele";

const fromSomaExample: WorkedExample = {
  title: "Akson ucuna ulaştırılacak bir proteini izle",
  prompt: "Nöronun gövdesinde üretilen bir protein akson ucunun zarına yerleşecek. Çizimde yapım, düzenleme ve taşıma için hangi yapıları izlersin?",
  strategy: "Gövde içindeki yapıları görevlerine göre ayır. Ardından akson boyunca uzanan hücre iskeletini bul.",
  steps: [
    { label: "Yapımı bul", explanation: "Birçok zar veya salgı proteini, Nissl maddesinde bulunan granüllü ER üzerindeki ribozomlarda sentezlenir.", figureTitle: neuronSomaTitle },
    { label: "İşlenme ve yönlendirmeyi ayır", explanation: "Bazı proteinler Golgi aygıtında işlenir ve uygun yere gönderilecek biçimde paketlenir." },
    { label: "Uzantıdaki taşıma yolunu bul", explanation: "Mikrotübüller, motor proteinlerin kargoyu akson boyunca taşıyabildiği hücre iskeleti yollarıdır." },
  ],
  answer: "Ribozomlar proteini yapar, Golgi ilgili ürünleri işler ve mikrotübüller akson boyunca taşıma yolu sağlar.",
  check: "Nissl maddesini hücre gövdesinde, taşıma yollarını ise akson boyunca göster.",
  pitfall: "Protein sentezini akson boyunca ilerleyen elektriksel sinyalle karıştırmak.",
};

export const neuronSomaSupplement = {
  title: neuronSomaTitle,
  figureTitle: neuronSomaTitle,
  paragraphs: [
    "Ana nöron çiziminde hücre gövdesini bul ve bu yakın görünüme geç. Çekirdeğin çevresinde protein üretimine katılan Nissl maddesi, Golgi aygıtı, mitokondri ve lizozom bulunur. Aksonla dendritlere uzanan mikrotübüller hücre içi taşımayı destekler.",
    "Nissl maddesi, granüllü endoplazmik retikulum ile ribozomların oluşturduğu kümeleri anlatır. Hücre gövdesinde ve dendritlerde görülür. Bu yapıları nöronun tamamının üzerinde eşit dağılmış gibi çizmek bölümler arasındaki iş farkını gizler.",
  ],
  summary: "Çekirdek hücredeki kalıtsal bilgiyi taşır. Ribozomlar protein yapar, Golgi ürünleri işler. Mitokondri ATP üretimine, lizozom hücre içi parçalamaya ve mikrotübüller taşımaya katkı verir.",
  appendSection: true as const,
  examples: [fromSomaExample],
};

export const neuronGliaTitle = "Glia hücrelerinin biçimini görevleriyle eşleştir";

export const neuronGliaSupplement = {
  title: neuronGliaTitle,
  figureTitle: neuronGliaTitle,
  paragraphs: [
    "Nöronlardan başka hücreler de sinir dokusunda görev alır. Miyelin yapan iki hücreyi karşılaştır. Oligodendrosit beyin ve omurilikte, Schwann hücresi çevresel sinirlerde bulunur. Çizimde bir hücrenin hangi akson bölgesine ulaştığını izle.",
    "Astrositlerin uzantıları damarların ve nöronların çevresine ulaşabilir. Mikroglia hücresel atıkların uzaklaştırılmasına yardım eder. Ependim hücreleri sıvı bulunan boşlukları döşer. Görevi ayırt etmek için her adımda hücrenin yakınındaki yapıyı da oku.",
  ],
  summary: "Merkezde oligodendrosit, çevrede Schwann miyelin yapabilir. Astrosit ortamı düzenlemeye, mikroglia atıkları uzaklaştırmaya, ependim sıvı boşluklarının işleyişine katkı verir.",
  appendSection: true as const,
};
