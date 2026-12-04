import type { GuideSection } from "./guides/types";
import { nucleobases } from "./nucleobaseStructures";

export const nucleobaseStructureTitle = "Beş azotlu bazı halkalarından karşılaştır";

const table: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Baz", "Halka sayısı", "Grup", "Standart baz olarak"],
  rows: nucleobases.map(base => [`${base.name} (${base.symbol})`, String(base.rings), base.rings === 2 ? "Pürin" : "Pirimidin", base.location]),
};

export const nucleobaseStructureSupplement = {
  title: nucleobaseStructureTitle,
  figureTitle: nucleobaseStructureTitle,
  appendSection: true as const,
  table,
  paragraphs: [
    "Bir halkayı, bağları izleyip başladığın atoma döndüğün kapalı yol olarak düşün. Adenin ve guaninde birbirine bitişik iki halka vardır. Sitozin, timin ve urasilde tek bir halka vardır. Aynı grup içinde bazlar halka dışındaki atomlarıyla farklılaşır.",
    "Timin ve urasili aynı yönlerden karşılaştır. Timinin halkasına bağlı fazladan bir metil grubu (CH₃) vardır. Standart DNA dizisinde A, G, C ve T, standart RNA dizisinde A, G, C ve U kullanılır. Bu çizimlerde yalnız bazın atomları bulunur. Nükleotidin diğer parçaları pentoz ve fosfattır.",
  ],
  summary: "İki halka pürin, bir halka pirimidin. Timin ile urasili karşılaştırırken halka dışındaki metil grubunu bul.",
};
