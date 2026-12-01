import { gardenAreaTitle, gardenAt } from "./gardenArea";
import type { WorkedExample } from "./guides/types";

const example: WorkedExample = {
  title: "Okul bahçesinde üç kenarı çitle kapat",
  prompt: "Düz bir duvar, dikdörtgen bahçenin bir kenarı olacak. Diğer üç kenar için 24 m çit var. Alanı en büyük yapan ölçüleri bul.",
  strategy: "İki dik kenara aynı x değerini ver. Geriye kalan çit uzunluğu duvara paralel kenarı belirler. Sonra alanı tek değişkenle karşılaştır.",
  steps: [
    { label: "Çiti üç kenara böl", expression: "2x + y = 24 ⇒ y = 24 − 2x", explanation: "x duvara dik derinlik, y duvara paralel kenar. İki ölçü de pozitif olacağı için 0 < x < 12.", figureTitle: gardenAreaTitle },
    { label: "Alanın değişimini bul", expression: "A(x)=24x−2x² ⇒ A′(x)=24−4x", explanation: "x < 6 iken türev pozitif, x > 6 iken negatif. Alan önce artar, sonra azalır." },
    { label: "Ölçüleri ve alanı denetle", expression: "x = 6 m, y = 12 m, A = 72 m²", explanation: "Her uygun değerde alan 72−2(x−6)². 72’ye yalnız x=6’da ulaşılır. Sınır denemelerinde bir kenar sıfırlanır ve bahçe oluşmaz." },
  ],
  answer: "6 m derinlik ve 12 m genişlik. En büyük alan 72 m².",
  check: "6 + 12 + 6 = 24 m çit kullanılır. x=4 ve x=8 için alan 64 m²’dir.",
  pitfall: "Dördüncü kenara da çit ayırırsan farklı bir kısıt çözersin. En büyük alanı veren şekil burada kare olmaz.",
};

export const gardenAreaSupplement = {
  title: gardenAreaTitle,
  figureTitle: gardenAreaTitle,
  appendSection: true as const,
  paragraphs: [
    "Bahçenin bir kenarı okul duvarı. Çit iki yanda ve duvarın karşısında. İki yan x metre olunca karşı kenara 24−2x metre kalır. x’i artırmak bahçeyi derinleştirir ama aynı anda genişliğini azaltır.",
    "Grafikte aynı x değerinin alanını izle. A=x(24−2x) ve A′=24−4x. x=6’nın solunda alan artar, sağında azalır. Genişlik 12 m, alan 72 m² olur. x=4 ve x=8’in alanı eşit olsa da iki bahçenin ölçüleri farklıdır.",
    "x=0 ve x=12 grafiğin sınırlarını gösterir. Biri derinliği, diğeri genişliği sıfırlar. Bu iki adayın hiçbiri bahçe olarak kullanılamaz.",
  ],
  summary: "Kısıt 2x+y=24. Fiziksel aralık 0<x<12. A′=24−4x, x=6’da pozitiften negatife geçer. Alan 72 m², genişlik 12 m.",
  table: {
    layout: "table" as const,
    headers: ["x (m)", "y (m)", "Alan (m²)", "A′(x)"],
    rows: [0, 4, 6, 8, 12].map((x) => {
      const { width, area, slope } = gardenAt(x);
      return [x, width, area, slope].map(String);
    }),
  },
  examples: [example],
};
