import { acidDepositionExample, acidDepositionTable, acidDepositionTitle } from "../mebiAcidDeposition";
import { landWaterPollutionExample, landWaterPollutionTable, landWaterPollutionTitle } from "../mebiLandWaterPollution";
import { atmosphereTitle, pollutionPreventionExample, pollutionPreventionTable, pollutionPreventionTitle } from "../mebiPollutionPrevention";
import { waterHardnessExample, waterHardnessTable, waterHardnessTitle } from "../mebiWaterHardness";
import { conservationExample, conservationTable, waterConservationTitle } from "../mebiWaterConservation";
import { waterStockExample, waterStockTable, waterStockTitle } from "../mebiWaterStock";
import { brownMotionTitle, motionTable } from "../mebiBrownMotion";
import { phaseTimeExample, phaseTimeTable, phaseTimeTitle } from "../mebiPhaseTime";
import { gasMeasurementTable, pairedThermometerTitle, pistonCompressionExample, pistonCompressionTitle } from "../mebiGasMeasurements";
import { feltTemperatureExample, feltTemperatureTable, feltTemperatureTitle } from "../mebiFeltTemperature";
import { closedVaporExample, closedVaporSection } from "../mebiClosedVapor";
import { boilingExternalPressureExample, boilingExternalPressureTable, boilingExternalPressureTitle, boilingKettleTitle } from "../mebiBoilingPressure";
import { waterVaporPressureExample, waterVaporPressureTable, waterVaporPressureTitle } from "../mebiWaterVaporPressure";
import { bondEnergySupplement } from "../mebiBondEnergy";
import { theorySupplements } from "../theorySupplements";
import { reverseTransformationExample, reverseTransformationSection, rotationFromCenterExample, rotationFromCenterSection, transformationMethods } from "../translationMethods072";
import { electroscopeExample, electroscopeSection } from "../electroscopeInduction070";
import { groundingTransferExample, groundingTransferSection } from "../groundingTransfer074";
import { parabolaTranslationExample, parabolaTranslationSection } from "../parabolaTranslation075";
import { wireMaterialSection, wireResistanceExample, wireResistanceTitle } from "../wireResistance076";
import { meterConnectionsTitle, ohmMeasurementSection, ohmSlopeExample } from "../mebiOhmReadings";
import { brickPressureExample, brickPressureSection, uprightPrismSection } from "../mebiSolidPressure";
import { pressureQuickMethods, pressureRatioExample } from "../sourcePressureMethods";
import { ammoniumLewisStep, carbonDioxideLewisStep, lewisIonCounts, lewisQuickMethod, lewisStructureComparison, waterLewisStep } from "../lewisBudgetMethods";
import { equalDepthSection, fillingGraphExample, fillingGraphSection } from "../mebiHydrostaticFilling";
import { pascalAddedPressureSection, sharedLevelExample, sharedLevelSection } from "../mebiPascalLayers";
import { baseForceSection, surfaceForceExample, surfaceForceSection } from "../mebiHydrostaticForces";
import { manometerReferenceExample, manometerReferenceSection } from "../mebiManometerReadings";
import { atmosphereBalloonExample, atmosphereBalloonSection, atmosphereSection, barometerExample, barometerHeightTitle } from "../mebiBarometerReadings";
import { vaporHeadspaceExample, vaporHeadspaceSection } from "../mebiVaporHeadspace";
import { rigidGasExample, rigidGasSection } from "../mebiRigidGasReadings";
import { specialMirrorSection, specialMirrorTitle } from "../mebiSpecialMirrorPaths";
import { heatedPistonExample, movingPistonSection } from "../mebiMovingPiston";
import { compressedBalloonExample, elasticBalloonSection, gasMembraneSection, heatedMembraneExample } from "../mebiElasticGas";
import { lowPressureBoilingExample, pressureMeltingSection, waterBoilingSection } from "../mebiPhasePressure";
import { idealChannelExample, idealChannelSection, measuredChannelSection } from "../mebiBernoulliChannel";
import { flowSurfaceSection, umbrellaPressureExample } from "../mebiFlowSurfaces";
import { airFlowManometerExample, airFlowManometerSection } from "../mebiAirFlowManometer";
import { doorPressureSection, liquidSuctionExample, liquidSuctionSection } from "../mebiDoorSuction";
import { submergedBlockExample, submergedBlockSection, submergedBlockTitle } from "../mebiArchimedesPressure";
import { overflowExample, overflowSection, overflowTitle } from "../mebiArchimedesOverflow";
import { buoyancyEquilibriumExample, buoyancyEquilibriumSection } from "../mebiBuoyancyEquilibrium";
import { airBuoyancyExample, airBuoyancySection } from "../mebiAirBuoyancy";
import { atomizerExample, atomizerSection } from "../mebiAtomizer";
import { wavelengthTitle, wavePeriodExample, waveRopeSection } from "../mebiWaveBasics";
import { waveTravelExample, waveTravelSection } from "../mebiWaveTravel";
import { vibrationSourceExample, vibrationSourceSection } from "../mebiVibrationSources";
import { waterAmplitudeSection, waveAmplitudeExample, waveAmplitudeSection } from "../mebiWaveAmplitude";
import { waveClassificationExample, waveClassificationSection } from "../mebiWaveClassification";
import { tuningForkExample, tuningForkSection } from "../mebiTuningFork";
import { springPulseExample, springPulseSection } from "../mebiSpringPulse";
import { pulseDirectionExample, pulseDirectionSection } from "../mebiPulseDirection";
import { pulseGenerationExample, pulseGenerationSection } from "../mebiPulseGeneration";
import { pulseDampingExample, pulseDampingSection } from "../mebiPulseDamping";
import { periodicSpringExample, periodicSpringSection } from "../mebiPeriodicSpring";
import { springDensityExample, springDensitySection } from "../mebiSpringDensity";
import { stroboscopeExample, stroboscopeSection, stroboscopeTitle } from "../mebiStroboscope";
import { bellJarSection, soundBellExample, soundMediumTable, soundSpeedExample } from "../mebiSoundMedium";
import { waterRefractionExample, waterRefractionSection, waterRefractionTitle } from "../mebiWaterRefraction";
import { waterSlopeExample, waterSlopeSection } from "../mebiWaterSlope";
import { twoTankDepthSection, waterDepthExample } from "../mebiWaterDepth";
import { coastalWaterExample, coastalWaterSection } from "../mebiCoastalWater";
import { convexExample, convexSection, surfaceNormalSection } from "../mebiConvexWater";
import { virtualWaterExample, virtualWaterSection } from "../mebiVirtualWater";
import { concaveExample, concaveSection } from "../mebiConcaveWater";
import { waterReflectionExample, waterReflectionTable, waterReflectionTitle } from "../mebiWaterReflection";
import { circularWaveExample, circularWaveSection } from "../mebiCircularWave";
import { waveTankExample, waveTankSection, waveTankSetupSection } from "../mebiWaveTank";
import { pulseOverlapExample, pulseOverlapTable, pulseOverlapTitle } from "../mebiPulseOverlap";
import { heavyLightTitle, lightHeavyTitle, pulseInterfaceExample, pulseInterfaceTable } from "../mebiPulseInterface";
import { pulseReflectionExample } from "../mebiPulseReflection";
import { pulleyTensionExample, pulleyTensionSection } from "../mebiPulleyTension";
import { surfaceWaveExample, surfaceWaveSection, surfaceWaveTitle } from "../mebiSurfaceWave";
import { seismicFocusExample, seismicFocusSection, seismicFocusTitle } from "../mebiSeismicFocus";
import { radioWaveExample, radioWaveSection } from "../mebiRadioWaves";
import { thermographyExample, thermographySection } from "../mebiThermography";
import { microwaveOvenExample, microwaveOvenSection } from "../mebiMicrowaveOven";
import { visibleMirrorExample, visibleMirrorSection } from "../mebiVisibleMirror";
import { ultravioletBoundaryExample, ultravioletBoundarySection } from "../mebiUltravioletBoundary";
import { gammaPhotonExample, gammaPhotonSection, handRadiographExample, handRadiographSection, xRayDetectorExample, xRayDetectorSection } from "../mebiXAndGamma";
import { phasePlasmaExample, phasePlasmaSection } from "../phasePlasma068";
import { balanceTheoryTitle, weightedBalanceExample, weightedBalanceTable } from "../weightedThermalBalance067";
import { heatingCurveExample, heatingCurveTable, heatingCurveTitle } from "../heatingCurve066";
import { equalHeatExample, equalHeatSection, specificHeatSection } from "../specificHeat065";
import { exactTemperatureExample, exactTemperatureSection } from "../exactTemperature064";
import { thermalTransferExample, thermalTransferSection } from "../thermalTransfer063";
import { hydropowerExample, hydropowerSection } from "../hydropower062";
import { lampEfficiencyExample, lampEfficiencySection } from "../lampEfficiency061";
import { railEnergyExample, railEnergySection } from "../railEnergy060";
import { bounceEnergyExample, bounceEnergySection } from "../bounceEnergy059";
import { bicycleEnergyExample, bicycleEnergySection } from "../bicycleEnergy058";
import { cylinderPotentialExample, cylinderPotentialSection } from "../cylinderPotentialEnergy";
import { averageWorkPowerExample, averageWorkPowerSection } from "../averageWorkPower";
import { clarifiedGuideView } from "../guidePresentation028";
import { curriculumGuideView } from "../curriculumGuideView";
import { probabilityGuide036 } from "../probabilitySource036";
import { countingGuides034035 } from "../countingSources034035";
import { permutationGuides032033 } from "../permutationSources032033";
import { linearEquationsSource036Guides } from "../linearEquationsSource036";
import { basicInequalitiesSource037Guides } from "../basicInequalitiesSource037";
import { absoluteValueSource012Guides } from "../absoluteValueSource012Revision";
import { powersSource039Guides } from "../powersSource039";
import { legacy026Guides } from "../legacy026";
import { primeSource032Guides } from "../primeSource032";
import { factorialSource033Guides } from "../factorialSource033";
import { ebobEkokSource034Guides } from "../ebobEkokSource034";
import { rationalSource035Guides } from "../rationalSource035";
import { geometryExpansion032Guides } from "../geometryExpansion032";
import { geometryCircle040Guides } from "../geometryCircle040";
import { geometryFoundation031Guides } from "../geometryFoundation031";
import { forge025MathGuides } from "../forge025Math";
import { forge025ChemistryGuides } from "../forge025Chemistry";
import { forge025HumanitiesGuides } from "../forge025Humanities";
import { forge025BiologyGuides } from "../forge025Biology";
import { forge024MathGuideExtensions } from "../forge024Math";
import { forge024MathGuides } from "../forge024Math";
import { forge024PhysicsGuides } from "../forge024Physics";
import { forge024BiologyAGuides } from "../forge024BiologyA";
import { forge024BiologyBGuides } from "../forge024BiologyB";
import { forge024ChemistryGuides } from "../forge024Chemistry";
import { forge024HumanitiesGuides } from "../forge024Humanities";
import { forge024TurkishGuides } from "../forge024Turkish";
import { forge023MathGuides } from "../forge023Math";
import { forge023PhysicsGuides } from "../forge023Physics";
import { forge023BiologyGuides } from "../forge023Biology";
import { forge023ChemistryGuides } from "../forge023Chemistry";
import { forge023HumanitiesAGuides } from "../forge023HumanitiesA";
import { forge023HumanitiesBGuides } from "../forge023HumanitiesB";
import { forge023TurkishGuides } from "../forge023Turkish";
import { forge022MathGuides } from "../forge022Math";
import { forge022PhysicsGuides } from "../forge022Physics";
import { forge022BiologyGuides } from "../forge022Biology";
import { forge022ChemistryAGuides } from "../forge022ChemistryA";
import { forge022ChemistryBGuides } from "../forge022ChemistryB";
import { forge022HumanitiesGuides } from "../forge022Humanities";
import { forge021GeometryGuides } from "../forge021Geometry";
import { forge021PhysicsGuides } from "../forge021Physics";
import { forge021BiologyAGuides } from "../forge021BiologyA";
import { forge021BiologyBGuides } from "../forge021BiologyB";
import { forge021ChemistryGuides } from "../forge021Chemistry";
import { forge021HumanitiesGuides } from "../forge021Humanities";
import { forge021TurkishGuides } from "../forge021Turkish";
import { forge020BiologyGuideExtensions } from "../forge020Biology";
import { forge020BiologyGuides } from "../forge020Biology";
import { forge020ChemistryGuides } from "../forge020Chemistry";
import { forge020PhysicsGuides } from "../forge020Physics";
import { forge020GeographyGuides } from "../forge020Geography";
import { forge020HumanitiesGuides } from "../forge020Humanities";
import { forge019ChemistryGuideExtensions } from "../forge019Chemistry";
import { forge019PhysicsGuideExtensions } from "../forge019Physics";
import { forge019TurkishGuideExtensions } from "../forge019Turkish";
import { forge019BiologyGuides } from "../forge019Biology";
import { forge019ChemistryGuides } from "../forge019Chemistry";
import { forge019PhysicsGuides } from "../forge019Physics";
import { forge019GeographyGuides } from "../forge019Geography";
import { forge019TurkishGuides } from "../forge019Turkish";
import { forge019MathGuides } from "../forge019Math";
import { forge018BiologyGuides } from "../forge018Biology";
import { forge018ChemistryGuides } from "../forge018Chemistry";
import { forge018PhysicsGuides } from "../forge018Physics";
import { forge018GeographyGuides } from "../forge018Geography";
import { forge018TurkishGuides } from "../forge018Turkish";
import { forge018MathGuides } from "../forge018Math";
import { forge017BiologyGuides } from "../forge017Biology";
import { forge017ChemistryAGuides } from "../forge017ChemistryA";
import { forge017ChemistryBGuides } from "../forge017ChemistryB";
import { forge017GeographyGuides } from "../forge017Geography";
import { forge017PhysicsGuides } from "../forge017Physics";
import { forge017TurkishGuides } from "../forge017Turkish";
import { forge016BiologyAGuides } from "../forge016BiologyA";
import { forge016BiologyBGuides } from "../forge016BiologyB";
import { forge016ChemistryGuides } from "../forge016Chemistry";
import { forge016GeographyGuides } from "../forge016Geography";
import { forge016PhysicsGuides } from "../forge016Physics";
import { forge016TurkishGuides } from "../forge016Turkish";
import { forge015MathGuides } from "../forge015Math";
import { forge015PhysicsGuides } from "../forge015Physics";
import { forge015ChemistryGuides } from "../forge015Chemistry";
import { forge015BiologyGuides } from "../forge015Biology";
import { forge015GeographyGuides } from "../forge015Geography";
import { forge015TurkishGuides } from "../forge015Turkish";
import { forge014MathGuides } from "../forge014Math";
import { forge014PhysicsGuides } from "../forge014Physics";
import { forge014ChemistryGuides } from "../forge014Chemistry";
import { forge014BiologyGuides } from "../forge014Biology";
import { forge014GeographyGuides } from "../forge014Geography";
import { forge014TurkishGuides } from "../forge014Turkish";
import { forge012MathGuides } from "../forge012Math";
import { forge012PhysicsGuides } from "../forge012Physics";
import { forge012ChemistryGuides } from "../forge012Chemistry";
import { forge012BiologyGuides } from "../forge012Biology";
import { forge012TurkishGuides } from "../forge012Turkish";
import { forge012HistoryGuides } from "../forge012History";
import { forge011MathGuides } from "../forge011Math";
import { forge011PhysicsGuides } from "../forge011Physics";
import { forge011ChemistryGuides } from "../forge011Chemistry";
import { forge011BiologyAGuides } from "../forge011BiologyA";
import { forge011BiologyBGuides } from "../forge011BiologyB";
import { forge011TurkishGuides } from "../forge011Turkish";
import { forge011HistoryGuides } from "../forge011History";
import { forge093MathGuides } from "../forge093Math";
import { forge093PhysicsGuides } from "../forge093Physics";
import { forge093ChemistryGuides } from "../forge093Chemistry";
import { forge093BiologyGuides } from "../forge093Biology";
import { forge093TurkishGuides } from "../forge093Turkish";
import { forge093HistoryGuides } from "../forge093History";
import { worldPowerOttomanGuide } from "../worldPowerOttoman";
import { chemicalSpeciesGuide } from "../chemicalSpecies";
import { heatTemperatureGuide } from "../heatTemperature";
import { nucleicAcidsGuide } from "../nucleicAcids";
import { ionicGuides } from "../ionicBonding";
import { periodicDepthGuides } from "../periodicDepth";
import { chemistryDepthGuides } from "./chemistryDepth";
import { newtonGuide, electricFieldGuide } from "./physicsDepth";
import { dnaDepthGuide, atpDepthGuide } from "./biologyDepth";
import { soundGuide, structureGuide } from "./turkishLanguage";
import { geometryDepthGuide } from "./geometryDepth";
import { derivativeDepthGuide } from "./derivativeDepth";
import { factorizationGuide } from "./factorization";
import { rationalGuide } from "./rational";
import { symbolsGuide } from "./symbols";
import { alchemyGuide } from "./alchemy";
import { disciplinesGuide, safetyGuide } from "./chemistry";
import { atomsGuide } from "./atoms";
import { basicsGuide, parityGuide } from "./numberBasics";
import { sequencesGuide } from "./sequences";
import { primesGuide, factorialGuide } from "./primeFactorial";
import { cellsGuide } from "./cells";
import { periodicGuide } from "./periodic";
import { equationGuide, inequalityGuide } from "./algebra";
import { shellsGuide } from "./shells";
import { paragraphGuide } from "./paragraph";
export const lessonGuides = new Map(
  [
    ...geometryFoundation031Guides,
    ...geometryExpansion032Guides,
    ...primeSource032Guides,
    ...legacy026Guides,
    ...forge025MathGuides,
    ...forge025ChemistryGuides,
    ...forge025HumanitiesGuides,
    ...forge025BiologyGuides,
    ...forge024MathGuides,
    ...forge024PhysicsGuides,
    ...forge024BiologyAGuides,
    ...forge024BiologyBGuides,
    ...forge024ChemistryGuides,
    ...forge024HumanitiesGuides,
    ...forge024TurkishGuides,
    ...forge023MathGuides,
    ...forge023PhysicsGuides,
    ...forge023BiologyGuides,
    ...forge023ChemistryGuides,
    ...forge023HumanitiesAGuides,
    ...forge023HumanitiesBGuides,
    ...forge023TurkishGuides,
    ...forge022MathGuides,
    ...forge022PhysicsGuides,
    ...forge022BiologyGuides,
    ...forge022ChemistryAGuides,
    ...forge022ChemistryBGuides,
    ...forge022HumanitiesGuides,
    ...forge021GeometryGuides,
    ...forge021PhysicsGuides,
    ...forge021BiologyAGuides,
    ...forge021BiologyBGuides,
    ...forge021ChemistryGuides,
    ...forge021HumanitiesGuides,
    ...forge021TurkishGuides,
    ...forge020BiologyGuides,
    ...forge020ChemistryGuides,
    ...forge020PhysicsGuides,
    ...forge020GeographyGuides,
    ...forge020HumanitiesGuides,
    ...forge019BiologyGuides,
    ...forge019ChemistryGuides,
    ...forge019PhysicsGuides,
    ...forge019GeographyGuides,
    ...forge019TurkishGuides,
    ...forge019MathGuides,
    ...forge018BiologyGuides,
    ...forge018ChemistryGuides,
    ...forge018PhysicsGuides,
    ...forge018GeographyGuides,
    ...forge018TurkishGuides,
    ...forge018MathGuides,
    ...forge017BiologyGuides,
    ...forge017ChemistryAGuides,
    ...forge017ChemistryBGuides,
    ...forge017GeographyGuides,
    ...forge017PhysicsGuides,
    ...forge017TurkishGuides,
    ...forge016BiologyAGuides,
    ...forge016BiologyBGuides,
    ...forge016ChemistryGuides,
    ...forge016GeographyGuides,
    ...forge016PhysicsGuides,
    ...forge016TurkishGuides,
    ...forge015MathGuides,
    ...forge015PhysicsGuides,
    ...forge015ChemistryGuides,
    ...forge015BiologyGuides,
    ...forge015GeographyGuides,
    ...forge015TurkishGuides,
    ...forge014MathGuides,
    ...forge014PhysicsGuides,
    ...forge014ChemistryGuides,
    ...forge014BiologyGuides,
    ...forge014GeographyGuides,
    ...forge014TurkishGuides,
    ...forge012MathGuides,
    ...forge012PhysicsGuides,
    ...forge012ChemistryGuides,
    ...forge012BiologyGuides,
    ...forge012TurkishGuides,
    ...forge012HistoryGuides,
    ...forge011MathGuides,
    ...forge011PhysicsGuides,
    ...forge011ChemistryGuides,
    ...forge011BiologyAGuides,
    ...forge011BiologyBGuides,
    ...forge011TurkishGuides,
    ...forge011HistoryGuides,
    ...forge093MathGuides,
    ...forge093PhysicsGuides,
    ...forge093ChemistryGuides,
    ...forge093BiologyGuides,
    ...forge093TurkishGuides,
    ...forge093HistoryGuides,
    ...chemistryDepthGuides,
    ...periodicDepthGuides,
    worldPowerOttomanGuide,
    chemicalSpeciesGuide,
    heatTemperatureGuide,
    nucleicAcidsGuide,
    ...ionicGuides,
    newtonGuide,
    electricFieldGuide,
    dnaDepthGuide,
    atpDepthGuide,
    soundGuide,
    structureGuide,
    geometryDepthGuide,
    derivativeDepthGuide,
    factorizationGuide,
    rationalGuide,
    symbolsGuide,
    alchemyGuide,
    disciplinesGuide,
    safetyGuide,
    atomsGuide,
    basicsGuide,
    parityGuide,
    sequencesGuide,
    primesGuide,
    factorialGuide,
    cellsGuide,
    periodicGuide,
    equationGuide,
    inequalityGuide,
    shellsGuide,
    paragraphGuide,
    ...factorialSource033Guides,
    ...ebobEkokSource034Guides,
    ...rationalSource035Guides,
    ...linearEquationsSource036Guides,
    ...basicInequalitiesSource037Guides,
    ...absoluteValueSource012Guides,
  ...powersSource039Guides,
  ...permutationGuides032033,
  ...countingGuides034035,
  probabilityGuide036,
    ...geometryCircle040Guides,
  ].map((guide) => [guide.id, guide]),
);

// Extend existing lessons without replacing their teaching or saved question IDs.
for (const extension of [
  ...forge024MathGuideExtensions,
  ...forge019ChemistryGuideExtensions,
  ...forge019PhysicsGuideExtensions,
  ...forge019TurkishGuideExtensions,
]) {
  const original = lessonGuides.get(extension.id);
  if (!original) throw Error("Missing guide for extension: " + extension.id);
  lessonGuides.set(extension.id, {
    ...original,
    sections: [...original.sections, ...extension.sections],
    examples: [...original.examples, ...extension.examples],
    recall: [...original.recall, ...extension.recall],
    source: original.source + "\n" + extension.source,
  });
}

// Preserve all original DNA teaching, examples and saved question identities.
for (const extension of forge020BiologyGuideExtensions) {
  const original = lessonGuides.get(extension.id);
  if (!original) throw Error("Missing original DNA guide: " + extension.id);
  lessonGuides.set(extension.id, {
    ...original,
    sections: [...original.sections, ...extension.sections],
    examples: [...original.examples, ...extension.examples],
    recall: [...original.recall, ...extension.recall],
    source: original.source + "\n" + extension.source,
  });
}


export function studyGuideWithSourceRevisions(lessonId: string) {
  const guide = curriculumGuideView(clarifiedGuideView(lessonGuides.get(lessonId)));
  if (guide?.id === "kuresel-aynalar") {
    return {
      ...guide,
      sections: guide.sections.map(section => section.title === specialMirrorTitle ? specialMirrorSection : section),
    };
  }
  if (guide?.id === "iyonik-bag-ve-guclu-etkilesimler") {
    return { ...guide, source: `${guide.source} MEBİ TYT Kimya Konu Özetleri fiziksel 38, basılı 36. sayfadaki Na’dan Cl’ye tek elektron aktarımı ve Lewis sembolleri aynı öğretim çiziminde karşılaştırıldı. Aynı sayfadaki NaCl örgüsü ve kübik hücre, komşu iyon konumları ve sınır paylaşımı hesabına bağlandı.` };
  }
  if (guide?.id === "iyonik-bilesik-adlandirma") {
    return { ...guide, source: `${guide.source} MEBİ TYT Kimya Konu Özetleri fiziksel 39–40, basılı 37–38. sayfalardaki iyon yükleri, değişken metal adları ve formül örnekleri yük dengesiyle denetlendi. Cıva(I) için Hg₂²⁺, alüminyum oksit için nötr Al₂O₃ gösterimi kullanıldı.` };
  }
  if (guide?.id === "kovalent-adlandirma-metalik-bag") {
    const electronSea = "Elektron denizi modeli neyi temsil eder?";
    return {
      ...guide,
      sections: guide.sections.map((section) => section.title === electronSea ? { ...section, figureTitle: electronSea } : section),
      source: `${guide.source} MEBİ fiziksel 41, basılı 39. sayfadaki on ön ek ve altı formül örneği yerel tablolara ve atom sayma çizimine bağlandı. Metal örgüsünün pozitif merkezleri ile yayılmış elektronları mevcut elektron denizi modelinde gösterilir.`,
    };
  }
  if (guide?.id === "hidrojen-bagi") {
    return { ...guide, source: `${guide.source} MEBİ fiziksel 43, basılı 41. sayfadaki 15–17. grup grafiğinin periyot ekseni ve on iki veri noktası yeniden kuruldu. Tablodaki yaklaşık normal kaynama sıcaklıkları tam °C’ye yuvarlatıldı. Aynı sayfadaki NH₃–H₂O ve HF temasları, molekül içindeki bağlar ile komşu tanecik arasındaki temas ayrı çizilerek gösterilir.` };
  }
  if (guide?.id === "zayif-etkilesimler") {
    const { title, figureTitle, paragraphs, table, examples } = bondEnergySupplement;
    return {
      ...guide,
      sections: guide.sections.map((section) => section.title === title
        ? { ...section, figureTitle, table, paragraphs: [...section.paragraphs, ...paragraphs] }
        : section),
      examples: [...guide.examples, ...examples],
      source: `${guide.source} MEBİ fiziksel 42, basılı 40. sayfadaki yaklaşık enerji işareti, NIST standart entalpilerinden hesaplanan iki süreçte başlangıç ve son tür çizimleriyle karşılaştırıldı.`,
    };
  }
  if (guide?.id === "fiziksel-kimyasal-degisimler") {
    return { ...guide, source: `${guide.source} MEBİ fiziksel 44, basılı 42. sayfanın 29 örneği kimlik kanıtıyla incelendi. Görünüş ve özellik örnekleri, yeni tür oluşan süreçlerden ayrıldı.` };
  }
  if (guide?.id === "maddenin-halleri") {
    return { ...guide, source: `${guide.source} MEBİ fiziksel 47, basılı 45. sayfadaki kuru hava bileşimi ve ısıtma–soğutma ekseni, NIST saf madde verileriyle ayrı ayrı bağlandı. Çizim ve lisanslı Dewar fotoğrafı aynı kaynak konusunu işler. Fiziksel 45, basılı 43. sayfadaki dört hâl tablosu ve tanecik yerleşimleri ortak çekirdek sayısına bağlandı. Lav ile plazmanın ayrımı korundu. Fiziksel 46, basılı 44. sayfadaki dört sanayi örneği, tanecik düzeni ve faz geçişleriyle karşılaştırıldı.` };
  }
  if (guide?.id === "katilar-viskozite") {
    return { ...guide, source: `${guide.source} MEBİ fiziksel 48, basılı 46. sayfadaki iyonik, kovalent ağ, moleküler ve metalik kristal örnekleri dört lisanslı gerçek fotoğrafla karşılaştırıldı. Görünür biçim ile iç bağlanma ayrıca açıklanır.` };
  }
  if (guide?.id === "kovalent-bag-polar-apolar") {
    return { ...guide, source: `${guide.source} MEBİ fiziksel 40, basılı 38. sayfadaki H ve Cl noktalarının ortaklaşması ile F₂, O₂ ve N₂’nin tek, çift ve üçlü bağ çizimleri ayrı adımlara bağlandı.` };
  }
  if (guide?.id === "molekullerde-polarlik-apolarlik") {
    return { ...guide, source: `${guide.source} MEBİ fiziksel 40, basılı 38. sayfadaki su ve ideal tek BH₃ şekilleri ölçülmüş açılarıyla karşılaştırıldı. Bağ katkılarının yönleri toplandı. Merkezdeki yalnız çift sayısı tek başına karar ölçütü olarak kullanılmadı.` };
  }
  if (guide?.id === "buharlasma-buhar-basinci") {
    return {
      ...guide,
      sections: guide.sections.map((section) => {
        if (section.title === "Kaynamadan buharlaşabilir") {
          return {
            ...section,
            ...closedVaporSection,
            paragraphs: [...section.paragraphs, ...closedVaporSection.paragraphs],
          };
        }
        if (section.title === waterVaporPressureTitle) {
          return {
            ...section,
            figureTitle: waterVaporPressureTitle,
            table: waterVaporPressureTable,
            paragraphs: [
              "Aynı saf sıvının sıcaklığı arttıkça doygunluk basıncı artar. Tablodaki 0–25 °C ve 25–50 °C aralıkları aynı genişliktedir. İki aralıkta basınç artışlarını karşılaştır.",
              ...section.paragraphs.slice(1),
            ],
          };
        }
        return section;
      }),
      examples: [...guide.examples, waterVaporPressureExample, closedVaporExample],
      source: `${guide.source} MEBİ fiziksel 50, basılı 48. sayfadaki su dengesi tablosunun altı noktası grafiğe ve semantik tabloya aktarıldı. Aynı sayfadaki kapalı şişeler, sıvı ve buhar arasında eş süreli tanecik geçişleriyle açıldı.`,
    };
  }
  if (guide?.id === "kaynama-bagil-nem") {
    return {
      ...guide,
      sections: guide.sections.map((section) => {
        if (section.title === "Kabarcık neden büyüyebilir?") {
          return { ...section, figureTitle: boilingKettleTitle };
        }
        if (section.title === "Alçak basınç ve düdüklü tencere") {
          return {
            ...section,
            table: boilingExternalPressureTable,
            paragraphs: [
              section.paragraphs[0],
              "Rakım arttığında ortalama basınç genellikle düşer. Hava koşulları da basıncı değiştirir. Tabloda yalnız dış basınç bilindiğinde saf suyun kaynama sıcaklığı okunur. 720, 700 ve 660 mmHg için yaklaşık değerler NIST’in deney verilerine dayalı eğrisinden hesaplandı.",
            ],
          };
        }
        if (section.title === feltTemperatureTitle) {
          return {
            ...section,
            figureTitle: feltTemperatureTitle,
            table: feltTemperatureTable,
            paragraphs: [
              section.paragraphs[0],
              "MEBİ’nin 35 °C örneğini MGM tablosundan oku. %5 bağıl nem sütununda 32 °C, %50 sütununda 41 °C görülür. İki ortamda da termometre 35 °C gösterir. MGM günlük tahminde %40’ın altında bu indeksi yayımlamaz. Tablodaki sayıları kişiye özgü ölçüm gibi yorumlama.",
            ],
          };
        }
        if (section.title === boilingExternalPressureTitle) {
          return { ...section, figureTitle: boilingExternalPressureTitle };
        }
        return section;
      }),
      examples: [...guide.examples, boilingExternalPressureExample, feltTemperatureExample],
      source: `${guide.source} MEBİ fiziksel 50, basılı 48. sayfadaki kaynama örneği, NIST’in 344–373 K Antoine bağıntısıyla kontrol edildi. Üç dış basıncın düzeltilmiş kaynama sıcaklığı tablo ve çözüm grafiğinde bulunur. Kabarcık örneğinde lisanslı gerçek fotoğraf kullanılır. Fiziksel 51, basılı 49. sayfadaki 35 °C örneğinin ölçüm ve indeks değerleri MGM’nin tablosuyla karşılaştırıldı.`,
    };
  }
  if (guide?.id === "gazlar-hal-degisim-plazma") {
    return {
      ...guide,
      sections: guide.sections.map((section) => {
        if (section.title === pairedThermometerTitle) {
          return { ...section, table: gasMeasurementTable, figureTitle: pairedThermometerTitle };
        }
        if (section.title === pistonCompressionTitle) {
          return { ...section, figureTitle: pistonCompressionTitle };
        }
        if (section.title === phaseTimeTitle) {
          return {
            ...section,
            figureTitle: phaseTimeTitle,
            table: phaseTimeTable,
            paragraphs: [...section.paragraphs,
              "Bu grafiğin yatay ekseni geçen süredir. Net güç sabitken süreyi enerji farkından t = Q / P ile bul. 100 g saf su modelinde net güç 100 W’den 200 W’ye çıkınca süreler yarıya iner. 0 ve 100 °C eşikleri aynı kalır.",
            ],
          };
        }
        if (section.title === brownMotionTitle) {
          return { ...section, figureTitle: brownMotionTitle, table: motionTable };
        }
        return section;
      }),
      examples: [...guide.examples, pistonCompressionExample, phaseTimeExample],
      source: `${guide.source} MEBİ fiziksel 52, basılı 50. sayfadaki dört nicelik, 2V → V pistonu ve eş seviyeli sıcaklık ölçekleri tekrar kuruldu. Pascal ve mol karşılıkları NIST ve BIPM ile doğrulandı. Fiziksel 53–54, basılı 51–52. sayfalardaki sıcaklık–zaman grafikleri sabit net güçle yeniden çizildi. Zaman iki yönde de artar. Fiziksel 55, basılı 53. sayfadaki gaz molekülü izi ve askı taneciğinin Brown hareketi IUPAC tanımıyla ayrıldı.`,
    };
  }
  if (guide?.id === "su-hayat-cevre") {
    return {
      ...guide,
      sections: guide.sections.map((section) => {
        if (section.title === waterStockTitle) return {
          ...section,
          figureTitle: waterStockTitle,
          table: waterStockTable,
          paragraphs: [...section.paragraphs,
            "MEBİ dağılımı yaklaşık %97 tuzlu ve %3 tatlı suyla anlatır. USGS’nin hacim şemasında yaklaşık %97,5 ve %2,5 görülür. Tatlı suyu ikinci çubuğun paydası yapınca buz ve kalıcı kar bunun yaklaşık %68,7’sini kaplar. Yüzdeler tahmini küresel stok paylarıdır.",
          ],
        };
        if (section.title === waterConservationTitle) return {
          ...section,
          figureTitle: waterConservationTitle,
          table: conservationTable,
          paragraphs: [...section.paragraphs,
            "BM Genel Kurulu 1992’de aldığı kararla Dünya Su Günü’nü 22 Mart olarak belirledi. İlk olarak 1993’te kutlandı. Tabloda her önlem için su miktarını mı, su kalitesini mi etkilediğini kontrol et.",
          ],
        };
        if (section.title === waterHardnessTitle) return {
          ...section,
          figureTitle: waterHardnessTitle,
          table: waterHardnessTable,
          paragraphs: [...section.paragraphs,
            "USGS su sertliğini CaCO₃ eşdeğeri mg/L ile sınıflandırır. 60 mg/L yumuşak grubun üst sınırıdır. 61 mg/L orta sert grubuna girer. Sabun tortusu ve ısıtıcıdaki kireç, bu iyonların etkisine örnektir. İçme suyu değerlendirmesi ayrı analiz gerektirir.",
          ],
        };
        return section;
      }),
      examples: [...guide.examples, waterStockExample, conservationExample, waterHardnessExample],
      source: `${guide.source} MEBİ fiziksel 56, basılı 54. sayfadaki toplam su ve tatlı su farkı USGS hacim tahminiyle iki ölçekte yeniden kuruldu. Aynı sayfanın on koruma önlemi zincirdeki etkilerine bağlandı. 22 Mart, BM Genel Kurulu kararıyla doğrulandı. Fiziksel 57, basılı 55. sayfanın sertlik ve birikim örnekleri USGS’nin dört aralığıyla bağlandı.`,
    };
  }
  if (guide?.id === "doga-ve-kimya") {
    return {
      ...guide,
      sections: guide.sections.map((section) => {
        if (section.title === acidDepositionTitle) return {
          ...section,
          figureTitle: acidDepositionTitle,
          table: acidDepositionTable,
          paragraphs: [...section.paragraphs,
            "SO₂’den sülfata, NOₓ’ten nitrata giden yolları ayrı seç. Yağış, sis veya karla taşınma ıslak birikimdir. Gaz ve parçacıklar yağış olmadan da yüzeye ulaşabilir. Çözünmüş CO₂ nedeniyle temiz yağışta bile pH yaklaşık 5,6 olabilir.",
          ],
        };
        if (section.title === landWaterPollutionTitle) return {
          ...section,
          figureTitle: landWaterPollutionTitle,
          table: landWaterPollutionTable,
          paragraphs: [...section.paragraphs,
            "Atığı, taşınma yolunu ve ulaştığı ortamı eşleştir. Aynı derede görünür plastik parçaları ve çözünmüş fosfat bulunabilir. Örneğin bazı gübreler ve deterjanlar fosfat girdisine katkı yapar. Fosfatın kaynağı ve derişimi, plastik parça sayısından ayrı ölçülür.",
          ],
        };
        if (section.title === atmosphereTitle) return {
          ...section,
          paragraphs: [...section.paragraphs,
            "Havadaki oksijen birçok canlının solunumunda, karbon dioksit bitkilerin fotosentezinde kullanılır. Hava, sesin yayılabildiği ortamlardan biridir. Atmosfer gelen küçük gök cisimlerinin çoğunun yüzeye ulaşmadan parçalanmasına da yol açar.",
            "Yere yakın ozon, azot oksitler ve uçucu organik bileşiklerin güneş ışığında katıldığı tepkimelerle oluşabilir. Karbon dioksit yeryüzünden çıkan kızılötesi ışınımla etkileşir. Kükürt dioksitten oluşabilen sülfat parçacıkları ise gelen güneş ışığını saçabilir. Maddenin kendisini, dönüşüm ürününü ve hangi ışınımla etkileştiğini ayrı yaz.",
          ],
        };
        if (section.title === pollutionPreventionTitle) return {
          ...section,
          figureTitle: pollutionPreventionTitle,
          table: pollutionPreventionTable,
          paragraphs: [...section.paragraphs,
            "Yedi önlemi atık oluşmadan önce, işleme sırasında veya ortamla buluşmadan önce etkili oldukları yere göre oku. Aynı işlem oranı, arıtmaya ulaşan yük azaldığında daha küçük bir çıkış yükü bırakır.",
          ],
        };
        return section;
      }),
      examples: [...guide.examples, acidDepositionExample, landWaterPollutionExample, pollutionPreventionExample],
      source: `${guide.source} MEBİ fiziksel 58–60, basılı 56–58. sayfaların su, toprak ve hava yolları ile önleme basamakları karşılaştırıldı. Asit birikimi, ozon oluşumu ve atık önlemleri EPA, sülfat parçacıkları NASA kaynaklarıyla denetlendi.`,
    };
  }
  if (guide?.id === "kimyasal-turler-lewis") {
    const stepByExample = new Map([
      ["2 · Suyu elektronları kaybetmeden kur", { index: 2, figureTitle: waterLewisStep }],
      ["3 · Amonyak ile amonyum aynı çizim değildir", { index: 3, figureTitle: ammoniumLewisStep }],
      ["4 · CO₂: doğru toplam, yanlış dağılım", { index: 2, figureTitle: carbonDioxideLewisStep }],
    ]);
    return {
      ...guide,
      quickReference: lewisQuickMethod,
      sections: [...guide.sections, lewisStructureComparison, lewisIonCounts],
      examples: guide.examples.map((example) => {
        const figureStep = stepByExample.get(example.title);
        if (!figureStep) return example;
        return {
          ...example,
          steps: example.steps.map((step, index) => index === figureStep.index ? { ...step, figureTitle: figureStep.figureTitle } : step),
        };
      }),
      source: `${guide.source} Kimyasal Türler ve Lewis Yapısı Kopya Kâğıdı 5.1 fiziksel 3. sayfadaki dört çizim ve yedi yöntem adımı ile fiziksel 4. sayfadaki dört iyon karşılaştırması işlendi. Fiziksel 6. sayfanın N₂, O₂, OH⁻ ve O₂²⁻ çizimleri ortak elektron ve yalnız çift hesabına bağlandı. Fiziksel 7. sayfadaki BF₃ ile gaz fazındaki BeH₂ ayrı bütçelerle çizildi. MEBİ fiziksel 38, basılı 36. sayfadaki H, He, Li ve O sembolleri ayrı karşılaştırılır. Kopya Kâğıdı’nın fiziksel 2, 4 ve 9. sayfalarından tür, ana grup, ilk hata ve yöntem seçimi tabloları eklendi. Fiziksel 10–11. sayfalardaki beceriler 13 bağımsız prova ve iki onarım örneğine, fiziksel 12. sayfadaki yük değişimleri ilgili çizimlere bağlandı.`,
    };
  }
  if (guide?.id === "donusum-oteleme-donme") {
    const components = "Öteleme vektörünün iki bileşenini oku";
    const triangle = "Şekli köşe köşe taşı, bağıntıyı geri denetle";
    return {
      ...guide,
      sections: [...guide.sections.map((section) =>
        section.title === components || section.title === triangle
          ? { ...section, figureTitle: section.title }
          : section), transformationMethods, rotationFromCenterSection, reverseTransformationSection, parabolaTranslationSection],
      examples: [...guide.examples.map((example) => example.title === "Ötele ve başlangıca geri dön"
        ? { ...example, steps: example.steps.map((step, index) => index === 0 ? { ...step, figureTitle: components } : step) }
        : example), rotationFromCenterExample, reverseTransformationExample, parabolaTranslationExample],
      source: `${guide.source} Dönüşümler Kopya Kâğıdı fiziksel 2, 5, 7 ve 8. sayfalarındaki merkezli dönme çizimi, ters dönüşüm, yöntemi seçme tablosu ve koşul örnekleri öğrenci rehberinde yeniden işlendi. OGM Öteleme Dönüşümü fiziksel 24. sayfadaki iki parabolün işaretli noktaları ayrı bir örnekte karşılaştırıldı.`,
    };
  }
  if (guide?.id === "durgun-elektrik") {
    return {
      ...guide,
      sections: [...guide.sections, electroscopeSection, groundingTransferSection],
      examples: [...guide.examples, electroscopeExample, groundingTransferExample],
      source: `${guide.source} Yüklü elektroskoba temassız yaklaşma, MEBİ TYT Fizik Konu Özetleri fiziksel 94–96, basılı 92–94. sayfalarla karşılaştırıldı. Çizimdeki yerel yükler örnek model değerleridir. Fiziksel 99–100, basılı 97–98. sayfalardaki iki topraklama şemasının elektron hareketi aynı sayısal modelde gösterilir.`,
    };
  }
  if (guide?.id === "elektrik-akimi") {
    return {
      ...guide,
      sections: guide.sections.flatMap((section) => {
        if (section.title === wireResistanceTitle)
          return [{ ...section, figureTitle: wireResistanceTitle }, wireMaterialSection];
        if (section.title === meterConnectionsTitle)
          return [{ ...section, figureTitle: meterConnectionsTitle }, ohmMeasurementSection];
        return [section];
      }),
      examples: [...guide.examples, wireResistanceExample, ohmSlopeExample],
      source: `${guide.source} MEBİ TYT Fizik Konu Özetleri fiziksel 109, basılı 107. sayfadaki telin kesiti ve uzunluğu, metal atomları, serbest elektronlar ve 20 °C öz direnç tablosu aynı öğretim akışında işlendi. Fiziksel 111–112, basılı 109–110. sayfalardaki dört ölçü aleti bağlantısı ve dört V–I çifti ilgili çizimlerde kullanıldı.`,
    };
  }
  if (guide?.id === "basinc") {
    return {
      ...guide,
      quickReference: pressureQuickMethods,
      sections: guide.sections.flatMap((section) => {
        if (section.title === "Katıda önce destek kuvvetini bul") return [section, brickPressureSection, uprightPrismSection];
        if (section.title === "Durgun sıvıda düşey derinliği ölç") return [section, equalDepthSection, fillingGraphSection];
        if (section.title === "Katmanları ve taban kuvvetini ayrı hesapla") return [section, surfaceForceSection, baseForceSection];
        if (section.title === "Pascal basınç değişimini iletir, kuvveti eşitlemez") return [section, pascalAddedPressureSection, sharedLevelSection];
        if (section.title === "Gaz karşılaştırmasında neyin sabit olduğunu yaz") {
          return [section, vaporHeadspaceSection, rigidGasSection, movingPistonSection, gasMembraneSection, elasticBalloonSection];
        }
        if (section.title === barometerHeightTitle) return [atmosphereSection, atmosphereBalloonSection, { ...section, figureTitle: barometerHeightTitle }];
        if (section.title === "Manometrede işareti sıvı dengesi belirler") return [section, manometerReferenceSection];
        if (section.title === "Basıncın hâl değişimine etkisini koşullandır") return [pressureMeltingSection, waterBoilingSection];
        if (section.title === "Akış varsa durgun sıvı kuralını kör uygulama") {
          return [measuredChannelSection, idealChannelSection, flowSurfaceSection, doorPressureSection, airFlowManometerSection, liquidSuctionSection, atomizerSection];
        }
        return [section];
      }),
      examples: [...guide.examples, brickPressureExample, fillingGraphExample, sharedLevelExample, surfaceForceExample, vaporHeadspaceExample, rigidGasExample, heatedPistonExample, heatedMembraneExample, compressedBalloonExample, atmosphereBalloonExample, barometerExample, manometerReferenceExample, lowPressureBoilingExample, idealChannelExample, umbrellaPressureExample, airFlowManometerExample, liquidSuctionExample, atomizerExample, pressureRatioExample],
      source: `${guide.source} MEBİ TYT Fizik Konu Özetleri fiziksel 132–138, basılı 130–136. Tuğlalar, prizma kesiti, eş derinlik, dolum, piston ve yüzeye dik sıvı kuvvetleri bu sayfalarla karşılaştırıldı. Bileşik kapta görselin ve açıklama maddesinin gösterdiği 2h K katmanı kullanıldı. Bu modellerdeki sayısal ölçüler örnek değerlerdir. Atmosfer ve barometre çizimleri fiziksel 139, basılı 137. sayfaya dayanır. 760 ve 650 mmHg kaynak değerleri, 60° eğim özgün örnek değeridir. Rijit gaz kabı fiziksel 140, basılı 138. sayfaya dayanır. Hareketli piston, bölmeli kapta esnek zar ve balon fiziksel 141, basılı 139. sayfaya dayanır. Bu sayfadaki gaz hesaplarında kullanılan sayılar özgün örneklerdir. Manometredeki açık ve kapalı uç çizimleri fiziksel 142, basılı 140. sayfaya dayanır. 70 ve 75 cmHg değerleri kaynak örneğindendir. Erime ve kaynama fiziksel 143, basılı 141. sayfadaki kap çizimi ve koşullarla karşılaştırıldı. Saf su tablosu NIST Chemistry WebBook SRD 69 doygunluk verileridir. Su kanalı ölçümleri fiziksel 144, basılı 142. sayfadandır. Yatay boru ve sayısal Bernoulli uygulaması ayrı ideal örnektir. Aynı sayfadaki çatı, kanat ve şemsiye, verilen basınç farkıyla sınırlandırılan örnek çizimlerle açıklanır. Fiziksel 145, basılı 143. sayfadaki M ve L kolları ve su seviyeleri durgun ve akan hava için yeniden çizildi. Aynı sayfadaki kapı ve dar kesite sıvı ekleme örnekleri basınç yönü, musluk ve yükselme eşiğiyle gösterildi. Fiziksel 148, basılı 146. sayfadaki sprey şişesinin hava haznesi, yatay kanalı ve düşey sıvı borusu yeniden çizildi. Basınç ve yükselme değerleri özgün örnektir. Basınç Kopya Kâğıdı 1.0 fiziksel 2. sayfadaki iki temas yüzü ve birim dönüşümleri ile 7. sayfadaki Ö1–Ö3 çözümleri işlendi. Fiziksel 3. sayfadaki basınç–derinlik grafiği ve 8. sayfa Ö4 su ve toplam basıncı ayrı gösterir. Aynı sayfada Ö5 ve açık U borusu için yağ ve su ayrı katmanlar olarak çizildi. Fiziksel 13. sayfa M4 ve M6, MEBİ TYT Fizik Tarama Testi 7 fiziksel 52. sayfadaki makara, ölçüm ve seçenek tabloları ile 87. sayfadaki anahtarla karşılaştırıldı. Ders uygulamalarındaki değerler özgündür. Fiziksel 9. sayfadaki Ö6 ve Ö7 iki pistonun işi, taban ve yan duvar kuvvetleri olarak ayrı çizildi. Fiziksel 4 ve 10. sayfalardaki manometre ve gaz karşılaştırması ile 13. sayfa M12 ölçüm araçları, Tarama Testi fiziksel 54 ve 87. sayfalarıyla birlikte işlendi. Fiziksel 11. sayfa Ö10–Ö11 ile 13. sayfa M19, Tarama Testi fiziksel 55 ve 87. sayfalar ile karşılaştırılıp aynı debiden türeyen boru çizimine bağlandı. Fiziksel 1, 14 ve 15. sayfalardaki yöntem satırları ve geçerlilik örnekleri tablolarda birleştirildi. Temas alanıyla kuvvetin aynı anda değişmesi iki yoldan çözüldü. Fiziksel 15–18. sayfalardaki isteğe bağlı ön soru, sekiz karışık prova, üç hata onarımı ve kuvvet yönü karşılaştırması, cevapları kapalı başlayan puansız çalışma olarak eklendi. Fiziksel 5–6. sayfalardaki taban kuvveti ve Pascal farkı, değiştirilebilir kap ve iki ölçerle ayrı örneklere bağlandı.`,
    };
  }
  if (guide?.id === "sivilarin-kaldirma-kuvveti") {
    return {
      ...guide,
      sections: guide.sections.flatMap((section) => {
        if (section.title === submergedBlockTitle) return [submergedBlockSection];
        if (section.title === overflowTitle) return [overflowSection];
        if (section.title === "Askıda kalma ile dibe oturmayı ayır") return [section, buoyancyEquilibriumSection];
        if (section.title === "Gazlar da kaldırır, fakat her yükselme Arşimet değildir") return [section, airBuoyancySection];
        return [section];
      }),
      examples: [submergedBlockExample, overflowExample, buoyancyEquilibriumExample, airBuoyancyExample, ...guide.examples],
      source: `${guide.source} MEBİ TYT Fizik Konu Özetleri fiziksel 146, basılı 144. sayfadaki üst, alt ve iki yan yüz kuvveti ile Arşimet bağıntısı karşılaştırıldı. Taşma oluğu ve üç denge örneği fiziksel 146–147, basılı 144–145. sayfalara dayanır. Fiziksel 147’nin altındaki A, B ve C’nin ilk hareketi ile denge konumları iki adım halinde gösterilir. Fiziksel 148, basılı 146. sayfadaki K ve L balonlarının ilk hareket yönleri yeniden çizildi. Çizimlerin sayısal değerleri özgün örnektir. Kaldırma Kuvveti Kopya Kâğıdı 1.0 fiziksel 4. sayfadaki 750 N yelek ve kişi sistemi ile 0,45 kg oyuncak, aynı denge ve hacim hesabıyla çizildi. Fiziksel 5. sayfa M1–M4, geçerli durum, koşul değişikliği ve aktarım tablosunda yer alır. M3’teki dış kuvvetler ortak ölçekte ve yönleriyle çizildi.`,
    };
  }
  if (guide?.id === "dalgalara-giris") {
    return {
      ...guide,
      // Saved reading positions use section indices. Append new source material.
      sections: [...guide.sections.map((section) => section.title === wavelengthTitle
        ? { ...section, figureTitle: wavelengthTitle }
        : section), waveRopeSection, waveTravelSection, waveAmplitudeSection, waterAmplitudeSection, waveClassificationSection, tuningForkSection, radioWaveSection, microwaveOvenSection, thermographySection, visibleMirrorSection, ultravioletBoundarySection, xRayDetectorSection, handRadiographSection, gammaPhotonSection, vibrationSourceSection],
      examples: [...guide.examples, wavePeriodExample, waveTravelExample, waveAmplitudeExample, waveClassificationExample, tuningForkExample, radioWaveExample, microwaveOvenExample, thermographyExample, visibleMirrorExample, ultravioletBoundaryExample, xRayDetectorExample, handRadiographExample, gammaPhotonExample, vibrationSourceExample],
      source: `${guide.source} MEBİ TYT Fizik Konu Özetleri fiziksel 149, basılı 147. sayfasındaki tepe ve çukur çiftlerinin dalga boyu ile kaynak ve sabit uç arasındaki bir tam tel deseni yeniden çizildi. Fiziksel 150, basılı 148. sayfadaki yayılma, zaman grafiğinde uzanım, su yüzeyinde genlik ve iki ölçütlü sınıflandırma çizimleri yeniden oluşturuldu. Sınıflandırmada mekanik ve elektromanyetik dalgalar ortam gereksinimine göre ayrılır. Fiziksel 151, basılı 149. sayfadaki tokmak ve diyapazon, havanın ileri geri salınımı ve sıkışma bölgeleriyle gösterildi. Radyo vericisinin çevresindeki dalga cepheleri frekansa bağlı aralıklarla yeniden çizildi. Kızılötesi için MartinThoma’nın CC0 termal ekran fotoğrafından alınan ayrı bir gözlem örneği kullanıldı. Dalga modellerindeki sayısal değerler özgün örnektir.`,
    };
  }
  if (guide?.id === "yay-dalgalari") {
    return {
      ...guide,
      sections: [
        ...guide.sections.map((section) => {
          if (section.title === lightHeavyTitle) return {
            ...section,
            figureTitle: lightHeavyTitle,
            paragraphs: [...section.paragraphs, "İnceden kalına geçişte gelen atmanın genliği, ayrılan iki atmanın genliklerinden büyüktür. Yansıyan ile iletilen arasındaki sıra iki yayın boyca kütle oranına bağlıdır."],
          };
          if (section.title === heavyLightTitle) return { ...section, figureTitle: heavyLightTitle, table: pulseInterfaceTable };
          if (section.title === pulseOverlapTitle) return { ...section, figureTitle: pulseOverlapTitle, table: pulseOverlapTable };
          return section;
        }),
        springPulseSection, pulseDirectionSection, pulseGenerationSection, pulseDampingSection, periodicSpringSection, springDensitySection, pulleyTensionSection,
      ],
      examples: [...guide.examples, springPulseExample, pulseDirectionExample, pulseGenerationExample, pulseDampingExample, periodicSpringExample, springDensityExample, pulleyTensionExample, pulseReflectionExample, pulseInterfaceExample, pulseOverlapExample],
      source: `${guide.source} MEBİ TYT Fizik Konu Özetleri fiziksel 151, basılı 149. sayfadaki tek atma ve sabit destek, yansıma öncesindeki kesitte yeniden çizildi. Fiziksel 153, basılı 151. sayfadaki oluşum ve titreşim oklarına göre tepe, çukur, genişlik ve genlik çizimleri hazırlandı. Fiziksel 154, basılı 152. sayfadaki periyodik dalga ve eşit gerilim çizimleri iki yay üzerinden yeniden oluşturuldu. Fiziksel 155, basılı 153. sayfadaki makara ve su kovası düzeneği, değişen gerilimi aynı süre ölçüsüyle gösteriyor. Aynı sayfadaki duvar ve hareketli halka çizimleri, gelen ve yansıyan atmaların toplamına bağlı. Fiziksel 156, basılı 154. sayfadaki ince ve kalın yay çizimleri O birleşiminde, iki yönde yansıma ve iletimle yeniden kuruldu. Fiziksel 157, basılı 155. sayfadaki iki tepe, büyük çukur ve eş simetrik atmalar, ayrı uzanım ve toplam çizimleriyle gösteriliyor. Sayısal modeller ve örnek sorular özgün.`,
    };
  }
  if (guide?.id === "su-dalgalari") {
    return {
      ...guide,
      sections: [
        ...guide.sections.map((section) => {
          if (section.title === surfaceWaveTitle) return surfaceWaveSection;
          if (section.title === waterReflectionTitle) return { ...section, figureTitle: waterReflectionTitle, table: waterReflectionTable };
          if (section.title === "Dairesel ve eğri engelleri karşılaştır") return virtualWaterSection;
          if (section.title === stroboscopeTitle) return stroboscopeSection;
          if (section.title === waterRefractionTitle) return waterRefractionSection;
          return section;
        }),
        waveTankSetupSection, waveTankSection, circularWaveSection, concaveSection, convexSection, surfaceNormalSection, coastalWaterSection, twoTankDepthSection, waterSlopeSection,
      ],
      examples: [...guide.examples, surfaceWaveExample, waveTankExample, circularWaveExample, waterReflectionExample, concaveExample, virtualWaterExample, convexExample, coastalWaterExample, waterDepthExample, stroboscopeExample, waterSlopeExample, waterRefractionExample],
      source: `${guide.source} MEBİ TYT Fizik Konu Özetleri fiziksel 151, basılı 149. sayfasındaki su dalgası, yüzey işareti ve ilerleyen tepeyle yan kesitte yeniden gösterildi. Fiziksel 158, basılı 156. sayfadaki düz çubuklu leğen üstten görünüm, yan kesit ve aydınlık/karanlık şeritlerle aynı ölçekte çizildi. Aynı sayfadaki dairesel dalga, üstten su yüzeyi, kâğıt, tepe ve çukur halkalarıyla yeniden çizildi. Fiziksel 159, basılı 157. sayfadaki düz engelde dik ve eğik yansıma, cepheler ve hız oklarıyla iki aşamada gösterildi. Aynı sayfadaki çukur engel için düz geliş, F odağındaki kaynak ve M merkezindeki kaynak ortak geometriyle yeniden çizildi. Fiziksel 160, basılı 158. sayfadaki noktasal kaynağın yansıması, O ve O′ ile iki sahnede gösterildi. Aynı sayfadaki tümsek engel ve yüzey normali, gelen ve yansıyan çizimlerde yeniden oluşturuldu. Kıyı koruması farklı bir gerçek kıyı fotoğrafı ve ayrı gözlem sorusuyla incelendi. Fiziksel 161, basılı 159. sayfadaki iki leğen ve ortak sınır kesiti, aynı fizik verisinden üretildi. Fiziksel 162, basılı 160. sayfadaki 8 ve 4 yarıklı disk çizimleri ardışık bakış çizgileriyle gösteriliyor. Aynı sayfanın eğimli tabanında hız ve aralık sürekli değişiyor. Aynı sayfadaki KOL cephesi sığ ve derin bölgede, sınırdan önce, sınırda ve sonra yeniden modellendi. Modellerin sayısal değerleri özgün.`,
    };
  }
  if (guide?.id === "ses-deprem-dalgalari") {
    return {
      ...guide,
      sections: guide.sections.flatMap((section) => {
        if (section.title === seismicFocusTitle) return [seismicFocusSection];
        if (section.title === "Ses bir ortam titreşimidir") return [{ ...section, figureTitle: section.title }, bellJarSection];
        if (section.title === "Sürati kaynaktan ayır") return [{ ...section, table: soundMediumTable }];
        return [section];
      }),
      examples: [...guide.examples, seismicFocusExample, soundBellExample, soundSpeedExample],
      source: `${guide.source} MEBİ TYT Fizik Konu Özetleri fiziksel 151, basılı 149. sayfadaki yer dalgası kesiti fay ve kaya parçalarıyla yeniden çizildi. Yol uzunlukları ve süratler özgün düzgün kaya modeline aittir. Fiziksel 163, basılı 161. sayfadaki ses kaynağı ve hava tanecikleri çizildi. Cam fanus ve çalar saat modeli, aynı sayfanın üç ses sürati karşılaştırmasıyla çalışılıyor.`,
    };
  }
  if (guide?.id === "hal-degisimi") {
    return {
      ...guide,
      sections: [
        ...guide.sections.map((section) => section.title === heatingCurveTitle
          ? { ...section, figureTitle: heatingCurveTitle, table: heatingCurveTable }
          : section),
        phasePlasmaSection,
      ],
      examples: [...guide.examples, heatingCurveExample, phasePlasmaExample],
      source: `${guide.source} Birikimli ısı ekseninin beş bölgesi MEBİ TYT Fizik Konu Özetleri fiziksel 71, basılı 69. sayfadaki grafikle karşılaştırıldı. Örnek malzeme katsayıları yaklaşık değerlerdir. Gaz–plazma şeması fiziksel 69–70, basılı 67–68. sayfalardaki iyonlaşma ve yeniden birleşme rollerine dayanır.`,
    };
  }
  if (guide?.id === "isi-ve-sicaklik") {
    return {
      ...guide,
      sections: [
        ...guide.sections.map((section) => section.title === balanceTheoryTitle
          ? {
              ...section,
              figureTitle: balanceTheoryTitle,
              table: weightedBalanceTable,
              paragraphs: [
                ...section.paragraphs,
                "Çizim eş maddeli iki su örneğini gösterir. Tabloda ise X ve Y’nin hem kütleleri hem öz ısıları farklı. Bu ikinci örneği aşağıdaki çözümde adım adım incele.",
              ],
            }
          : section),
        thermalTransferSection, exactTemperatureSection, specificHeatSection, equalHeatSection,
      ],
      examples: [...guide.examples, thermalTransferExample, exactTemperatureExample, equalHeatExample, weightedBalanceExample],
      source: `${guide.source} Isı aktarımının yönü ve yalıtılmış iki cismin denge çizimi MEBİ TYT Fizik Konu Özetleri fiziksel 61 ve 72, basılı 59 ve 70. sayfalarla karşılaştırıldı. Sıcaklıklar ve ısı sığaları özgün hesap değerleridir. Üç sıcaklık ölçeği fiziksel 64, basılı 62. sayfadaki eş referanslarla karşılaştırıldı. Öz ısı tablosu ve eşit enerjiyle ısınma fiziksel 65–66, basılı 63–64. sayfalardaki öğretim örneklerine dayanır. Farklı ısı sığaları ve orta nokta karşılaştırması fiziksel 73, basılı 71. sayfadaki şemadan uyarlandı.`,
    };
  }
  if (guide?.id !== "enerji-ve-hareket") return guide;
  return {
    ...guide,
    sections: [...guide.sections, averageWorkPowerSection, cylinderPotentialSection, bicycleEnergySection, bounceEnergySection, railEnergySection, lampEfficiencySection, hydropowerSection],
    examples: [...guide.examples, averageWorkPowerExample, cylinderPotentialExample, bicycleEnergyExample, bounceEnergyExample, railEnergyExample, lampEfficiencyExample, hydropowerExample],
    source: `${guide.source} İş ve güç, homojen silindir, bisiklet, sıçrayan top, sürtünmeli ray, lamba verimi ve hidroelektrik örnekleri MEBİ TYT Fizik Konu Özetleri fiziksel 48, 50, 53, 54, 56 ve 58, basılı 46, 48, 51, 52, 54 ve 56. sayfalarla karşılaştırıldı. Sayısal örnekler özgündür. Bisiklet çizimindeki verilen hız oranları kaynak örneğindeki oranlardır.`,
  };
}

// Apply theory additions after the guide's published source revisions.
export function studyGuide(lessonId: string) {
  const guide = studyGuideWithSourceRevisions(lessonId);
  const supplements = theorySupplements[lessonId];
  if (guide && supplements) {
    let sections = guide.sections;
    let examples = guide.examples;
    let recall = guide.recall;
    for (const { title, figureTitle, paragraphs, appendSection, workedStep, tableLayout, table, examples: extra, recall: extraRecall } of supplements) {
      if (extra) examples = [...examples, ...extra];
      if (extraRecall) recall = [...recall, ...extraRecall];
      sections = appendSection
        ? [...sections, { title, figureTitle, paragraphs, table }]
        : sections.map((section) => section.title === title
          ? {
              ...section,
              paragraphs: [...section.paragraphs, ...paragraphs],
              figureTitle: figureTitle ?? section.figureTitle,
              table: table ?? (section.table && tableLayout ? { ...section.table, layout: tableLayout } : section.table),
            }
          : section);
      if (workedStep && figureTitle) {
        examples = examples.map((example) => example.title === workedStep.title
          ? { ...example, steps: example.steps.map((step, index) => index === workedStep.index
            ? { ...step, figureTitle }
            : step) }
          : example);
      }
    }
    return { ...guide, sections, examples, recall };
  }
  return guide;
}
