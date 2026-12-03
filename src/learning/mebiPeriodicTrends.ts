import type { GuideSection } from "./guides/types";

export const periodicTrendsTitle = "Periyodik eğilimlerde iki yönü karşılaştır";
export const oxideTrendTitle = "Üçüncü periyot oksitlerinde davranış değişir";

export const periodicTrends = [
  { label: "Atom yarıçapı", across: "Küçülür", down: "Büyür", why: "Aynı periyotta iç katmanlar benzer, etkin çekirdek çekimi artar. Aşağıda yeni katmanlar eklenir. Atom ve iyon yarıçaplarını ayrı karşılaştır." },
  { label: "Birinci iyonlaşma enerjisi", across: "Artar", down: "Azalır", why: "Dış elektronu koparmak için gereken enerjidir. Be–B ve N–O, aynı periyottaki genel artışın istisnalarına örnektir." },
  { label: "Elektronegatiflik", across: "Artar", down: "Azalır", why: "Bağdaki ortak elektronları çekme eğilimidir. Flor Pauling ölçeğinde en yüksek değerdedir. Pek çok soy gaz için bu karşılaştırmada değer kullanılmaz." },
  { label: "İlk elektron ilgisi", across: "Genelde daha çok enerji açığa çıkar", down: "Genelde daha az enerji açığa çıkar", why: "Gaz atomuna elektron eklenmesiyle ilgilidir. Cl ilk elektron alımında F’den daha çok enerji açığa çıkarır. Sorudaki enerji işareti tanımını oku." },
  { label: "Metalik özellik", across: "Azalır", down: "Artar", why: "Elektron verme eğilimiyle ilişkilendirilen okul modeli. İletkenlik ve tepkime hızı için tek başına sıralama vermez." },
  { label: "Ametalik özellik", across: "Artar", down: "Azalır", why: "Ametallerin eğilimlerini benzer bağlamda karşılaştır. Flor ve klor örneğinde elektronegatiflik, elektron ilgisiyle karıştırılmamalı." },
  { label: "Oksitlerin asidik karakteri", across: "Genelde artar", down: "Genelde azalır", why: "Benzer oksitleri karşılaştır. Üçüncü periyotta Al₂O₃ amfoter, SiO₂ asidiktir. Oksidin formülü ve yükseltgenme basamağı sonucu etkiler." },
  { label: "Oksitlerin bazik karakteri", across: "Genelde azalır", down: "Genelde artar", why: "Na₂O ve MgO baziktir. Al₂O₃ hem asitlerle hem uygun bazlarla tepkime verebilir. Eğilim bütün oksitler için koşulsuz bir kural değildir." },
];

export const periodicTrendsTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Özellik", "Periyotta sağa", "Grupta aşağı", "Neden ve sınır"],
  rows: periodicTrends.map(({ label, across, down, why }) => [label, across, down, why]),
};

export const oxideExamples = [
  { symbol: "Na₂O", className: "Bazik", detail: "Su ile NaOH oluşturur." },
  { symbol: "MgO", className: "Bazik", detail: "Asitle tepkimesinde tuz ve su oluşur." },
  { symbol: "Al₂O₃", className: "Amfoter", detail: "Asitle ve uygun kuvvetli bazla tepkime verebilir." },
  { symbol: "SiO₂", className: "Asidik", detail: "Suya konduğunda doğrudan asit oluşturmaz. Uygun koşulda bazla tepkimesi asidik karakterini gösterir." },
  { symbol: "P₄O₁₀", className: "Asidik", detail: "Suyla fosforik asit oluşturur." },
];

export const oxideTrendTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Oksit", "Asit–baz karakteri", "Nasıl anlaşılır?"],
  rows: oxideExamples.map(({ symbol, className, detail }) => [symbol, className, detail]),
};
