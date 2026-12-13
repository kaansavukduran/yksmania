import { secretionTitle } from "../secretion";
import { cellSectionTitle } from "../cellSection";
import { adenineLensTitle } from "../adenineLens";
import { bondWindowTitle } from "../bondWindow";
import { lightPairsTitle } from "../lightPairs";
import { livingPairsTitle } from "../livingPairs";
import { cellWaterTitle, cellMineralTitle } from "../leafCellRoles";
import { activityCluesTitle, vitaminCluesTitle } from "../activityClues";
import { dailyPhTitle } from "../mebiIndicatorReadings";
import { appleLabelTitle } from "../appleLabel";
import { grainSortTitle } from "../grainSort";
import { dilutionCylinderTitle } from "../dilutionCylinder";
import { sampleWindowTitle } from "../sampleWindow";
import { carbonatePairsTitle } from "../carbonatePairs";
import { atomRowsTitle } from "../atomRows";
import { moleTrayTitle } from "../moleTray";
import { sealedVialTitle } from "../sealedVial";
import { waterReportTitle } from "../waterReport";
import { phaseTraceTitle } from "../phaseTrace";
import { atomTrailTitle } from "../atomTrail";
import { pairLoupeTitle } from "../pairLoupe";
import { ionizationGateTitle } from "../ionizationGate";
import { hydrogenRulerTitle } from "../hydrogenRuler";
import { labelMatchTitle } from "../labelMatch";
import { gasRecordsTitle } from "../gasRecords";
import { mirrorSeatTitle } from "../mirrorSeat";
import { prismDialTitle } from "../prismDial";
import { screenProbeTitle } from "../screenProbe";
import { waterGatesTitle, signalGatesTitle } from "../waveGates";
import { crestTrackerTitle } from "../crestTracker";
import { overflowCatchTitle } from "../overflowCatch";
import { pressureMatchTitle } from "../pressureMatch";
import { heatBridgeTitle } from "../heatBridge";
import { crateHoistTitle } from "../crateHoist";
import {twinIceTitle,thermalSwitchTitle} from "../heatBench";
import { needleWalkTitle } from "../needleWalk";
import { meterBoardTitle } from "../meterBoard";
import { chargePatchTitle } from "../chargePatch";
import { chalkRulerTitle } from "../chalkRuler";
import { cargoSlideTitle } from "../cargoSlide";
import { inspectionCartTitle } from "../inspectionCart";
import { wickPairTitle } from "../wickPair";
import { sampleCylinderTitle } from "../sampleCylinder";
import { forceDialTitle } from "../forceDial";
import { equalSlicesTitle } from "../equalSlices";
import { slopeRulerTitle } from "../slopeRuler";
import { pyramidFoldTitle } from "../pyramidFold";
import { sectorStripTitle } from "../sectorStrip";
import { arcWindowTitle } from "../arcWindow";
import { frameFamilyTitle, frameKiteTitle, frameSquareTitle } from "../jointedFrame";
import { cornerFanTitle } from "../cornerFan";
import { apexRailTitle } from "../apexRail";
import { guyWireTitle } from "../guyWire";
import { centerPanelTitle } from "../centerPanels";
import { tracingTriangleTitle } from "../tracingTriangle";
import { specialRatioTitle } from "../specialRatio";
import { altitudeFootTitle } from "../altitudeFoot";
import { rodCompassTitle } from "../rodCompass";
import { angleFitTitle } from "../angleFit";
import { railCutterTitle } from "../railCutter";
import { beaconRayTitle } from "../beaconRay";
import { rootLiftTitle, shiftLiftTitle } from "../rootLift";
import { polynomialPressTitle } from "../polynomialPress";
import { medianTrackTitle } from "../medianTrack";
import { windowLotteryTitle } from "../windowLottery";
import { printSelectionTitle, printBinomialTitle } from "../printBlocks";
import { firstRowTitle, guestRowTitle, pairRowTitle, twinRowTitle } from "../puppetRow";
import { stickerOrderTitle } from "../stickerOrder";
import { inputRuleTitle } from "../inputRule";
import { pairBoardTitle } from "../pairBoard";
import { rehearsalSetsTitle } from "../rehearsalSets";
import { cardRulesTitle } from "../cardRules";
import { rainChartTitle } from "../rainChart";
import { wallRatesTitle, tankRatesTitle } from "../valveBench";
import { coastalChaseTitle } from "../coastalChase";
import { syrupTitle } from "../syrupMixer";
import { rollbackTitle, saleFloorTitle, yieldBaseTitle } from "../priceRibbon";
import { birthdayTimelineTitle } from "../birthdayTimeline";
import { shareTrayTitle, wholeTrayTitle } from "../seedTrays";
import { recipeMeasuresTitle } from "../recipeMeasures";
import { algebraTilesTitle } from "../algebraTiles";
import { caliperTitle } from "../rootCaliper";
import { exponentRailTitle } from "../exponentRail";
import { beadExchangeTitle } from "../beadExchange";
import { buretWorkshopTitle } from "../buretWorkshop";
import { commaRailTitle } from "../commaRail";
import { contourProfileTitle } from "../contourProfile";
import { curtainCopulaTitle, curtainVerbalTitle } from "../curtainGrammar";
import { fableTitle } from "../fableLinks";
import { factorTilesTitle } from "../factorTiles";
import { ferrySentenceTitle } from "../ferrySentence";
import { foldedStripTitle } from "../foldedStrip";
import { gardenTitle } from "../gardenScope";
import { headlineTitle } from "../headlineFrame";
import { idiomComparisonTitle } from "../idiomComparison";
import { inferenceScopeTitle } from "../inferenceScope";
import { kiteTitle } from "../kiteVoice";
import { ledgerLessonId, ledgerTitle } from "../ledgerEvidence";
import { lensRailTitle } from "../lensRail";
import { morphemeTitle } from "../morphemeStrip";
import { passageLayersTitle } from "../passageLayers";
import { nounPhraseTitle, adjectivePhraseTitle } from "../phraseWorkshop";
import { questionRoleTitle } from "../questionRole";
import { gateTitle } from "../intervalGates";
import { movingZeroTitle } from "../movingZero";
import { panBalanceTitle } from "../panBalance";
import { paragraphLinkTitle } from "../paragraphLinks";
import { poetryFigureTitle, poetryLessonId } from "../poetryRhythm";
import { sensePairsTitle } from "../sensePairs";
import { sentenceGroupsTitle } from "../sentenceGroups";
import { setCompassTitle } from "../setCompass";
import { runTitle, signedTitle } from "../signedBlocks";
import { spellingPaletteTitle } from "../spellingPalette";
import { stripPulseTitle } from "../stripPulse";
import { suffixPressTitle } from "../suffixPress";
import { supportTitle } from "../supportClips";
import { nephronMassTitle } from "../urinaryEvidence";
import { verbDialTitle } from "../verbDial";
import { wordContextTitle } from "../wordContext";
import type { LessonGuide } from "../guides/types";

// Resolve actual section positions, never persist another page index. Import
// only the titles so the reader does not eagerly load the drawing registry.
export const workshopTitles: Readonly<Record<string, readonly string[]>> = {
  "sozcukte-anlam": [wordContextTitle, sensePairsTitle],
  "deyimler-ve-atasozleri": [idiomComparisonTitle],
  "cumlede-anlam": [inferenceScopeTitle],
  "paragrafta-konu": [headlineTitle],
  "yardimci-dusunce": [supportTitle],
  "paragrafta-siralama": [paragraphLinkTitle],
  "paragrafta-anlatim-bicimleri": [passageLayersTitle],
  "ses-bilgisi": [suffixPressTitle],
  "sozcukte-yapi": [morphemeTitle],
  "isimler-isim-tamlamasi": [nounPhraseTitle],
  "sifatlar": [adjectivePhraseTitle],
  "zamirler": [questionRoleTitle],
  "zarflar": [questionRoleTitle],
  "edat-baglac-unlem": [fableTitle],
  "fiiller": [verbDialTitle],
  "ek-fiil": [curtainCopulaTitle],
  "fiilimsiler": [curtainVerbalTitle],
  "fiilde-cati": [kiteTitle],
  "cumlenin-ogeleri": [sentenceGroupsTitle],
  "cumle-turleri": [ferrySentenceTitle],
  "anlatim-bozukluklari": [gardenTitle],
  "yazim-kurallari": [spellingPaletteTitle],
  "noktalama-isaretleri": [commaRailTitle],
  [ledgerLessonId]: [ledgerTitle],
  "temel-kavramlar": [setCompassTitle],
  "tek-cift-isaret": [signedTitle],
  "ardisik-sayilar": [runTitle],
  "sayi-basamaklari": [beadExchangeTitle],
  "asal-sayilar": [factorTilesTitle],
  "bolme-bolunebilme": [factorTilesTitle],
  "ebob-ekok": [stripPulseTitle],
  "rasyonel-sayilar": [foldedStripTitle],
  "birinci-dereceden-denklemler": [panBalanceTitle],
  "basit-esitsizlikler": [gateTitle],
  "mutlak-deger": [movingZeroTitle],
  "uslu-sayilar": [exponentRailTitle],
  "bilimsel-gosterim-katsayi": [exponentRailTitle],
  "koklu-sayilar": [caliperTitle],
  "carpanlara-ayirma": [algebraTilesTitle, inputRuleTitle],
  "oran-oranti": [recipeMeasuresTitle],
  "sayi-problemleri": [wholeTrayTitle],
  "kesir-problemleri": [shareTrayTitle],
  "yas-problemleri": [birthdayTimelineTitle],
  "yuzde-problemleri": [rollbackTitle],
  "kar-zarar-problemleri": [saleFloorTitle],
  "faiz-problemleri": [yieldBaseTitle],
  "karisim-problemleri": [syrupTitle],
  "hiz-problemleri": [coastalChaseTitle],
  "isci-problemleri": [wallRatesTitle],
  "havuz-problemleri": [tankRatesTitle],
  "grafik-problemleri": [rainChartTitle, inputRuleTitle],
  "mantik-onerme": [cardRulesTitle],
  "kumeler": [rehearsalSetsTitle],
  "kartezyen-carpim": [pairBoardTitle],
  "ayt-fonksiyonlar": [inputRuleTitle, stickerOrderTitle],
  "faktoriyel": [firstRowTitle],
  "tyt-mat-faktoriyel-kaynak-033": [guestRowTitle],
  "tyt-mat-permutasyon-kaynak-032": [pairRowTitle],
  "tyt-mat-tekrarli-permutasyon-kaynak-033": [twinRowTitle],
  "tyt-mat-kombinasyon-kaynak-034": [printSelectionTitle],
  "tyt-mat-binom-kaynak-035": [printBinomialTitle],
  "tyt-mat-olasilik-kaynak-036": [windowLotteryTitle],
  "veri-analizi": [medianTrackTitle],
  "ayt-polinomlar": [polynomialPressTitle],
  "ayt-ikinci-dereceden-denklemler": [rootLiftTitle],
  "ayt-parabol": [shiftLiftTitle],
  "tyt-geo-acilar-kaynak-pekitirme-032": [beaconRayTitle],
  "tyt-geo-temel-acilar-031": [railCutterTitle],
  "tyt-geo-ucgende-acilar-031": [angleFitTitle],
  "tyt-geo-ucgen-esitsizligi-031": [rodCompassTitle],
  "tyt-geo-dik-ucgen-031": [specialRatioTitle, altitudeFootTitle],
  "tyt-geo-eslik-benzerlik-031": [tracingTriangleTitle],
  "tyt-geo-ucgen-merkezleri-031": [centerPanelTitle],
  "tyt-geo-trigonometrik-oranlar-040": [guyWireTitle],
  "alan-donusumleri": [apexRailTitle],
  "tyt-geo-cokgenler-032": [cornerFanTitle],
  "tyt-geo-dortgen-hiyerarsi-032": [frameFamilyTitle],
  "tyt-geo-yamuk-deltoid-032": [frameKiteTitle],
  "tyt-geo-paralelkenar-ozel-dortgenler-032": [frameSquareTitle],
  "tyt-geo-cember-aci-040": [arcWindowTitle],
  "tyt-geo-daire-040": [sectorStripTitle],
  "tyt-geo-piramitler-032": [pyramidFoldTitle],
  "noktanin-analitigi": [slopeRulerTitle],
  "tyt-geo-silindir-koni-kure-040": [equalSlicesTitle],
  "fizik-bilimine-giris": [chalkRulerTitle, forceDialTitle],
  "madde-ozkutle": [sampleCylinderTitle, wickPairTitle],
  "dogrusal-hareket": [inspectionCartTitle],
  "newton": [cargoSlideTitle],
  "durgun-elektrik": [chargePatchTitle],
  "elektrik-akimi": [meterBoardTitle],
  "miknatislar-ve-manyetik-alan": [needleWalkTitle],
  "hal-degisimi": [twinIceTitle],
  "genlesme": [thermalSwitchTitle],
  "enerji-ve-hareket": [crateHoistTitle],
  "isi-ve-sicaklik": [heatBridgeTitle],
  "basinc": [pressureMatchTitle],
  "sivilarin-kaldirma-kuvveti": [overflowCatchTitle],
  "yay-dalgalari": [crestTrackerTitle],
  "su-dalgalari": [waterGatesTitle],
  "ses-deprem-dalgalari": [signalGatesTitle],
  "golge-yari-golge": [screenProbeTitle],
  "prizmalar-renkler": [prismDialTitle],
  "duzlem-ayna": [mirrorSeatTitle],
  "simyadan-kimyaya": [gasRecordsTitle],
  "kimya-guvenlik": [labelMatchTitle],
  "atom-modelleri": [hydrogenRulerTitle],
  "iyonlasma-enerjisi": [ionizationGateTitle],
  "zayif-etkilesimler": [pairLoupeTitle],
  "fiziksel-kimyasal-degisimler": [atomTrailTitle],
  "maddenin-halleri": [phaseTraceTitle],
  "su-hayat-cevre": [waterReportTitle],
  "kutle-korunumu-sabit-oran": [sealedVialTitle],
  "mol-tanecik-iliskisi": [moleTrayTitle],
  "tepkimeler-denklemler": [atomRowsTitle],
  "sinirlayici-bilesen": [carbonatePairsTitle],
  "karisim-sinif-cozunme": [sampleWindowTitle],
  "cozelti-derisimi": [dilutionCylinderTitle],
  "koligatif-ayirma": [grainSortTitle],
  "polimer-gida-ilac-yag": [appleLabelTitle],
  "asit-baz-tuz-ozellikleri": [dailyPhTitle],
  "enzimler": [activityCluesTitle],
  "vitaminler": [vitaminCluesTitle],
  "su-asit-baz-tuz": [cellWaterTitle],
  "mineraller": [cellMineralTitle],
  "canli-ozellikleri": [livingPairsTitle],
  "bilimsel-yontem": [lightPairsTitle],
  "karbohidratlar": [bondWindowTitle],
  "hucre-organelleri": [cellSectionTitle, secretionTitle],
  "nukleik-asitler": [adenineLensTitle],
  [poetryLessonId]: [poetryFigureTitle],
  "nefron-isleyisi": [nephronMassTitle],
  "ayt-titrasyon": [buretWorkshopTitle],
  "mercekler": [lensRailTitle],
  "harita-bilgisi": [contourProfileTitle],
};

export function workshopLink(lessonId: string, title: string) {
  return `#/lesson?id=${encodeURIComponent(lessonId)}&workshop=${encodeURIComponent(title)}`;
}

export function workshopPages(guide: LessonGuide) {
  const titles = workshopTitles[guide.id];
  if (!titles) return [];
  return guide.sections.flatMap((section, index) => {
    const title = section.figureTitle ?? section.title;
    return titles.includes(title) ? [{ index, title }] : [];
  });
}
