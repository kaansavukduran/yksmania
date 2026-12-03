import type { GuideSection } from "./guides/types";

export const speciesKindTitle = "Önce hangi taneciğe baktığını söyle";
export const valenceGroupTitle = "Lewis, atomun bütün elektronlarını çizmez";
export const lewisErrorTitle = "Lewis çizimindeki ilk hatayı bul";
export const lewisDecisionTitle = "Verilene göre Lewis yöntemini seç";

type Table = NonNullable<GuideSection["table"]>;

const speciesTable: Table = {
  layout: "table",
  headers: ["Yapı", "Örnek", "Ayırt edici bilgi"],
  rows: [
    ["Nötr atom", "Na, Ne, O", "Tek atom. Proton ve elektron sayısı eşit."],
    ["İyon", "Na⁺, Cl⁻, NH₄⁺", "Yükü olan tek atom veya atom grubu."],
    ["Molekül", "H₂, H₂O, CO₂", "Kovalent bağla bağlı atomlar. H₂ element, H₂O bileşik molekülü."],
    ["İyonik formül birimi", "NaCl, MgCl₂", "İyonik katıda en sade iyon oranı. NaCl 1:1, MgCl₂ 1:2."],
  ],
};

const groupValues = [
  [1, "Na", "Na → Na⁺: bir elektron verilir."],
  [2, "Mg", "Mg → Mg²⁺: iki elektron verilir."],
  [13, "Al", "Al → Al³⁺: üç elektron verilir."],
  [14, "C", "Basit örneklerde dört bağ kurabilir."],
  [15, "N", "NH₃’te üç bağ ve bir yalnız çift."],
  [16, "O, S", "O²⁻ ve S²⁻ sekiz nokta taşır."],
  [17, "F, Cl", "F⁻ ve Cl⁻ sekiz nokta taşır."],
  [18, "Ne, He", "Ne dört çift, He bir çift taşır."],
] as const;

const valenceTable: Table = {
  layout: "table",
  headers: ["Ana grup", "Nötr değerlik e⁻", "Örnek", "Son kontrol"],
  rows: groupValues.map(([group, example, check]) => [
    String(group), group === 18 ? "8, He 2" : String(group > 2 ? group - 10 : group), example, check,
  ]),
};

const errorTable: Table = {
  layout: "table",
  headers: ["İlk hata", "Nasıl düzeltirsin?"],
  rows: [
    ["İyonu nötr çizmek", "Nötr atomun değerlik sayısına işaretli yükü uygula."],
    ["Sadece noktaları saymak", "Her bağ çizgisi için iki ortak elektron daha say."],
    ["H’yi iki bağla ortaya koymak", "Bu basit iskelette H uçta kalır ve tek bağla duet yapar."],
    ["Oktet için elektron eklemek", "İskeleti ve mevcut çiftlerin yerini denetle. Bütçeyi değiştirme."],
    ["Katı NaCl’yi molekül çizmek", "1:1 oran ile genişleyen iyon örgüsünü birlikte düşün."],
    ["Her çifti bağ saymak", "İki atom arasında paylaşılan çiftle tek atoma ait çifti ayır."],
    ["Okteti her türe zorlamak", "H için duet, BF₃ gibi örnekler için eksik oktet koşulunu kontrol et."],
  ],
};

const decisionTable: Table = {
  layout: "table",
  headers: ["Verilen", "İlk hamle", "Son kontrol"],
  rows: [
    ["Tek atomlu iyon", "Nötr değerlik sayısını yaz ve yükü uygula.", "Ana grup kuralını geçiş metaline kör uygulama."],
    ["Molekül formülü", "Toplamı bul. İskelet → tek bağ → uçlar → merkez → gerekiyorsa çoklu bağ.", "Bütçe, duet ya da oktet koşulu ve toplam yük."],
    ["Bağ ve yalnız çift sayısı", "Bağ çizgisini ve nokta çiftini ayrı say.", "Çift ve üçlü bağda her çizgi iki elektron."],
    ["İki aday çizim", "Her çizimin toplam elektronunu ve atom çevrelerini ayrı say.", "İstisnayı ve türün net yükünü kontrol et."],
    ["İyonik formül", "Katyon ve anyonu ayır. En küçük tam sayı oranını bul.", "Toplam yük sıfır olmalı."],
  ],
};

export const lewisSourceMethodSupplements = [{
  title: speciesKindTitle,
  paragraphs: [],
  table: speciesTable,
}, {
  title: valenceGroupTitle,
  paragraphs: [],
  table: valenceTable,
}, {
  title: lewisErrorTitle,
  paragraphs: ["Çizimin tamamını silmeden önce ilk yanlış kararı bul. Yük, nokta, çizgi ve atomların çevresi ayrı denetlenir."],
  summary: "İlk hatanın yerini bul. Yük, nokta, bağ ve atom çevresini ayrı kontrol et.",
  table: errorTable,
  appendSection: true as const,
}, {
  title: lewisDecisionTitle,
  paragraphs: [
    "Mg’nin 2. grupta ve iyonun 2+ yüklü olduğunu biliyorsan elektron dizilimini baştan yazmadan sıfır Lewis noktası sonucuna varabilirsin. Toplam elektron sayısı soruluyorsa proton sayısı da gerekir.",
    "Nötr Cl yedi, Cl⁻ sekiz nokta taşır. S²⁻ de sekiz noktaya ulaşır, ama başlangıcı altıdır ve iki elektron alır. Eşit nokta sayısı aynı tür ya da aynı yük demek değildir.",
    "Suyun iki O–H bağı ile iki yalnız çiftini daha önce sekiz elektron hesabıyla doğruladıysan, aynı nötr yapı için bütün dağılımı yeniden çizmen gerekmez. Yük veya atom sayısı değişirse bütçeyi baştan kur.",
  ],
  summary: "Kısa yolu ancak tür, ana grup ve yük belliyse kullan. Örneğin Mg²⁺ sıfır Lewis noktası taşır. Cl⁻ ve S²⁻ aynı nokta sayısına farklı yüklerle ulaşır.",
  table: decisionTable,
  appendSection: true as const,
}];
