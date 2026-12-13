export interface RequiredSourceVisuals {
  stem?: true;
  optionIndexes?: readonly number[];
  hint?: true;
  explanation?: true;
  stepIndexes?: readonly number[];
}

// These are the reviewed roles the current app must display. Keep this list
// independent of the renderer's figure bindings and of frozen question data.
const requirements = new Map<string, RequiredSourceVisuals>([
  ["cell-1", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["cell-2", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["area-1", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["area-2", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["area-3", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["area-4", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["area-5", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["kumeler-014-5", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["kumeler-014-6", { stem: true, hint: true, stepIndexes: [0, 1] }],
  ["kumeler-014-9", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["dgo-venedik-viyana-fotograf-kaniti", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["dgo-deniz-kara-ikmal-kaniti", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["osmanli-kurulus-rumeli-kalicilik-kaniti", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["osmanli-kurulus-uc-aktoru-kanitlari", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["osmanli-kurulus-iskan-yerlesme-kaniti", { stem: true, hint: true, stepIndexes: [0, 1] }],
  ["osmanli-kurulus-harita-sehirden-use", { stem: true, hint: true, stepIndexes: [0, 1] }],
  ["miknatislar-ve-manyetik-alan-q1", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["miknatislar-ve-manyetik-alan-q3", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["miknatislar-ve-manyetik-alan-q4", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["miknatislar-ve-manyetik-alan-q5", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["miknatislar-ve-manyetik-alan-q6", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["miknatislar-ve-manyetik-alan-q7", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["miknatislar-ve-manyetik-alan-q8", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["miknatislar-ve-manyetik-alan-q9", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["f020-geo-dunya-sekli-hareket-1", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["f020-geo-dunya-sekli-hareket-2", { stem: true, hint: true, stepIndexes: [0, 1, 2, 3] }],
  ["f020-geo-dunya-sekli-hareket-3", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["f031-tyt-geo-dik-ucgen-031-1", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ...Array.from({ length: 9 }, (_, index): [string, RequiredSourceVisuals] => [
    `f031-tyt-geo-dik-ucgen-031-${index + 2}`,
    { stem: true, hint: true, stepIndexes: [0, 1, 2], optionIndexes: index === 1 ? [0, 1, 2, 3, 4] : undefined },
  ]),
  ["m1", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["dt-4", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["yay-dalgalari-atma-uretme-suresi", { stem: true, hint: true, stepIndexes: [0, 1] }],
  ["dalgalara-giris-titresim-yonu-cizimleri", { stem: true, hint: true, stepIndexes: [0, 1] }],
  ["yay-dalgalari-tepe-cukur-karsilasma-sekli", { stem: true, hint: true, stepIndexes: [0, 1] }],
  ["f093-membrane-8", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["metin-tablo-gorsel-yorumlama-024-2", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["metin-tablo-gorsel-yorumlama-024-3", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["f093-membrane-1", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["f093-membrane-2", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["f093-membrane-3", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["f093-membrane-6", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["f021-bioa-ayt-protein-sentezi-7", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["f023-bio-bitki-kok-anatomisi-2", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["f018-tork-denge-6", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["f017-bio-kas-doku-5", { stem: true, hint: true, stepIndexes: [0, 1, 2, 3] }],
  ["su-dalgalari-q2", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["su-dalgalari-duz-engel-cephe-acisi", { stem: true, hint: true, stepIndexes: [0, 1] }],
  ["duzlem-ayna-iki-yansima-geri-donus", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["yay-dalgalari-esit-kutle-yogunluk-cizimi", { stem: true, hint: true, stepIndexes: [0, 1] }],
  ["sivilarin-kaldirma-kuvveti-havada-balon", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["newton-iki-grafikte-denge-968", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["dogrusal-hareket-yesil-dalga-varis-960", { stem: true, hint: true, stepIndexes: [0, 1, 2] }],
  ["newton-kuvvet-ivme-grafik", { stem: true, hint: true, stepIndexes: [0, 1] }],
  ["newton-sabit-kuvvet-hiz-zaman-gorselli", { optionIndexes: [0, 1, 2, 3], hint: true, stepIndexes: [0, 1] }],
  ["source-ogm-uslu-ifadeler-p01-q01", { stem: true, hint: true, explanation: true }],
  ["source-ogm-uslu-ifadeler-p01-q02", { stem: true, hint: true, explanation: true }],
  ["source-ogm-uslu-ifadeler-p01-q03", { stem: true, hint: true, explanation: true }],
  ["source-ogm-uslu-ifadeler-p01-q04", { stem: true, hint: true, explanation: true }],
  ["source-ogm-uslu-ifadeler-p01-q05", { stem: true, hint: true, explanation: true }],
  ["source-ogm-uslu-ifadeler-p01-q06", { stem: true, hint: true, explanation: true }],
]);

export const requiredSourceVisuals: ReadonlyMap<string, RequiredSourceVisuals> = requirements;
