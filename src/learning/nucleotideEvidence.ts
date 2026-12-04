import type { GuideSection } from "./guides/types";

export const nucleotideBuildTitle = "Bir nükleotidi üç parçayla kur";
export const antiparallelTitle = "Zincirin yönü şekerin karbon numaralarından gelir";
export const doubleHelixTitle = "Çift sarmalda pürin ile pirimidin karşılaşır";

const nucleotideNames: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Bazlar", "DNA monofosfatı", "RNA monofosfatı"],
  rows: [
    ["Adenin · A", "Deoksiadenozin monofosfat · dAMP", "Adenozin monofosfat · AMP"],
    ["Guanin · G", "Deoksiguanozin monofosfat · dGMP", "Guanozin monofosfat · GMP"],
    ["Sitozin · C", "Deoksisitidin monofosfat · dCMP", "Sitidin monofosfat · CMP"],
    ["Timin · T ve urasil · U", "Deoksitimidin monofosfat · dTMP", "Uridin monofosfat · UMP"],
  ],
};

export const nucleotideStructureSupplements = [
  {
    title: nucleotideBuildTitle,
    figureTitle: nucleotideBuildTitle,
    table: nucleotideNames,
    paragraphs: ["Bazın adı, nükleozitin adı ve nükleotidin adı farklı olabilir. Adenin ile riboz birleşince adenozin oluşur. Bu açık örnekte 5′ konumuna tek fosfat bağlıysa adenozin monofosfat (AMP) denir. Kısaltmanın başındaki d, şekerin deoksiriboz olduğunu gösterir. Tablodaki adlar tek fosfat taşıyan serbest yapı taşlarının örnekleridir."],
    summary: "Baz + şeker nükleozittir. Fosfat da eklendiğinde nükleotit adı verilir. dAMP ve AMP arasındaki fark, 2′ karbonundaki şeker grubudur.",
  },
  {
    title: antiparallelTitle,
    figureTitle: antiparallelTitle,
    paragraphs: [],
  },
  {
    title: doubleHelixTitle,
    figureTitle: doubleHelixTitle,
    paragraphs: ["Ders modelinde 0,34 nm ardışık baz çiftleri boyunca eksen yönündeki uzaklıktır. Yaklaşık 3,4 nm, bir tur boyunca aynı yöndeki mesafedir. Yaklaşık 2 nm ise sarmalın bir kenarından karşı kenarına olan çapıdır. Bir turda yaklaşık on baz çifti bulunması, iki zincir birlikte sayılırken yaklaşık yirmi nükleotit demektir."],
    summary: "0,34 nm ardışık baz çiftleri arasındaki adım, 3,4 nm tur boyunca mesafe, 2 nm yaklaşık çaptır.",
  },
];
