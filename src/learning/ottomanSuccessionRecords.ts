import type { GuideSection, WorkedExample } from "./guides/types";

export const ottomanSuccessionTimelineTitle = "Veraset: aynı hanedan, değişen uygulamalar";
export const ottomanSuccessionTimelineSource = "https://islamansiklopedisi.org.tr/veliaht";

export const successionPeriods = [
  { s: "Erken dönem", what: "Birden çok hanedan üyesi tahtta hak iddia etti. Her geçiş aynı yolu izlemedi." },
  { s: "I. Murat", what: "Taht için padişah ve oğulları öne çıktı. Amaç merkezî iktidarı korumaktı." },
  { s: "Fatih dönemi", what: "Taht kavgasını azaltmak için kardeş katline dair hüküm vardı." },
  { s: "1617", what: "I. Ahmed ölünce yerine kardeşi I. Mustafa geçti. Hanedanın yaşça büyük ve uygun üyesini öne çıkaran anlayış zamanla gelişti." },
  { s: "1618", what: "I. Mustafa tahttan indirildi. Yerine yeğeni, I. Ahmed’in oğlu II. Osman geçti. İki kayıt farklı bir akraba sırası gösterir." },
] as const;

const successionTransitionExample: WorkedExample = {
  title: "1617 ve 1618’de kim tahta geçti?",
  scopeNote: "Kaynakta verilen veraset çizelgesiyle ilişkili özgün örnek",
  prompt: "Bir arşivde iki kayıt var. 1617’de I. Ahmed’in ardından kardeşi I. Mustafa, 1618’de I. Mustafa’nın ardından I. Ahmed’in oğlu II. Osman tahta geçti. Bu sıra, hanedan içindeki önceliğin nasıl değiştiğini gösterir?",
  strategy: "İki yılda tahta çıkan kişinin önceki hükümdarla akrabalığını yaz. Ardından kaydın ne kadar genel bir sonuca izin verdiğini kontrol et.",
  steps: [
    { label: "İlk geçişin akrabalığını bul", explanation: "1617’de taht önce ölen hükümdarın kardeşine geçti. Babadan oğula geçişten farklı bir uygulama görüldü.", figureTitle: ottomanSuccessionTimelineTitle },
    { label: "İkinci geçişi ayrı oku", explanation: "1618’de II. Osman, I. Mustafa’nın yeğeni ve I. Ahmed’in oğluydu. İki kaydın akrabalık düzeni farklıdır." },
    { label: "Dönem kuralını yorumla", explanation: "Yaş önceliği zamanla güçlendi. Tek olay, sonraki tüm geçişlerin aynı kuralla yapıldığını göstermeye yetmez." },
  ],
  answer: "1617’de kardeş, 1618’de yeğen tahta çıktı. Hanedan içinde öncelik uygulaması değişiyordu.",
  check: "Bir başka tahta çıkış (cülûs) kaydında yılı ve önceki hükümdarla akrabalığı yaz. Tek bir kayıttan bütün dönem için kesin sıra çıkarmadan önce ikinci örneği ara.",
  pitfall: "Bir yılın sonucunu bütün Osmanlı tarihine taşımak veya yaş önceliğini yetenek ölçümü saymak.",
};

export const successionTimelineSupplement = {
  title: ottomanSuccessionTimelineTitle,
  figureTitle: ottomanSuccessionTimelineTitle,
  paragraphs: [
    "Veraset, tahtın hanedan içinde kimlere ve hangi koşullarda geçtiğiyle ilgilidir. Dönemler arasında değişen uygulamalar merkezî otoriteyi koruma arayışıyla ilişkilendirilir.",
    "Kaydı tarihle oku. 1617’de I. Mustafa’nın tahta çıkışı yaşça büyük hanedan üyesinin öne geçmesine örnek oldu. 1618’de II. Osman’ın tahta çıkışı, sonraki uygulamaları kayıtlardan ayrı incelemeyi gerektirir.",
  ],
  summary: "1617’de I. Mustafa, 1618’de II. Osman tahta çıktı. Dönemi, akrabalığı ve geçiş koşulunu birlikte oku.",
  table: {
    headers: ["Dönem", "Ne değişti?"],
    rows: successionPeriods.map(({ s, what }) => [s, what]),
    rowHeaders: true,
    layout: "table",
  } satisfies NonNullable<GuideSection["table"]>,
  examples: [successionTransitionExample],
};
