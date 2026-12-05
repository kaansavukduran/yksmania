import { measurementInstrumentsTitle } from "../pressureInstruments";
import { icePressureScaleTitle } from "../icePressureObservations";
import { icePressureScaleFigure } from "./icePressureScaleFigure";
import { ductPressureTitle } from "../ductPressure";
import { ductPressureFigure } from "./ductPressureFigure";
import { pressureInstrumentFigure } from "./pressureInstrumentFigure";
import { vaporHeadspaceTitle } from "../mebiVaporHeadspace";
import { vaporHeadspaceFigure } from "./vaporHeadspaceFigure";
import { hydraulicMachineFigures } from "./hydraulicMachineFigures";
import { hydraulicApplicationFigures } from "./hydraulicApplicationFigures";
import { hydraulicValveTitle } from "../mebiHydraulicValve";
import { hydraulicValveFigure } from "./hydraulicValveFigure";
import { pascalBoundaryFigures } from "./pascalBoundaryFigure";
import { liquidPatchTitle } from "../liquidPatchPressure";
import { liquidPatchFigure } from "./liquidPatchFigure";
import { pressureSupportFigures } from "./pressureSupportFigures";
import { areaPressureFigures } from "./areaPressureFigures";
import { footPressureFigures } from "./footPressureFigures";
import { electricalProtectionFigures } from "./electricalProtectionFigures";
import { lampBrightnessFigures } from "./lampBrightnessFigures";
import { applianceEnergyFigures } from "./applianceEnergyFigures";
import { electricalEnergyTimeFigures } from "./electricalEnergyTimeFigures";
import { parallelCellRuntimeFigures } from "./parallelCellRuntimeFigures";
import { parallelSourceSharingFigures } from "./parallelSourceSharingFigures";
import { seriesCellPolarityFigures } from "./seriesCellPolarityFigures";
import { internalSourceFigures } from "./internalSourceFigures";
import { cellCapacityFigures } from "./cellCapacityFigures";
import { cellChargeDirectionFigures } from "./cellChargeDirectionFigures";
import { sourceEnergyFigures } from "./sourceEnergyFigures";
import { threeParallelMeasurementFigures } from "./threeParallelMeasurementFigures";
import { rheostatPathFigures } from "./rheostatPathFigures";
import { threeSeriesMeasurementFigures } from "./threeSeriesMeasurementFigures";
import { ohmFixedResistanceFigures } from "./ohmFixedResistanceFigures";
import { shortCircuitFigures } from "./shortCircuitFigures";
import { circuitSymbolFigures } from "./circuitSymbolFigures";
import { reservoirPotentialFigures } from "./reservoirPotentialFigures";
import { chargeThroughSectionFigures } from "./chargeThroughSectionFigures";
import { sourcePressureFlowFigures } from "../sourcePressureFlow";
import { pressureRatioFigure, pressureRatioTitle } from "../sourcePressureMethods";
import { fixedDepthVolumeFigure, fixedDepthVolumeTitle, preservedPressureDifferenceFigure, preservedPressureDifferenceTitle } from "../sourcePressureConditions";
import { sourceBuoyancyTransferFigures } from "../sourceBuoyancyTransfer";
import { forceDirectionsFigure, forceDirectionsTitle } from "../sourceBuoyancyMethods";
import { sourcePressureGasFigures } from "../sourcePressureGas";
import { pressureSurfaceWorkFigures } from "../sourcePressureSurfaceWork";
import { pressureExperimentFigure, pressureExperimentTitle, pulleyContactFigure, pulleyContactTitle } from "../sourceSolidPressureExperiments";
import { sourceOilWaterFigures } from "../sourceLayerPressure";
import { depthPressureFigure, depthPressureTitle } from "../hydrostaticPressureReference";
import { prismRearrangementFigure, prismRearrangementTitle } from "../prismPressureRearrangement";
import { solidPressureContactFigures } from "../solidPressureContact";
import { battery, resistor } from "./circuitElements";
import { seriesCircuitFigure, seriesCircuitTitle } from "./seriesCircuitModel";
import {
  span,
  add,
  circle,
  fmt,
  poly,
  pt,
  seg,
  txt,
  v,
  vec,
  type El,
  type FigureDef,
  type V,
} from "./figureKit";

import { wireResistanceFigures } from "./wireResistance076Figures";
import { ohmSlopeFigure } from "./mebiOhmFigures";
import { mebiSolidPressureFigures } from "./mebiSolidPressureFigures";
import { mebiHydrostaticFillingFigures } from "./mebiHydrostaticFillingFigures";
import { mebiPascalLayersFigures } from "./mebiPascalLayersFigures";
import { mebiHydrostaticForceFigures } from "./mebiHydrostaticForceFigures";
import { meterConnections, meterConnectionsTitle, meterResistanceOhms, meterSupplyVolts } from "../mebiOhmReadings";
import { manometerReferenceTitle } from "../mebiManometerReadings";
import { mebiManometerFigure } from "./mebiManometerFigures";
import { mebiBarometerFigures } from "./mebiBarometerFigures";
import { gasExpansionFigureTitle, rigidGasTitle } from "../mebiRigidGasReadings";
import { gasExpansionExampleFigure, mebiRigidGasFigure } from "./mebiRigidGasFigures";
import { heatedPistonFigureTitle, movingPistonTitle } from "../mebiMovingPiston";
import { heatedPistonExampleFigure, mebiMovingPistonFigure } from "./mebiMovingPistonFigures";
import { mebiElasticGasFigures } from "./mebiElasticGasFigures";
import { mebiPhasePressureFigures } from "./mebiPhasePressureFigures";
import { mebiBernoulliChannelFigures } from "./mebiBernoulliChannelFigures";
import { mebiFlowSurfaceFigures } from "./mebiFlowSurfaceFigures";
import { mebiAirFlowManometerFigures } from "./mebiAirFlowManometerFigures";
import { mebiDoorSuctionFigures } from "./mebiDoorSuctionFigures";
import { mebiArchimedesPressureFigures } from "./mebiArchimedesPressureFigures";
import { mebiArchimedesOverflowFigures } from "./mebiArchimedesOverflowFigures";
import { mebiBuoyancyEquilibriumFigures } from "./mebiBuoyancyEquilibriumFigures";
import { mebiAirBuoyancyFigures } from "./mebiAirBuoyancyFigures";
import { mebiSailPressureFigures } from "./mebiSailPressureFigures";
import { mebiAtomizerFigures } from "./mebiAtomizerFigures";
import { buoyancyConditions, buoyancySourceConditionsTitle, sourceBuoyancyState } from "../buoyancySourceConditions";
import { liquidLayersFigure, liquidLayersTitle, liquidSlopeFigure, liquidSlopeTitle } from "../buoyancyImmiscibleLayers";
import { boatCargoFigure, boatCargoTitle } from "../buoyancyBoatCargo";
import { barPressureSourceFigure, barPressureSourceTitle, ropeForceSourceFigure, ropeForceSourceTitle } from "../buoyancySourceForceExamples";

const rect = (x: number, y: number, w: number, h: number, tone: "a" | "b" | "c" | "muted" | "ink", fill = true): El =>
  poly([v(x, y), v(x + w, y), v(x + w, y + h), v(x, y + h)], { fill: fill ? (tone === "ink" ? "muted" : tone) : undefined, tone, thin: !fill });
const force = (from: V, d: V, label: string, tone: "a" | "b" | "c" | "warn" = "a", at: "n" | "s" | "e" | "w" | "ne" | "se" | "nw" | "sw" = "e"): El[] => [
  vec(from, add(from, d), { tone, bold: true }),
  txt(add(from, d), label, at, { small: true, tone }),
];
const water = (x: number, y: number, w: number, h: number): El[] => [
  poly([v(x, y), v(x + w, y), v(x + w, y + h), v(x, y + h)], { fill: "b", tone: "b", thin: true }),
];
const tank = (x: number, y: number, w: number, h: number): El =>
  poly([v(x, y + h + 0.6), v(x, y), v(x + w, y), v(x + w, y + h + 0.6)], { open: true, bold: true });

const meter = (c: V, letter: string, tone: "a" | "c"): El[] => [circle(c, 0.32, { tone, fill: "muted" }), txt(c, letter, "c", { small: true, bold: true, tone })];

const basinc: Record<string, FigureDef> = {
  ...solidPressureContactFigures,
  ...sourcePressureFlowFigures,
  [pressureRatioTitle]: pressureRatioFigure,
  [fixedDepthVolumeTitle]: fixedDepthVolumeFigure,
  [preservedPressureDifferenceTitle]: preservedPressureDifferenceFigure,
  ...sourcePressureGasFigures,
  ...pressureSurfaceWorkFigures,
  [pulleyContactTitle]: pulleyContactFigure,
  [pressureExperimentTitle]: pressureExperimentFigure,
  ...sourceOilWaterFigures,
  [depthPressureTitle]: depthPressureFigure,
  [prismRearrangementTitle]: prismRearrangementFigure,
  ...mebiAtomizerFigures,
  ...mebiDoorSuctionFigures,
  ...mebiAirFlowManometerFigures,
  ...mebiFlowSurfaceFigures,
  ...mebiBernoulliChannelFigures,
  ...mebiPhasePressureFigures,
  ...mebiElasticGasFigures,
  [movingPistonTitle]: mebiMovingPistonFigure,
  [heatedPistonFigureTitle]: heatedPistonExampleFigure,
  [rigidGasTitle]: mebiRigidGasFigure,
  [gasExpansionFigureTitle]: gasExpansionExampleFigure,
  ...mebiBarometerFigures,
  [manometerReferenceTitle]: mebiManometerFigure,
  ...mebiSolidPressureFigures,
  ...footPressureFigures,
  ...areaPressureFigures,
  ...pressureSupportFigures,
  [liquidPatchTitle]: liquidPatchFigure,
  ...mebiHydrostaticFillingFigures,
  ...mebiPascalLayersFigures,
  ...pascalBoundaryFigures,
  [hydraulicValveTitle]: hydraulicValveFigure,
  ...hydraulicApplicationFigures,
  ...hydraulicMachineFigures,
  [vaporHeadspaceTitle]: vaporHeadspaceFigure,
  [measurementInstrumentsTitle]: pressureInstrumentFigure,
  [icePressureScaleTitle]: icePressureScaleFigure,
  [ductPressureTitle]: ductPressureFigure,
  ...mebiHydrostaticForceFigures,
  "Birim alana düşen etkiyi düşün": {
    caption:
      "Aynı 60 N yük: 0,03 m² tabanda 2000 Pa, 0,01 m² tabanda 6000 Pa basınç yapar. Kuvvet aynı, etkilendiği alan küçüldükçe basınç büyür.",
    alt: "Aynı ağırlıkta iki blok; biri geniş tabanı üzerinde, diğeri dar tabanı üzerinde duruyor; altlarındaki basınç değerleri yazılı.",
    draw: () => ({
      els: [
        seg(v(-0.5, 0), v(9, 0), { tone: "muted" }),
        rect(0, 0, 3, 1.2, "ink"),
        ...force(v(1.5, 2.2), v(0, -0.9), "60 N", "warn", "e"),
        txt(v(1.5, -0.5), "A = 0,03 m² → 2000 Pa", "c", { small: true }),
        rect(6, 0, 1, 3.6, "ink"),
        ...force(v(6.5, 4.6), v(0, -0.9), "60 N", "warn", "e"),
        txt(v(6.5, -0.5), "A = 0,01 m² → 6000 Pa", "c", { small: true, tone: "a" }),
      ],
      readout: ["P = F / A: 60/0,03 = 2000 Pa · 60/0,01 = 6000 Pa"],
    }),
  },
  "Durgun sıvıda düşey derinliği ölç": {
    caption:
      "Noktayı aşağı indir: sudaki basınç yüzeyden düşey derinlikle artar, P = P₀ + ρgh (ρ = 1000 kg/m³, g = 10, P₀ = 100 kPa). Eğik borunun uzunluğu değil, düşey h önemlidir.",
    alt: "Su dolu kap; içinde sürgüyle derinliği değişen nokta ve yüzeyden noktaya düşey derinlik oku.",
    param: { label: "Derinlik h (m)", min: 0, max: 4, step: 0.5, init: 2 },
    draw: (h) => {
      const top = 4.5;
      const P = 100 + 10 * h;
      return {
        els: [
          ...water(0, 0, 4, top),
          tank(0, 0, 4, top),
          pt(v(2, top - h), `P = ${fmt(P)} kPa`, "e", "a"),
          ...(h > 0 ? [...span(v(1.2, top), v(1.2, top - h), `h = ${fmt(h)} m`, v(3, 0), "a")] : []),
        ],
        readout: [`P = 100 + 1000·10·${fmt(h)}/1000 = ${fmt(P)} kPa`],
      };
    },
  },
  "Katmanları ve taban kuvvetini ayrı hesapla": {
    caption:
      "0,2 m yağ (800 kg/m³) üstünde 0,3 m su: taban basıncı katkıları toplanır, 800·10·0,2 + 1000·10·0,3 = 1600 + 3000 = 4600 Pa (atmosfer hariç). Sağdaki grafikte eğim her katmanda ρg'dir.",
    alt: "Solda iki katmanlı kap, üstte yağ altta su; sağda basınç–derinlik grafiği iki farklı eğimli doğru parçasından oluşuyor.",
    draw: () => {
      const s = 10;
      return {
        els: [
          rect(0, 0, 3, 0.3 * s, "b"),
          rect(0, 0.3 * s, 3, 0.2 * s, "c"),
          tank(0, 0, 3, 0.5 * s),
          txt(v(1.5, 4), "yağ 0,2 m", "c", { small: true }),
          txt(v(1.5, 1.5), "su 0,3 m", "c", { small: true }),
          vec(v(5, 5), v(5, -0.4), { tone: "muted", thin: true }),
          vec(v(5, 5), v(9.6, 5), { tone: "muted", thin: true }),
          txt(v(9.6, 5), "P (Pa)", "ne", { small: true, tone: "muted" }),
          txt(v(5, -0.4), "derinlik", "w", { small: true, tone: "muted" }),
          poly([v(5, 5), v(5 + 1600 / 1000, 3), v(5 + 4600 / 1000, 0)], { open: true, bold: true, tone: "a" }),
          pt(v(5 + 1.6, 3), "1600", "e", "a"),
          pt(v(5 + 4.6, 0), "4600", "e", "a"),
        ],
        readout: ["P_taban = 1600 + 3000 = 4600 Pa"],
      };
    },
  },
  "Pascal basınç değişimini iletir, kuvveti eşitlemez": {
    caption:
      "Hidrolik kaldırıcı: küçük pistona 20 N (0,01 m²) uygulanır; basınç artışı 2000 Pa iletilir ve 0,5 m²'lik büyük piston 1000 N kaldırır. Büyük piston bunun karşılığında 50 kat daha az yol alır.",
    alt: "U biçimli sıvı dolu kap; solda dar piston aşağı 20 N, sağda geniş piston yukarı 1000 N.",
    draw: () => ({
      els: [
        poly([v(0, 4), v(0, 0), v(8, 0), v(8, 3), v(5, 3), v(5, 1), v(1, 1), v(1, 4)], { fill: "b", tone: "b", thin: true }),
        rect(-0.1, 3.2, 1.2, 0.3, "ink"),
        rect(4.9, 3, 3.2, 0.3, "ink"),
        ...force(v(0.5, 4.7), v(0, -1.1), "F₁ = 20 N", "warn", "e"),
        ...force(v(6.5, 3.4), v(0, 1.4), "F₂ = 1000 N", "a", "e"),
        txt(v(0.5, -0.5), "A₁ = 0,01 m²", "c", { small: true }),
        txt(v(6.5, -0.5), "A₂ = 0,5 m²", "c", { small: true }),
      ],
      readout: ["20/0,01 = 2000 Pa = F₂/0,5 → F₂ = 1000 N", "A₁x₁ = A₂x₂: büyük piston 50 kat az yol alır"],
    }),
  },
  "Manometrede işareti sıvı dengesi belirler": {
    caption:
      "Gaz kolundaki sıvı yüzeyi açık koldan alçaksa gaz dış basınçtan büyüktür: P_gaz = P₀ + ρgΔh. Yüksekse P_gaz = P₀ − ρgΔh. İşareti borunun yönü değil, yüzeylerin yeri belirler.",
    alt: "Gaz haznesine bağlı U borulu manometre; adıma göre gaz kolundaki sıvı yüzeyi açık koldakinden alçak ya da yüksek, aradaki fark Δh.",
    steps: ["Gaz kolu alçak: P_gaz > P₀", "Gaz kolu yüksek: P_gaz < P₀"],
    draw: (_, step) => {
      const gasLevel = step === 0 ? 1 : 2.6;
      const openLevel = step === 0 ? 2.6 : 1;
      return {
        els: [
          circle(v(-1.4, 3.2), 1, { tone: "a", fill: "a" }),
          txt(v(-1.4, 3.2), "gaz", "c", { small: true }),
          seg(v(-0.4, 3.2), v(0, 3.2)),
          rect(0, 0, 0.5, gasLevel, "b"),
          rect(2, 0, 0.5, openLevel, "b"),
          rect(0, -0.5, 2.5, 0.5, "b"),
          poly([v(0, 3.2), v(0, -0.5), v(2.5, -0.5), v(2.5, 4)], { open: true }),
          poly([v(0.5, 3.2), v(0.5, 0), v(2, 0), v(2, 4)], { open: true }),
          seg(v(-0.2, gasLevel), v(3, gasLevel), { dash: true, thin: true, tone: "muted" }),
          seg(v(-0.2, openLevel), v(3, openLevel), { dash: true, thin: true, tone: "muted" }),
          ...span(v(3, Math.min(gasLevel, openLevel)), v(3, Math.max(gasLevel, openLevel)), "Δh", v(0, 1), "a"),
          txt(v(2.25, 4.2), "açık uç (P₀)", "n", { small: true }),
        ],
        readout: [step === 0 ? "P_gaz = P₀ + ρgΔh" : "P_gaz = P₀ − ρgΔh"],
      };
    },
  },
};

const displacementMedia = [
  { name: "Su", relativeDensity: 1, tone: "b" },
  { name: "Yağ", relativeDensity: 0.8, tone: "c" },
] as const;
const displacementVolume = 2;

const kaldirma: Record<string, FigureDef> = {
  ...sourceBuoyancyTransferFigures,
  [forceDirectionsTitle]: forceDirectionsFigure,
  ...mebiArchimedesPressureFigures,
  ...mebiArchimedesOverflowFigures,
  ...mebiBuoyancyEquilibriumFigures,
  ...mebiAirBuoyancyFigures,
  ...mebiSailPressureFigures,
  [liquidSlopeTitle]: liquidSlopeFigure,
  [liquidLayersTitle]: liquidLayersFigure,
  [boatCargoTitle]: boatCargoFigure,
  [ropeForceSourceTitle]: ropeForceSourceFigure,
  [barPressureSourceTitle]: barPressureSourceFigure,
  [buoyancySourceConditionsTitle]: {
    caption: "Yoğunluğu değiştir. Önce batan hacmi, sonra yukarı ve aşağı kuvvetleri karşılaştır.",
    alt: "Su çizgisi ölçekli kapta aynı blok serbest yüzebilir, sıvıda tam batık konumda bırakılabilir veya alttan iple tutulabilir. Kaldırma oku yukarı, ağırlık ve varsa alt ipin gerilmesi aşağı yönlüdür.",
    picks: buoyancyConditions.map(({ label, detail }) => ({ label, title: label, detail: [detail] })),
    param: { label: "Sıvı özkütlesi", min: 800, max: 1400, step: 100, init: 1000, unit: " kg/m³" },
    draw: (density, _, pick = -1) => {
      const { id } = buoyancyConditions[pick] ?? buoyancyConditions[0];
      const { displacedLitres, weightNewtons, buoyancyNewtons, downwardTension, upwardsNet } = sourceBuoyancyState(density, id);
      const surface = 3.45;
      const blockHeight = 1.55;
      const bottom = id === "floating" ? surface - blockHeight * displacedLitres : 1.35;
      const center = bottom + blockHeight / 2;
      const arrowScale = 0.13;
      const conclusion = id === "floating"
        ? "Serbest dengede kaldırma ağırlığa eşit. Özkütleyi artırınca yalnız batan hacim azalır."
        : id === "tethered"
          ? `İp ${fmt(downwardTension)} N aşağı çeker. Ağırlıkla birlikte kaldırmayı dengeler.`
          : `İlk net kuvvet ${fmt(upwardsNet)} N yukarı. Blok bırakıldıktan sonra yükselmeye başlar.`;
      return {
        els: [
          ...water(0, 0, 5.6, surface),
          tank(0, 0, 5.6, surface + 0.82),
          ...["Yüzer", "Tam batık", "İpli"].map((label, index) =>
            txt(v(0.84 + index * 1.96, surface + 2.1), label, "c", { pick: index }),
          ),
          seg(v(0, surface), v(5.6, surface), { tone: "b", thin: true }),
          rect(2.03, bottom, 1.54, blockHeight, "ink"),
          rect(2.03, bottom, 1.54, blockHeight * displacedLitres, "a"),
          ...force(v(0.86, center), v(0, -weightNewtons * arrowScale), "G", "warn", "w"),
          ...force(v(4.74, center), v(0, buoyancyNewtons * arrowScale), "Fₖ", "a", "e"),
          ...(downwardTension ? [
            seg(v(2.80, 0), v(2.80, bottom), { tone: "muted", dash: true, thin: true }),
            ...force(v(2.80, bottom), v(0, -downwardTension * arrowScale), "T", "c", "e"),
          ] : []),
        ],
        readout: [
          `Toplam hacim 1 L. Batan hacim ${fmt(displacedLitres, 3)} L.`,
          `Yukarı kaldırma ${fmt(buoyancyNewtons)} N. Aşağı ağırlık ${fmt(weightNewtons)} N.`,
          conclusion,
        ],
      };
    },
  },
  "Arşimet: yer değiştiren sıvının ağırlığı": {
    caption: "Her ayar, çıkış ağzına kadar dolu kapla başlayan ayrı bir denemedir. Cismi seçilen konumda tut ve ölçü kabındaki sıvıyı oku. Aynı hacimde su ve yağdaki kaldırma oklarını karşılaştır.",
    alt: "Çıkış ağzına kadar dolu taşırma kabında batma miktarı değişen bir cisim. Sağdaki ölçü kabı, taşan sıvıyı gösterir. Batan kısım boyalıdır. Yukarı ok, kaldırma kuvvetinin yönünü ve göreli büyüklüğünü gösterir.",
    param: { label: "Batan hacim", min: 0, max: 100, step: 25, init: 50, unit: " %" },
    steps: displacementMedia.map(({ name }) => name),
    draw: (percent, step) => {
      const { name, relativeDensity, tone } = displacementMedia[step];
      const fraction = percent / 100;
      const surface = 2.5;
      const blockHeight = 1.5;
      const submergedHeight = blockHeight * fraction;
      const bottom = surface - submergedHeight;
      const overflow = displacementVolume * fraction;
      const forceLength = 1.35 * relativeDensity * fraction;
      return {
        els: [
          rect(0, 0, 3.4, surface, tone),
          tank(0, 0, 3.4, surface),
          seg(v(3.4, surface), v(4.16, surface - 0.16)),
          tank(4.2, 0, 1.7, 1.6),
          ...(fraction > 0 ? [rect(4.2, 0, 1.7, 1.6 * fraction, tone)] : []),
          rect(0.8, bottom, 1.3, blockHeight, "ink"),
          ...(fraction > 0 ? [
            rect(0.8, bottom, 1.3, submergedHeight, "a"),
            ...force(v(2.45, surface - submergedHeight / 2), v(0, forceLength), "Fₖ", "c", "e"),
          ] : []),
          seg(v(0, surface), v(3.4, surface), { tone, thin: true }),
          txt(v(5.05, -0.48), "Taşan sıvı", "s", { small: true }),
        ],
        readout: [
          `${name}. Batan hacim ${fmt(overflow)} L, taşan hacim ${fmt(overflow)} L.`,
          fraction > 0 ? "Kaldırma kuvveti yukarı yönlü. Ok uzunluğu, sıvı yoğunluğuna ve batan hacme bağlı." : "Cisim sıvıya girmedi. Sıvının uyguladığı kaldırma kuvveti sıfır.",
          "Aynı batan hacim sıfırdan büyükse suyun kaldırma oku daha uzundur.",
        ],
      };
    },
  },
  "Serbest yüzmede önce Fk=G yaz": {
    caption:
      "Serbest yüzen homojen cisimde batan oran V_b/V = ρ_cisim/ρ_sıvı. Cisimle sıvının özkütleleri eşit olduğunda cisim bütünüyle sıvı içinde askıda kalabilir.",
    alt: "Su yüzeyinde yüzen blok; suyun altında kalan kısmı boyalı, oran sürgüyle değişiyor.",
    param: { label: "Cisim yoğunluğu (kg/m³)", min: 100, max: 1000, step: 50, init: 600 },
    draw: (rho) => {
      const frac = rho / 1000;
      const H = 2;
      const surface = 3;
      const bottom = surface - frac * H;
      return {
        els: [
          ...water(0, 0, 6, surface),
          tank(0, 0, 6, surface + 0.6),
          rect(2, bottom, 2, H, "ink"),
          poly([v(2, bottom), v(4, bottom), v(4, surface), v(2, surface)], { fill: "a", tone: "a", thin: true }),
          seg(v(0, surface), v(6, surface), { tone: "b" }),
        ],
        readout: [`V_b/V = ${rho}/1000 = ${fmt(frac, 2)}`],
      };
    },
  },
  "Askıda kalma ile dibe oturmayı ayır": {
    caption:
      "Üç cisim: yoğunluğu sudan küçük olan yüzer, eşit olan askıda kalır, büyük olan dibe oturur. Dipteki cisimde zemin de N kuvveti uygular: N + Fk = G.",
    alt: "Su dolu kapta üç blok: yüzeyde kısmen batık, ortada tamamen batık askıda ve dipte oturan; dipteki bloğa yukarı N oku.",
    draw: () => ({
      els: [
        ...water(0, 0, 9, 4),
        tank(0, 0, 9, 4),
        rect(0.8, 3.3, 1.6, 1.2, "ink"),
        rect(3.7, 1.6, 1.6, 1.2, "ink"),
        rect(6.6, 0, 1.6, 1.2, "ink"),
        txt(v(1.6, -0.5), "ρ < ρ_su: yüzer", "c", { small: true }),
        txt(v(4.5, -0.5), "ρ = ρ_su: askıda", "c", { small: true }),
        txt(v(7.4, -0.5), "ρ > ρ_su: dipte", "c", { small: true }),
        ...force(v(7.4, 0.6), v(0, 1.4), "N + Fk", "a", "e"),
      ],
    }),
  },
  "Dinamometre gerçek gerilmeyi okur": {
    caption:
      "Havada 20 N gelen cisim suya tamamen batırıldığında 8 N kaldırma görür; dinamometre T = G − Fk = 12 N gösterir. Ağırlık ve kütle değişmemiştir.",
    alt: "Dinamometreye asılı ve su içinde tamamen batık blok; bloğa aşağı 20 N ağırlık, yukarı 8 N kaldırma ve yukarı 12 N ip gerilmesi okları.",
    draw: () => ({
      els: [
        ...water(0, 0, 5, 3.5),
        tank(0, 0, 5, 3.5),
        seg(v(2.5, 6), v(2.5, 2.2)),
        rect(2.2, 5.4, 0.6, 1.2, "c"),
        txt(v(2.8, 6), "12 N", "e", { small: true, tone: "c" }),
        rect(1.8, 1, 1.4, 1.2, "ink"),
        ...force(v(2.1, 1.6), v(0, -1.5), "G = 20 N", "warn", "w"),
        ...force(v(2.9, 1.6), v(0, 0.9), "Fk = 8 N", "a", "e"),
      ],
      readout: ["T = 20 − 8 = 12 N"],
    }),
  },
  "Tam batık cismin derinliğini değiştirmek": {
    caption:
      "Aynı bloğu daha derine indir: üst ve alt basınçlar birlikte artar, fark ve batık hacim aynı kalır. Kaldırma kuvveti derinlikten bağımsızdır.",
    alt: "Su dolu kapta iki farklı derinlikte aynı blok; ikisinin üzerinde de aynı uzunlukta kaldırma oku.",
    draw: () => ({
      els: [
        ...water(0, 0, 6, 6),
        tank(0, 0, 6, 6),
        rect(0.8, 3.2, 1.4, 1.2, "ink"),
        rect(3.8, 0.6, 1.4, 1.2, "ink"),
        ...force(v(1.5, 4.4), v(0, 0.9), "Fk", "a", "e"),
        ...force(v(4.5, 1.8), v(0, 0.9), "Fk (aynı)", "a", "e"),
      ],
    }),
  },
};

const elektrik: Record<string, FigureDef> = {
  ...ohmSlopeFigure,
  ...ohmFixedResistanceFigures,
  ...threeSeriesMeasurementFigures,
  ...rheostatPathFigures,
  ...threeParallelMeasurementFigures,
  ...sourceEnergyFigures,
  ...cellChargeDirectionFigures,
  ...cellCapacityFigures,
  ...internalSourceFigures,
  ...seriesCellPolarityFigures,
  ...parallelSourceSharingFigures,
  ...parallelCellRuntimeFigures,
  ...electricalEnergyTimeFigures,
  ...applianceEnergyFigures,
  ...lampBrightnessFigures,
  ...electricalProtectionFigures,
  [meterConnectionsTitle]: {
    caption: "Aletin uçlarını takip et. Ayrı ölçü kolu paralel, tek akım yolu üzerinde duran alet seridir.",
    alt: "8 volt kaynak ve 4 ohm direnç. Başlangıçta ampermetre ana kolda, voltmetre direncin iki ucunda. Dört karşılaştırma adımı aletleri ayrı ayrı seri veya paralel bağlar. Seçili durum çizimin altında yazıyor.",
    steps: meterConnections.map(({ label }) => label),
    draw: (_, step) => {
      const { label, inSeries, across, current, note } = meterConnections[step];
      const left = v(1.5, 3), right = v(4.5, 3);
      return {
        els: [
          ...battery(v(6, 0), v(0, 0), `${meterSupplyVolts} V`),
          seg(v(0, 0), v(0, 3)), seg(v(0, 3), left),
          ...resistor(left, right, `${meterResistanceOhms} Ω`),
          seg(right, v(6, 3)),
          ...(across ? [
            seg(left, v(1.5, 5)),
            seg(v(1.5, 5), v(2.68, 5)), ...meter(v(3, 5), across, across === "A" ? "a" : "c"),
            seg(v(3.32, 5), v(4.5, 5)), seg(v(4.5, 5), right),
            pt(left, undefined, "n"), pt(right, undefined, "n"),
          ] : []),
          ...(inSeries ? [
            seg(v(6, 3), v(6, 1.82)), ...meter(v(6, 1.5), inSeries, inSeries === "A" ? "a" : "c"),
            seg(v(6, 1.18), v(6, 0)),
          ] : [seg(v(6, 3), v(6, 0))]),
          ...(current ? [vec(v(-0.45, 1), v(-0.45, 2.4), { tone: "b", bold: true })] : []),
        ],
        readout: [label, note],
      };
    },
  },
  "Akım oku ile elektron oku ters olabilir": {
    caption:
      "Dış devrede konvansiyonel akım pilin + ucundan − ucuna doğru akar; elektronlar ters yönde sürüklenir. İkisi aynı yük akışının iki ayrı tarifidir.",
    alt: "Pil ve dirençten oluşan kapalı devre; dış tarafta saat yönünde akım okları, içte ters yönde elektron okları.",
    draw: () => ({
      els: [
        ...battery(v(0, 0), v(0, 3), "ε"),
        seg(v(0, 3), v(5, 3)),
        ...resistor(v(5, 3), v(5, 0), "R"),
        seg(v(5, 0), v(0, 0)),
        vec(v(1.8, 3.4), v(3.2, 3.4), { tone: "a", bold: true }),
        txt(v(2.5, 3.6), "akım I", "n", { small: true, tone: "a" }),
        vec(v(3.2, 2.6), v(1.8, 2.6), { tone: "b", bold: true }),
        txt(v(2.5, 2.3), "elektron", "s", { small: true, tone: "b" }),
      ],
    }),
  },
  "Ohm yasası bir elemanın koşullu davranışıdır": {
    caption:
      "Ohmik dirençte V = IR: V–I grafiği orijinden geçen doğrudur ve eğimi R'dir. R'yi değiştir; aynı akımda daha büyük direnç daha büyük gerilim ister.",
    alt: "Gerilim–akım grafiğinde orijinden geçen doğru; eğimi sürgüyle seçilen R; I = 2 A noktası işaretli.",
    param: { label: "R (Ω)", min: 1, max: 6, step: 0.5, init: 3 },
    draw: (R) => {
      const k = 0.4;
      return {
        els: [
          vec(v(0, 0), v(4.4, 0), { tone: "muted", thin: true }),
          vec(v(0, 0), v(0, 6), { tone: "muted", thin: true }),
          txt(v(4.4, 0), "I (A)", "se", { small: true, tone: "muted" }),
          txt(v(0, 6), "V (V)", "w", { small: true, tone: "muted" }),
          poly([v(0, 0), v(Math.min(4, 14 / R), Math.min(4, 14 / R) * R * k)], { open: true, bold: true, tone: "b" }),
          pt(v(2, 2 * R * k), `I = 2 A, V = ${fmt(2 * R)} V`, "nw", "a"),
        ],
        readout: [`Eğim = R = ${fmt(R)} Ω · V = ${fmt(R)}·2 = ${fmt(2 * R)} V`],
      };
    },
  },
  ...wireResistanceFigures,
  [seriesCircuitTitle]: seriesCircuitFigure,
  "Paralel bağda aynı iki düğüm, farklı kol akımları": {
    caption:
      "12 V kaynağa paralel 3 Ω ve 6 Ω: iki kolun gerilimi de 12 V. Kol akımları 4 A ve 2 A, ana akım 6 A, eşdeğer direnç 2 Ω (en küçük koldan da küçük).",
    alt: "Pil ve iki paralel kol: üst kolda 3 ohm ve 4 A, alt kolda 6 ohm ve 2 A; ana kolda 6 A.",
    draw: () => ({
      els: [
        ...battery(v(0, 0), v(0, 3), "12 V"),
        // Left node: battery + side joins both branches at x = 2 (y = 2…4).
        // The return wire runs along y = 0 from the right node only.
        seg(v(0, 3), v(2, 3)),
        seg(v(2, 3), v(2, 4)),
        ...resistor(v(2, 4), v(6, 4), "3 Ω · 4 A", "a"),
        ...resistor(v(2, 2), v(6, 2), "6 Ω · 2 A", "b"),
        seg(v(6, 4), v(6, 0)),
        seg(v(6, 0), v(0, 0)),
        seg(v(2, 2), v(2, 3)),
        pt(v(2, 3), undefined, "n"),
        pt(v(6, 2), undefined, "n"),
        vec(v(0.4, 3.4), v(1.6, 3.4), { tone: "c", bold: true }),
        txt(v(1, 3.6), "6 A", "n", { small: true, tone: "c" }),
      ],
      readout: ["I₁ = 12/3 = 4 A, I₂ = 12/6 = 2 A, ana akım 6 A", "1/R = 1/3 + 1/6 → R = 2 Ω"],
    }),
  },
};

export const physicsFiguresFluidsCircuits: Record<string, Record<string, FigureDef>> = {
  basinc,
  "sivilarin-kaldirma-kuvveti": kaldirma,
  "elektrik-akimi": { ...elektrik, ...chargeThroughSectionFigures, ...reservoirPotentialFigures, ...circuitSymbolFigures, ...shortCircuitFigures },
};
