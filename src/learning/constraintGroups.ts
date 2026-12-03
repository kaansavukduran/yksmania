import type { GuideSection, WorkedExample } from "./guides/types";

export const packageChoiceTitle = "Paket sayısı ile parça sayısını birlikte tut";
export const equalGroupTitle = "Eşit toplamda önce grup büyüklüğünü ele";
export const paintedRowTitle = "Geçilen kutuları iki uçtan karşılaştır";

export const packageStock = [
  { parts: 4, stock: 1 }, { parts: 3, stock: 2 }, { parts: 2, stock: 4 }, { parts: 1, stock: 5 },
];

export const packagePlans = packageStock.flatMap(({ parts: a }, ai) => packageStock.slice(ai).flatMap(({ parts: b }, bi) =>
  packageStock.slice(ai + bi).flatMap(({ parts: c }) => {
    const parts = [a, b, c];
    if (a + b + c !== 7) return [];
    const amounts = packageStock.map(item => ({ ...item, count: parts.filter(p => p === item.parts).length }));
    if (amounts.some(item => item.count > item.stock)) return [];
    return [{ parts, amounts, canRepeat: amounts.every(item => item.count * 2 <= item.stock) }];
  }),
));

export const packageStockTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Kutudaki parça", "Bu büyüklükteki kutu sayısı"],
  rows: packageStock.map(({ parts, stock }) => [String(parts), String(stock)]),
};

export const packageChoiceExample: WorkedExample = {
  title: "İki ekip için aynı kutu planını kur",
  prompt: "İki ekip aynı türden üçer kapalı kutu alıyor. Her ekibin kutularında 7 parça olmalı. Çizelgedeki stokla hangi büyüklükler iki ekibe de verilebilir?",
  strategy: "Önce bir ekip için üç kutuyu ve toplam 7 koşulunu sağla. Sonra her boyutun iki ekip için gereken adedini stokla karşılaştır.",
  steps: [
    { label: "Büyüklük kümelerini kur", explanation: "Üç kutunun toplamı 7 olan olasılıklar 4 + 2 + 1, 3 + 3 + 1 ve 3 + 2 + 2. Sırayı değiştirince yeni büyüklük kümesi çıkmaz.", figureTitle: packageChoiceTitle },
    { label: "İki ekibin toplam stok ihtiyacı", explanation: "4 + 2 + 1 planında iki tane 4’lü kutu gerekir, stok 1. 3 + 3 + 1 planında dört tane 3’lü kutu gerekir, stok 2." },
    { label: "Kalan planı kontrol et", explanation: "3 + 2 + 2 planında iki 3’lü ve dört 2’li kutu kullanılır. İkisi de stokta var.", expression: "3 + 2 + 2 = 7" },
  ],
  answer: "Her ekibe bir 3’lü ve iki 2’li kutu verilir.",
  check: "Toplamda 6 kutu ve 14 parça kullanıldı. Her ekip üç kapalı kutu alır.",
  pitfall: "İki ekibe aynı toplamı vermek, iki ekibe aynı kutu türlerini vermek anlamına gelmez. İki şartı ayrı denetle.",
};

export const groupTokens = [1, 2, 3, 4, 5, 11];
export const groupTarget = groupTokens.reduce((sum, value) => sum + value, 0) / 2;
export const groupSizes = [
  { sizes: [1, 5], reasoning: "Bir fiş olan grup 1 fişini taşımalı. Toplamı 1, hedef 13." },
  { sizes: [2, 4], reasoning: "İki fişli grup 2’yi içerir. Toplam 13’e tamamlamak için 11 gerekir." },
  { sizes: [3, 3], reasoning: "İki grup da 3 fişini taşımalıydı. Stokta tek 3 var." },
];

export const equalGroupExample: WorkedExample = {
  title: "Grubun hem toplamını hem kart sayısını bul",
  prompt: "1, 2, 3, 4, 5 ve 11 yazılı altı fiş iki gruba ayrılıyor. Toplamlar eşit. Her grup, kendi fiş sayısını gösteren fişi içeriyor. 11 hangi fişle birlikte?",
  strategy: "Toplamı ikiye böl, sonra grup büyüklüğü çiftlerini dene. Zorunlu fişi önceden yerleştir.",
  steps: [
    { label: "Ortak toplamı bul", explanation: "Fişlerin toplamı 26. İki grupta da toplam 13 olmak zorunda.", expression: "26 ÷ 2 = 13" },
    { label: "Grup büyüklüklerini ele", explanation: "1 + 5 durumunda tek fiş 1 olur. 3 + 3 durumunda aynı 3 fişi iki gruba da giderdi. Geriye 2 + 4 kalır.", figureTitle: equalGroupTitle },
    { label: "İki fişli grubu tamamla", explanation: "Zorunlu 2 fişinin yanına 11 gelir. Diğer dört fiş 1, 3, 4 ve 5’tir ve aralarında 4 vardır.", expression: "2 + 11 = 1 + 3 + 4 + 5 = 13" },
  ],
  answer: "11, 2 ile aynı gruptadır.",
  check: "İki grup da 13 toplamını ve kendi büyüklüğünün fişini taşır.",
  pitfall: "Eşit toplam yeterli değildir. Önce grup büyüklüğü için gerekli fişi ayır.",
};

export const rowLength = 7;
export const rowClues = [
  { person: "A", blue: 2, green: 2 },
  { person: "B", blue: 3, green: 2 },
  { person: "C", blue: 5, green: 1 },
];

export function rowPositions(cAtRight: boolean) {
  return rowClues.map(({ person, blue, green }) => {
    const seen = blue + green;
    const d = person === "C" ? 1 : -1;
    const position = d === 1 ? seen + 1 : rowLength - seen;
    return { person, seen, position: cAtRight ? position : rowLength + 1 - position, direction: cAtRight ? -d : d };
  });
}

export const rowClueTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Kişi", "Geçtiği mavi kutu", "Geçtiği yeşil kutu"],
  rows: rowClues.map(({ person, blue, green }) => [person, String(blue), String(green)]),
};

export const paintedRowExample: WorkedExample = {
  title: "İki uçlu sırada ortak yolu karşılaştır",
  prompt: "Bir koridorda yedi kutu yan yana. A, B ve C farklı birer kutudan çıkışa yürüyor. Kendi kutularını saymıyorlar. A iki mavi ve iki yeşil, B üç mavi ve iki yeşil, C beş mavi ve bir yeşil kutu geçiyor. Hangi renkteki kutulardan başladılar?",
  strategy: "Geçilen kutu adedinden olası konumları bul. Sağ ve sol değiştiğinde sıra ayna görüntüsü olur. Yolların ortak parçasındaki renkleri karşılaştır.",
  steps: [
    { label: "C’nin yerini belirle", explanation: "Altı kutuyu geçmek için C bir uçtadır. C’yi sağ uca koy. İlk altı kutudan yalnız biri yeşildir.", figureTitle: paintedRowTitle },
    { label: "B’nin yolunu bul", explanation: "B, 6. kutudan sola giderse C’nin gördüğü altı kutunun içinde iki yeşil görmesi gerekir ve bu mümkün değildir. B, 2. kutudan sağa gider. İkinci yeşil, C’nin kutusudur. İlk iki kutu mavidir." },
    { label: "A’nın yolunu ve rengini bul", explanation: "A 5. kutudan sola giderse ilk dört kutuda iki yeşil gerekirdi. A, 3. kutudan sağa gider. A’nın geçtiği dört kutuda iki yeşil var. Kendi kutusu C’nin gördüğü tek yeşil kutu olamaz, mavidir." },
  ],
  answer: "A mavi, B mavi, C yeşil.",
  check: "C’yi diğer uca koyup tüm sırayı ters çevir. Her kişinin gördüğü mavi ve yeşil sayıları aynı kalır.",
  pitfall: "Bir kişi kendi kutusunu saymaz. Uzunluğu doğru olan iki yolun renk şartlarını ayrı ayrı denetle.",
};
