import type { RecallEntry } from "./guides/types";
import { lewisDecisionTitle } from "./lewisSourceMethods";

export const lewisIndependentGroup = "Lewis bağımsız prova";
export const lewisRepairGroup = "Lewis hata onarımı";

const independent: [prompt: string, answer: string][] = [
  ["16. gruptaki nötr bir ana grup atomunun Lewis sembolünde kaç nokta var?", "Altı nokta. 16 − 10 = 6 değerlik elektronu. Nötr tür için yük düzeltmesi yok."],
  ["Sr’nin proton sayısı 38 ve nötr değerlik elektron sayısı 2. Sr²⁺ için toplam elektron ve Lewis nokta sayısı kaç?", "Toplam 38 − 2 = 36 elektron. Lewis sembolünde 2 − 2 = 0 nokta. İç elektronlar sembolde çizilmez."],
  ["SH⁻’ta S altı, H bir değerlik elektronu getirir. S–H tek bağından sonra S’de kaç yalnız çift kalır?", "Yükten bir elektron gelir. 6 + 1 + 1 = 8. Bağ iki elektron kullanır. Kalan altı elektron S’de üç yalnız çift olur."],
  ["N₂’nin toplam 10 değerlik elektronu var. İki N de oktet yapıyorsa bağ mertebesi ve N başına yalnız çift sayısı kaç?", "Üçlü bağ altı elektron kullanır. Kalan dört elektron, her N’de bir yalnız çift olur. Her N çevresinde 6 + 2 = 8."],
  ["C:4, S:6 değerlik elektronu. S–C–S çizimindeki iki tek bağ ve S’lerin altı yalnız çifti toplam 16 kullanıyor. Merkezi nasıl düzeltirsin?", "C çevresinde dört elektron var. Her S’den bir yalnız çifti bağa taşı. S=C=S olur, toplam 16 kalır."],
  ["Katı MgF₂ formülü hangi oranı verir? Bu formülle birim hücrenin geometrisi bulunabilir mi?", "1 Mg²⁺ için 2 F⁻. Formül birimi bileşim oranı, birim hücre kristalin tekrarlanan uzaysal parçasıdır. Formül tek başına hücre geometrisini vermez."],
  ["Nötr NH₃ ve NH₄⁺ aynı sekiz değerlik elektronunu nasıl kullanır?", "NH₃: 5 + 3 = 8. Üç bağ ve bir yalnız çift. NH₄⁺: 5 + 4 − 1 = 8. Dört bağ, N üzerinde yalnız çift yok."],
  ["Başlangıç çiziminde bir H iki ayrı atoma sıradan tek bağlarla bağlanmış. İlk hangi sayıyı kontrol edersin?", "H çevresindeki 2 + 2 = 4 elektron, duet sınırını aşar. Bu basit Lewis iskeletinde H uçta tek bağla gösterilir."],
  ["He’nin iki noktası neden iki ayrı tarafta tek tek durmaz?", "İlk katmandaki iki elektron eşleşmiştir. Toplam iki nokta değişmez, tek bir çift olarak çizilir."],
  ["Z=4 ve iki dış elektronu olan Be’nin Be²⁺ Lewis sembolü noktasız. İyonda gerçek elektron sayısı kaç?", "4 − 2 = 2. Nötr atomun iki dış elektronu verilmiştir. Kalan iki iç elektron sembolde çizilmez."],
  ["BF₃’te üç tek bağ ve F’lerde dokuz yalnız çift var. B çevresinde kaç elektron sayarsın? Sekize tamamlamak için elektron eklenir mi?", "B, üç bağın altı elektronunu sayar. Bağlardaki 6 ve yalnız çiftlerdeki 18, bütçenin 24’ünü de kullanır. Bütçeyi artırmadan eksik oktet koşulu kabul edilir."],
  ["N₂, HCl, NO₃⁻ ve katı CaF₂’yi tanecik türüne göre sırala.", "N₂ element molekülü, HCl bileşik molekülü, NO₃⁻ çok atomlu iyon, CaF₂ iyonik katının 1:2 formül birimidir."],
  ["O₂²⁻’te O başına altı değerlik elektronu veriliyor. Toplam bütçeyi, bağ mertebesini ve her O’daki yalnız çift sayısını söyle.", "2×6 + 2 = 14. Tek bağ iki elektron, iki O’daki toplam altı yalnız çift on iki elektron kullanır. O başına üç yalnız çift."],
];

const repairs: [prompt: string, answer: string][] = [
  ["NH₄⁺ için +1 yük çıkarılmadı ve 9 elektron sayıldı. Aynı hatayı H₃O⁺ için onar. O altı, H bir değerlik elektronu getirir.", "H₃O⁺ bütçesi 6 + 3 − 1 = 8. Üç bağ altı elektron kullanır. O’da iki elektron, yani bir yalnız çift kalır."],
  ["O₂’ye bir tek bağ ve her O’ya üç yalnız çift çizildi. Nötr bütçeden kaç elektron fazla?", "Çizim 2 + 6 + 6 = 14, nötr bütçe 12. Doğru basit gösterimde çift bağ dört elektron kullanır. Her O’da iki yalnız çiftle toplam 4 + 8 = 12."],
];

const recall: RecallEntry[] = [
  ...independent.map(([prompt, answer]) => ({ group: lewisIndependentGroup, prompt, answer })),
  ...repairs.map(([prompt, answer]) => ({ group: lewisRepairGroup, prompt, answer })),
];

export const lewisSourceReview = {
  title: lewisDecisionTitle,
  paragraphs: [],
  recall,
};
