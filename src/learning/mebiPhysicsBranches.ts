import type { GuideSection, WorkedExample } from "./guides/types";

export const physicsBranchesTitle = "Fiziğin sekiz alt alanı";
export const physicsBranchesSolutionTitle = "Bir buz küpünün erimesi hangi dala girer?";

export const physicsBranches = [
  { name: "Mekanik", short: ["Mekanik"], object: "Hareket, kuvvet, denge", example: "Köprü üzerindeki yükler nasıl dengelenir?" },
  { name: "Termodinamik", short: ["Termodinamik"], object: "Isı, sıcaklık, enerji aktarımı", example: "Bir buz küpü çevreden enerji alınca ne değişir?" },
  { name: "Elektromanyetizma", short: ["Elektro-", "manyetizma"], object: "Yük, akım, elektrik ve manyetik alan", example: "Akım geçen telin çevresindeki pusula niçin döner?" },
  { name: "Optik", short: ["Optik"], object: "Işığın yayılması, yansıması ve kırılması", example: "Bir mercek uzaktaki cismin görüntüsünü nereye düşürür?" },
  { name: "Nükleer fizik", short: ["Nükleer fizik"], object: "Çekirdeğin yapısı, etkileşimleri ve dönüşümleri", example: "Bir çekirdek dönüşümünde hangi parçacıklar ortaya çıkar?" },
  { name: "Katı hâl fiziği", short: ["Katı hâl fiziği"], object: "Katıların yapısı, elektriksel ve optik özellikleri", example: "Bir yarı iletken ısındığında elektriksel davranışı nasıl değişir?" },
  { name: "Atom fiziği", short: ["Atom fiziği"], object: "Atomların elektron durumları ve enerji düzeyleri", example: "Uyarılan atom hangi frekansta ışık yayar?" },
  { name: "Yüksek enerji ve plazma fiziği", short: ["Yüksek enerji", "ve plazma"], object: "Atom altı parçacıkların etkileşimleri, iyonlaşmış gazlar", example: "İyonlaşmış bir gaz dış elektrik alanda nasıl hareket eder?" },
];

export const physicsBranchesSection: GuideSection = {
  title: physicsBranchesTitle,
  figureTitle: physicsBranchesTitle,
  paragraphs: [
    "Aynı nesne için farklı fizik soruları sorulabilir. Bir cihazdaki bobinin alanı, merceğin kırması ve metalin ısınması ayrı süreçlerdir. Şemada sekiz dalı sırayla aç ve her dalda ölçülebilecek niceliğe bak.",
    "Bir köprüde dengedeki kuvvetleri incelemek statiğin, harekete yol açan kuvveti hesaplamak dinamiğin, yalnız konumun zamanla nasıl değiştiğini tarif etmek kinematiğin işidir. Üçü de mekanik içinde yer alır.",
  ],
  table: {
    layout: "table",
    rowHeaders: true,
    headers: ["Fizik dalı", "İncelediği ilişki", "Örnek araştırma sorusu"],
    rows: physicsBranches.map(({ name, object, example }) => [name, object, example]),
  },
};

export const physicsBranchesExample: WorkedExample = {
  title: "Buzun erimesinde hangi fizik dalı çalışır?",
  prompt: "Bir buz küpünün ortamdan enerji alarak hangi koşullarda tamamen eridiğini araştırıyorsun. Fizikte önce hangi alt alana bakarsın?",
  strategy: "Buzun adından yola çıkma. Soruda hangi niceliğin değiştiğini ve ölçüldüğünü bul.",
  steps: [
    { label: "Soruyu ayır", expression: "Ortam → ısı aktarımı → erime", explanation: "Ölçülen sonuç bir hâl değişimi ve enerji alışverişidir." },
    { label: "İlişkiyi bul", expression: "Isı ve hâl değişimi → termodinamik", explanation: "Bu araştırma sıcaklık, aktarılan enerji ve hâl değişiminin ilişkisine bakar.", figureTitle: physicsBranchesSolutionTitle },
  ],
  answer: "Termodinamik. Buzun hareketi veya gelen ışığın kırılması sorulsaydı farklı bir alt alan devreye girebilirdi.",
  check: "Kütleyi ve sıcaklığı ölçmek erime için gereken enerjiye dair sınanabilir bir soru kurmaya yardım eder.",
  pitfall: "Alt alanı, sorulan mekanizma yerine yalnız nesnenin adına bakarak seçmek.",
};
