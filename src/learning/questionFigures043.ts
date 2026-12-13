import { cellCards } from "./cellQuestionFigures";
import { areaSetCards } from "./areaSetFigures";
import { ottomanCampaignQuestionFigures } from "./ottomanCampaignQuestionFigures";
import { portActivitySource, portEvidenceFigures, portEvidenceQuestion } from "./ottomanPortEvidence";
import { fleetAndArmyFigures, fleetAndArmyQuestion, fleetAndArmySource } from "./ottomanFleetAndArmyEvidence";
import { ottomanOfficeQuestionFigures } from "./ottomanOfficeQuestionFigures";
import { ottomanCentreQuestionFigures } from "./ottomanCentreQuestionFigures";
import { ottomanUrbanQuestionFigures, ottomanUrbanQuestionId } from "./ottomanUrbanQuestionFigures";
import { ottomanHierarchyQuestionFigures, ottomanHierarchyQuestionId } from "./ottomanHierarchyQuestionFigures";
import {
  ottomanCavalryQuestionFigures, ottomanCavalryQuestionId,
  ottomanSharedCluesQuestionFigures, ottomanSharedCluesQuestionId,
} from "./ottomanCavalryQuestionFigures";
import { rumeliContinuityFigures, rumeliContinuityQuestion, rumeliContinuitySource } from "./rumeliSettlementContinuity";
import { frontierEvidenceFigures, frontierEvidenceQuestion, frontierEvidenceSource } from "./frontierCoalitionEvidence";
import { ottomanStraitMapFigures, ottomanStraitMapQuestion } from "./ottomanStraitMap";
import { settlementEvidenceFigures, settlementEvidenceQuestion, settlementPolicySource } from "./settlementEvidence";
import { earthCompassQuestionFigures, earthCompassQuestionId } from "./earthCompassQuestion";
import { solenoidDensityQuestion } from "./solenoidDensity";
import { solenoidDensityQuestionFigures } from "./solenoidDensityQuestionFigures";
import { straightWireDirectionFigures, straightWireDirectionQuestion, straightWireRatioFigures, straightWireRatioQuestion, straightWireStrengthFigures, straightWireStrengthQuestion } from "./straightWireQuestionFigures";
import { barFieldDirectionFigures, barFieldDirectionQuestion, compassDirectionFigures, compassDirectionQuestion } from "./magnetDirectionQuestionFigures";
import { facingPolesFigures, facingPolesQuestion, unknownMagnetismFigures, unknownMagnetismQuestion } from "./magnetObservationsFigures";
import { northNoonFigures, northNoonQuestionId, polarNoonFigures, polarNoonQuestionId } from "./solarNoonCompanionFigures";
import { glucoseQuestionFigures, membraneConcentrationSource, oxygenQuestionFigures, sodiumQuestionFigures } from "./membraneConcentrationQuestionFigures";
import { readingCapacityQuestionFigures, readingLineQuestionFigures, turkishInfographicSource, turkishReadingDataSource } from "./turkishReadingDataQuestionFigures";
import { vesicleTransportQuestionFigures, vesicleTransportQuestionId, vesicleTransportSource } from "./vesicleTransportQuestionFigures";
import { plantPlasmolysisQuestionFigures, plantPlasmolysisQuestionId, ogmCellTransportQuestionPage } from "./plantPlasmolysisQuestionFigures";
import { balancedGraphsFigures, balancedGraphsQuestion, balancedGraphsSource } from "./balancedGraphsQuestion";
import { polysomeQuestionFigures, polysomeQuestionId, polysomeQuestionSnapshot } from "./polysomeQuestion";
import { rootTypeQuestionFigures, rootTypeQuestionId } from "./rootTypeQuestion";
import { torqueBeamQuestionFigures, torqueBeamQuestionSnapshot, torqueBeamSourceUrl } from "./torqueBeamQuestion";
import { inertElectrodeQuestionFigures, inertElectrodeQuestionId } from "./inertElectrodeQuestionFigures";
import { populationNotchFigures, populationNotchQuestionId } from "./populationNotchFigures";
import { sarcomereQuestionFigures, sarcomereQuestionSnapshot } from "./sarcomerePassageEvidence";
import { starlingQuestionBindings } from "./starlingQuestionFigures";
import { spinalRootQuestionFigures, spinalRootQuestionId } from "./spinalRootQuestionFigures";
import { forge1113FigureCards } from "./forge1113QuestionBank";
import { identityHash, type HelpQuestion } from "../domain/questionHelpModel";
import type { Question } from "../domain/model";
import type { SourceMathNode, SourceQuestionFigureSpec } from "./SourceQuestionFigure";
import { nitrogenQuestionFigures, nitrogenQuestionId, phaseQuestionFigures, phaseQuestionId } from "./photosynthesisQuestionFigures";
import { parallelogramAreaCardFigures, parallelogramAreaCardId } from "./parallelogramAreas";
import { solarNoonFigures, solarNoonQuestionId } from "./solarNoonQuestion340";
import { molarMassQuestionFigures } from "./molarMassQuestion341";
import { northSlopeFigures, northSlopeQuestionId, summerRainFigures, summerRainQuestionId } from "./climateQuestionFigures";
import { cornerDerivativeFigures, cornerDerivativeQuestionId } from "./cornerDerivativeQuestion";
import { rightTriangleQuestionFigures, schematicTriangleOption } from "./rightTriangleQuestionFigures";
import { symmetricDistanceFigures, twoPositionDistanceFigures } from "./absoluteValueQuestionFigures";
import { forceAccelerationFigures, forceAccelerationQuestion } from "./forceAccelerationPractice";
import { forceVelocityFigureData, forceVelocityQuestion } from "./forceVelocityOptions048";
import { greenWavePracticeSource, greenWaveTimingFigures, greenWaveTimingQuestion } from "./greenWaveTimingQuestion";
import { speedTableFigureData, speedTableQuestion } from "./speedTableQuestion";
import { cardSumFigureData, cardSumQuestion } from "./cardSumProbability";
import { freezingQuestionFigures, freezingQuestionId } from "./freezingQuestionFigures";
import { carrierQuestionId } from "./carrierQuestionFigures";
import { springSpeedQuestionFigures, springSpeedQuestionId } from "./springSpeedQuestionFigures";
import { reactionPathQuestionFigures, reactionPathQuestionId } from "./reactionPathQuestionFigures";
import { signedWorkFigures, signedWorkQuestionId } from "./signedWork055";
import { springWorkFigures, springWorkQuestionId } from "./springWork057";
import { translationQuestionFigures, translationQuestionId } from "./translationQuestion069";
import { groundingQuestionFigures, groundingQuestionId } from "./groundingQuestion074";
import { wireDiameterQuestionFigures, wireDiameterQuestionId } from "./wireResistance076Question";
import { ohmGraphQuestionFigures, ohmGraphQuestionId } from "./ohmGraphQuestion078";
import { solidPressureQuestionFigures, solidPressureQuestionId } from "./solidPressureQuestion079";
import { equalDepthQuestionFigures, equalDepthQuestionId } from "./hydrostaticQuestion080";
import { pistonQuestionFigures, pistonQuestionId } from "./pascalQuestion081";
import { bottomForceQuestionFigures, bottomForceQuestionId } from "./bottomForceQuestion082";
import { manometerQuestionFigures, manometerQuestionId } from "./manometerQuestion084";
import { barometerQuestionFigures, barometerQuestionId } from "./barometerQuestion086";
import { rigidGasQuestionFigures, rigidGasQuestionId } from "./rigidGasQuestion087";
import { bernoulliChannelQuestionFigures, bernoulliChannelQuestionId } from "./bernoulliChannelQuestion091";
import { archimedesQuestionFigures, archimedesQuestionId } from "./archimedesQuestion095";
import { buoyancyFloatingQuestionFigures, buoyancyFloatingQuestionId } from "./buoyancyFloatingQuestion097";
import { airBuoyancyQuestion, airBuoyancyQuestionFigures } from "./airBuoyancyQuestion098";
import { dividedFloatsFigures, dividedFloatsQuestion } from "./buoyancyDividedFloatsQuestion";
import { overflowComparisonFigures, overflowComparisonQuestion } from "./buoyancyOverflowWeightQuestion";
import { lewisChoiceFigures, lewisChoiceQuestion } from "./chemicalLewisChoices";
import { seriesCircuitBookletUrl, seriesCircuitChoiceFigures, seriesCircuitChoiceQuestion } from "./seriesCircuitChoices";
import { carbonDioxideCardFigures, nitrogenMonoxideCardFigures } from "./lewisOriginalCardFigures";
import { springPulseQuestion, springPulseQuestionFigures } from "./springPulseQuestion107";
import { waveDirectionsFigures, waveDirectionsQuestion } from "./waveDirectionsQuestion118";
import { wavePositionQuestionFigures, waveTimeQuestionFigures } from "./waveAxisQuestionFigures";
import { springOverlapQuestion, springOverlapQuestionFigures } from "./springOverlapQuestion128";
import { waterPassageFigures, waterPassageSnapshot } from "./waterPassageEvidence";
import { waterReflectionQuestion, waterReflectionQuestionFigures } from "./waterReflectionQuestion136";
import { doubleMirrorReturnQuestion, doubleMirrorReturnFigures } from "./doubleMirrorReturnQuestion";
import { springDensityQuestion, springDensityQuestionFigures } from "./springDensityQuestion124";
import { observerShadowQuestionFigures, overlappingShadowQuestionFigures, pointShadowQuestionFigures, separatedShadowQuestionFigures } from "./shadowQuestionFigures";
import {
  inverseTranslationFigures,
  inverseTranslationQuestion,
  ogmGridTranslationExamples,
  triangleTranslationFigures,
  triangleTranslationQuestion,
} from "./ogmTranslationPractice071";

const crossingQuestionId = "tyt-geo-acilar-kaynak-pekitirme-032-source-001-no-parallel";
const givenAngle = 64;
const adjacentAngle = 180 - givenAngle;
const center = [120, 86] as const;
type MarkedAngle = {
  start: number;
  degrees: number;
  label?: string;
  anchor?: "start" | "middle" | "end";
  labelLower?: number;
};

function point(degrees: number, radius: number): readonly [number, number] {
  const radians = (degrees * Math.PI) / 180;
  return [center[0] + radius * Math.cos(radians), center[1] - radius * Math.sin(radians)];
}

function crossing(
  title: string,
  alt: string,
  marked: readonly MarkedAngle[],
): SourceQuestionFigureSpec {
  return {
    kind: "geometry",
    title,
    alt,
    caption: null,
    viewBox: [0, 0, 240, 172],
    segments: [
      { from: point(0, 100), to: point(180, 100) },
      { from: point(givenAngle, 80), to: point(180 + givenAngle, 80) },
    ],
    arcs: marked.map(({ start, degrees }) => ({ center, radius: 29, start, degrees })),
    labels: marked.flatMap(({ start, degrees, label, anchor, labelLower }) => {
      if (!label) return [];
      const [x, y] = point(start + degrees / 2, 57);
      return [{ at: [x, y + (labelLower ?? 0)], text: label, anchor }];
    }),
  };
}

const given: MarkedAngle = { start: 0, degrees: givenAngle, label: `${givenAngle}°`, anchor: "start" };
const adjacent: MarkedAngle = { start: givenAngle, degrees: adjacentAngle, anchor: "middle" };
const opposite: MarkedAngle = { start: 180, degrees: givenAngle, anchor: "end", labelLower: 12 };
const solvedAdjacent = { ...adjacent, label: `${adjacentAngle}°` };
const solvedOpposite = { ...opposite, label: `${180 - adjacentAngle}°` };

const crossingFigures = {
  figure: crossing(
    "Verilen kesişim",
    "İki doğru kesişiyor. Sağ yatay kol ile sağ üstteki eğik kol arasındaki açı 64°. Diğer kesişimin ölçüsü verilmemiş.",
    [given],
  ),
  hintFigure: crossing(
    "Ortak kolu bul",
    "64° bölgesi ile sol üstteki komşu bölge sağ üst eğik kolu paylaşır. Dış kollar aynı yatay doğru üzerindedir.",
    [given, adjacent],
  ),
  stepFigures: [
    crossing("Komşu açıyı hesapla", "Üstteki doğrusal çift 64° ve 116°.", [given, solvedAdjacent]),
    crossing("Sonraki doğrusal çifti bul", "116° bölgesi ile sol alttaki bölge sol yatay kolu paylaşır. Dış kollar eğik doğru üzerindedir.", [solvedAdjacent, opposite]),
    crossing("Ters açıyı hesapla", "Sağ üst ve sol alt ters bölgeler 64°. Sol üst komşu bölge 116°.", [given, solvedAdjacent, solvedOpposite]),
  ],
};

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Segment = NonNullable<Geometry["segments"]>[number];

const legAB = 7;
const legAC = 24;
const triangleScale = 6;
const triangleA = [120, 133] as const;
const triangleB = [triangleA[0], triangleA[1] - legAB * triangleScale] as const;
const triangleC = [triangleA[0] + legAC * triangleScale, triangleA[1]] as const;
const angleMarkSize = 11;
const angleMarkCorner = [triangleA[0] + angleMarkSize, triangleA[1] - angleMarkSize] as const;
const triangleSegments = [
  { from: triangleA, to: triangleB },
  { from: triangleA, to: triangleC },
  { from: triangleB, to: triangleC },
] as const;

const rightTriangle: Geometry = {
  kind: "geometry",
  title: "ABC dik üçgeni",
  alt: `Dik açı A köşesinde. AB ${legAB} cm, AC ${legAC} cm. BC uzunluğu soruluyor.`,
  caption: null,
  viewBox: [-12, 0, 380, 230],
  segments: [
    ...triangleSegments,
    { from: [triangleA[0], angleMarkCorner[1]], to: angleMarkCorner },
    { from: angleMarkCorner, to: [angleMarkCorner[0], triangleA[1]] },
  ],
  labels: [
    { at: [100, 175], text: "A", anchor: "middle" },
    { at: [120, 65], text: "B", anchor: "middle" },
    { at: [305, 154], text: "C", anchor: "middle" },
    { at: [108, 121], text: `${legAB} cm`, anchor: "end" },
    { at: [216, 193], text: `${legAC} cm`, anchor: "middle" },
  ],
};

const triangleText = (text: string): SourceMathNode => ({ kind: "text", text });
const square = (value: string): SourceMathNode => ({ kind: "power", base: triangleText(value), exponent: triangleText("2") });
const abSquared = legAB ** 2;
const acSquared = legAC ** 2;
const hypotenuseSquared = abSquared + acSquared;
const rightTriangleFigures = {
  figure: rightTriangle,
  hintFigure: {
    ...rightTriangle,
    title: "Dik açının karşısındaki kenarı bul",
    alt: "A köşesindeki dik açıya değmeyen BC kenarı vurgulanıyor.",
    segments: rightTriangle.segments?.map((side, index) => ({ ...side, emphasis: index === 2 })),
  },
  stepFigures: [
    {
      kind: "math",
      title: "Dik kenarların karelerini topla",
      alt: `Santimetre cinsinden BC’nin karesi, ${legAB}’nin karesi ile ${legAC}’ün karesinin toplamıdır.`,
      expression: { kind: "row", items: [square("BC"), triangleText(" = "), square(String(legAB)), triangleText(" + "), square(String(legAC))] },
    },
    {
      kind: "math",
      title: "Karelerin toplamını hesapla",
      alt: `${abSquared} ile ${acSquared} toplamı ${hypotenuseSquared} santimetrekaredir.`,
      expression: triangleText(`${abSquared} + ${acSquared} = ${hypotenuseSquared} cm²`),
    },
    {
      kind: "math",
      title: "Pozitif karekökü al",
      alt: `BC, ${hypotenuseSquared}’in pozitif kareköküdür. Sonuç ${Math.sqrt(hypotenuseSquared)} santimetre.`,
      expression: { kind: "row", items: [triangleText("BC = "), { kind: "root", value: triangleText(String(hypotenuseSquared)) }, triangleText(` = ${Math.sqrt(hypotenuseSquared)} cm`)] },
    },
  ],
} satisfies { figure: Geometry; hintFigure: Geometry; stepFigures: SourceQuestionFigureSpec[] };

function horizontalArrow(start: number, end: number, y: number, emphasis = false): Segment[] {
  const head = end - Math.sign(end - start) * 7;
  return [
    { from: [start, y], to: [end, y], emphasis },
    { from: [head, y - 5], to: [end, y], emphasis },
    { from: [head, y + 5], to: [end, y], emphasis },
  ];
}

const mass = 2;
const rightForce = 10;
const leftForce = 4;
const net = rightForce - leftForce;
const acceleration = net / mass;
const appliedForces = [
  ...horizontalArrow(88, 88 - 8 * leftForce, 60),
  ...horizontalArrow(152, 152 + 8 * rightForce, 60),
];
const forceLabels: Geometry["labels"] = [
  { at: [53, 37], text: `${leftForce} N`, anchor: "middle" },
  { at: [190, 37], text: `${rightForce} N`, anchor: "middle" },
];

function forceDiagram(
  title: string,
  alt: string,
  arrows: readonly Segment[],
  labels: Geometry["labels"] = [],
): Geometry {
  return {
    kind: "geometry",
    title,
    alt,
    caption: null,
    viewBox: [0, -12, 258, 165],
    segments: [
      { from: [88, 41], to: [152, 41] },
      { from: [152, 41], to: [152, 82] },
      { from: [152, 82], to: [88, 82] },
      { from: [88, 82], to: [88, 41] },
      ...arrows,
    ],
    labels: [{ at: [120, 136], text: `${mass} kg`, anchor: "middle" }, ...labels],
  };
}

const forceFigures = {
  figure: forceDiagram("Cisme etki eden kuvvetler", `Kütle ${mass} kg. Aynı yatay doğrultuda ${leftForce} N sola, ${rightForce} N sağa uygulanıyor.`, appliedForces, forceLabels),
  hintFigure: forceDiagram("Sağı pozitif seç", `Sol kuvvet −${leftForce} N. Sağ kuvvet +${rightForce} N. İki kuvveti işaretleriyle topla.`, appliedForces, [
    { at: [53, 37], text: `−${leftForce} N`, anchor: "middle" },
    { at: [194, 37], text: `+${rightForce} N`, anchor: "middle" },
  ]),
  stepFigures: [
    forceDiagram("Bileşke kuvvet", `+${rightForce}−${leftForce}=+${net} N. Tek ok, bileşke kuvvetin sağa doğru olduğunu gösterir.`, horizontalArrow(152, 152 + 8 * net, 60, true), [
      { at: [192, 37], text: `+${net} N`, anchor: "middle" },
    ]),
    {
      kind: "math",
      title: "Bileşkeyi kütleye böl",
      alt: `Artı ${net} newtonu ${mass} kilograma böl. İvme saniye karede ${acceleration} metre ve sağa doğru.`,
      expression: { kind: "row", items: [
        { kind: "text", text: "a =" },
        { kind: "fraction", numerator: { kind: "text", text: `+${net} N` }, denominator: { kind: "text", text: `${mass} kg` } },
        { kind: "text", text: `= +${acceleration} m/s²` },
      ] },
    } satisfies SourceQuestionFigureSpec,
  ],
};

type FigureBinding = {
  stemRevision: string;
  helpRevision: string;
  shortLabel?: string;
  title: string;
  pageLabel: string;
  itemLabel: string;
  publicUrl?: string;
  figures: {
    figure?: SourceQuestionFigureSpec;
    optionFigures?: readonly SourceQuestionFigureSpec[];
    hintFigure: SourceQuestionFigureSpec;
    stepFigures: readonly SourceQuestionFigureSpec[];
  };
};

type QuestionForFigures = Omit<HelpQuestion, "options" | "explanation"> & {
  options: readonly string[];
  explanation?: string;
};

function stemRevision(question: QuestionForFigures) {
  return identityHash(JSON.stringify([
    question.id,
    question.passage ?? null,
    question.prompt,
    question.options,
    question.answer,
  ]));
}

function helpRevision(question: QuestionForFigures, g: NonNullable<QuestionForFigures["guidance"]>) {
  return identityHash(JSON.stringify([
    question.hint,
    question.explanation,
    g.knowledge,
    g.strategy,
    g.steps,
    g.optionReasons,
    g.commonError,
    g.check,
  ]));
}

const graphQuestion = {
  id: forceAccelerationQuestion.id,
  prompt: forceAccelerationQuestion.prompt.tr,
  options: forceAccelerationQuestion.options.map((option) => option.tr),
  answer: forceAccelerationQuestion.answer,
  hint: forceAccelerationQuestion.hint.tr,
  explanation: forceAccelerationQuestion.explanation.tr,
  guidance: forceAccelerationQuestion.guidance,
};
const velocityQuestion = {
  id: forceVelocityQuestion.id,
  prompt: forceVelocityQuestion.prompt.tr,
  options: forceVelocityQuestion.options.map((option) => option.tr),
  answer: forceVelocityQuestion.answer,
  hint: forceVelocityQuestion.hint.tr,
  explanation: forceVelocityQuestion.explanation.tr,
  guidance: forceVelocityQuestion.guidance,
};

const balanceQuestion = {
  id: balancedGraphsQuestion.id,
  prompt: balancedGraphsQuestion.prompt.tr,
  options: balancedGraphsQuestion.options.map(option => option.tr),
  answer: balancedGraphsQuestion.answer,
  hint: balancedGraphsQuestion.hint.tr,
  explanation: balancedGraphsQuestion.explanation.tr,
  guidance: balancedGraphsQuestion.guidance,
};

const greenWaveQuestion = {
  id: greenWaveTimingQuestion.id,
  prompt: greenWaveTimingQuestion.prompt.tr,
  options: greenWaveTimingQuestion.options.map(option => option.tr),
  answer: greenWaveTimingQuestion.answer,
  hint: greenWaveTimingQuestion.hint.tr,
  explanation: greenWaveTimingQuestion.explanation.tr,
  guidance: greenWaveTimingQuestion.guidance,
};

const travelSpeedQuestion = {
  id: speedTableQuestion.id,
  prompt: speedTableQuestion.prompt.tr,
  options: speedTableQuestion.options.map((option) => option.tr),
  answer: speedTableQuestion.answer,
  hint: speedTableQuestion.hint.tr,
  explanation: speedTableQuestion.explanation.tr,
  guidance: speedTableQuestion.guidance,
};
const cardPairQuestion = {
  id: cardSumQuestion.id,
  prompt: cardSumQuestion.prompt.tr,
  options: cardSumQuestion.options.map(({ tr }) => tr),
  answer: cardSumQuestion.answer,
  hint: cardSumQuestion.hint.tr,
  explanation: cardSumQuestion.explanation.tr,
  guidance: cardSumQuestion.guidance,
};
const balloonQuestion = {
  id: airBuoyancyQuestion.id,
  prompt: airBuoyancyQuestion.prompt.tr,
  options: airBuoyancyQuestion.options.map((option) => option.tr),
  answer: airBuoyancyQuestion.answer,
  hint: airBuoyancyQuestion.hint.tr,
  explanation: airBuoyancyQuestion.explanation.tr,
  guidance: airBuoyancyQuestion.guidance,
};
const floatsQuestion = {
  id: dividedFloatsQuestion.id,
  prompt: dividedFloatsQuestion.prompt.tr,
  options: dividedFloatsQuestion.options.map(({ tr }) => tr),
  answer: dividedFloatsQuestion.answer,
  hint: dividedFloatsQuestion.hint.tr,
  explanation: dividedFloatsQuestion.explanation.tr,
  guidance: dividedFloatsQuestion.guidance,
};
const overflowQuestion = {
  id: overflowComparisonQuestion.id,
  prompt: overflowComparisonQuestion.prompt.tr,
  options: overflowComparisonQuestion.options.map(({ tr }) => tr),
  answer: overflowComparisonQuestion.answer,
  hint: overflowComparisonQuestion.hint.tr,
  explanation: overflowComparisonQuestion.explanation.tr,
  guidance: overflowComparisonQuestion.guidance,
};
const lewisQuestion = {
  id: lewisChoiceQuestion.id,
  prompt: lewisChoiceQuestion.prompt.tr,
  options: lewisChoiceQuestion.options.map(({ tr }) => tr),
  answer: lewisChoiceQuestion.answer,
  hint: lewisChoiceQuestion.hint.tr,
  explanation: lewisChoiceQuestion.explanation.tr,
  guidance: lewisChoiceQuestion.guidance,
};
const seriesCircuitQuestion = {
  id: seriesCircuitChoiceQuestion.id,
  prompt: seriesCircuitChoiceQuestion.prompt.tr,
  options: seriesCircuitChoiceQuestion.options.map(({ tr }) => tr),
  answer: seriesCircuitChoiceQuestion.answer,
  hint: seriesCircuitChoiceQuestion.hint.tr,
  explanation: seriesCircuitChoiceQuestion.explanation.tr,
  guidance: seriesCircuitChoiceQuestion.guidance,
};
const pulseQuestion = {
  id: springPulseQuestion.id,
  prompt: springPulseQuestion.prompt.tr,
  options: springPulseQuestion.options.map((option) => option.tr),
  answer: springPulseQuestion.answer,
  hint: springPulseQuestion.hint.tr,
  explanation: springPulseQuestion.explanation.tr,
  guidance: springPulseQuestion.guidance,
};
const directionsQuestion = {
  id: waveDirectionsQuestion.id,
  prompt: waveDirectionsQuestion.prompt.tr,
  options: waveDirectionsQuestion.options.map((option) => option.tr),
  answer: waveDirectionsQuestion.answer,
  hint: waveDirectionsQuestion.hint.tr,
  explanation: waveDirectionsQuestion.explanation.tr,
  guidance: waveDirectionsQuestion.guidance,
};

const overlapQuestion = {
  id: springOverlapQuestion.id,
  prompt: springOverlapQuestion.prompt.tr,
  options: springOverlapQuestion.options.map((option) => option.tr),
  answer: springOverlapQuestion.answer,
  hint: springOverlapQuestion.hint.tr,
  explanation: springOverlapQuestion.explanation.tr,
  guidance: springOverlapQuestion.guidance,
};

const fleetAndArmyQuestionView = {
  id: fleetAndArmyQuestion.id,
  prompt: fleetAndArmyQuestion.prompt.tr,
  options: fleetAndArmyQuestion.options.map((option) => option.tr),
  answer: fleetAndArmyQuestion.answer,
  hint: fleetAndArmyQuestion.hint.tr,
  explanation: fleetAndArmyQuestion.explanation.tr,
  guidance: fleetAndArmyQuestion.guidance,
};

const portEvidenceQuestionView = {
  id: portEvidenceQuestion.id,
  prompt: portEvidenceQuestion.prompt.tr,
  options: portEvidenceQuestion.options.map((option) => option.tr),
  answer: portEvidenceQuestion.answer,
  hint: portEvidenceQuestion.hint.tr,
  explanation: portEvidenceQuestion.explanation.tr,
  guidance: portEvidenceQuestion.guidance,
};

const rumeliEvidenceQuestion = {
  id: rumeliContinuityQuestion.id,
  prompt: rumeliContinuityQuestion.prompt.tr,
  options: rumeliContinuityQuestion.options.map((option) => option.tr),
  answer: rumeliContinuityQuestion.answer,
  hint: rumeliContinuityQuestion.hint.tr,
  explanation: rumeliContinuityQuestion.explanation.tr,
  guidance: rumeliContinuityQuestion.guidance,
};

const frontierQuestion = {
  id: frontierEvidenceQuestion.id,
  prompt: frontierEvidenceQuestion.prompt.tr,
  options: frontierEvidenceQuestion.options.map((option) => option.tr),
  answer: frontierEvidenceQuestion.answer,
  hint: frontierEvidenceQuestion.hint.tr,
  explanation: frontierEvidenceQuestion.explanation.tr,
  guidance: frontierEvidenceQuestion.guidance,
};

const settlementQuestion = {
  id: settlementEvidenceQuestion.id,
  prompt: settlementEvidenceQuestion.prompt.tr,
  options: settlementEvidenceQuestion.options.map((option) => option.tr),
  answer: settlementEvidenceQuestion.answer,
  hint: settlementEvidenceQuestion.hint.tr,
  explanation: settlementEvidenceQuestion.explanation.tr,
  guidance: settlementEvidenceQuestion.guidance,
};

const ottomanMapQuestion = {
  id: ottomanStraitMapQuestion.id,
  prompt: ottomanStraitMapQuestion.prompt.tr,
  options: ottomanStraitMapQuestion.options.map((option) => option.tr),
  answer: ottomanStraitMapQuestion.answer,
  hint: ottomanStraitMapQuestion.hint.tr,
  explanation: ottomanStraitMapQuestion.explanation.tr,
  guidance: ottomanStraitMapQuestion.guidance,
};

const mirrorReturnQuestion = {
  id: doubleMirrorReturnQuestion.id,
  prompt: doubleMirrorReturnQuestion.prompt.tr,
  options: doubleMirrorReturnQuestion.options.map((option) => option.tr),
  answer: doubleMirrorReturnQuestion.answer,
  hint: doubleMirrorReturnQuestion.hint.tr,
  explanation: doubleMirrorReturnQuestion.explanation.tr,
  guidance: doubleMirrorReturnQuestion.guidance,
};

const waterQuestion = {
  id: waterReflectionQuestion.id,
  prompt: waterReflectionQuestion.prompt.tr,
  options: waterReflectionQuestion.options.map((option) => option.tr),
  answer: waterReflectionQuestion.answer,
  hint: waterReflectionQuestion.hint.tr,
  explanation: waterReflectionQuestion.explanation.tr,
  guidance: waterReflectionQuestion.guidance,
};

const densityQuestion = {
  id: springDensityQuestion.id,
  prompt: springDensityQuestion.prompt.tr,
  options: springDensityQuestion.options.map((option) => option.tr),
  answer: springDensityQuestion.answer,
  hint: springDensityQuestion.hint.tr,
  explanation: springDensityQuestion.explanation.tr,
  guidance: springDensityQuestion.guidance,
};

function ogmTranslationBinding(
  source: Question,
  page: number,
  itemLabel: string,
  figures: FigureBinding["figures"],
): readonly [string, FigureBinding] {
  const question = {
    id: source.id,
    prompt: source.prompt.tr,
    options: source.options.map((option) => option.tr),
    answer: source.answer,
    hint: source.hint.tr,
    explanation: source.explanation.tr,
    guidance: source.guidance,
  };
  if (!question.guidance) throw new Error(`Missing OGM solution for ${source.id}`);
  return [source.id, {
    stemRevision: stemRevision(question),
    helpRevision: helpRevision(question, question.guidance),
    shortLabel: "OGM Materyal · uyarlanmış örnek",
    title: "Öteleme Dönüşümü",
    pageLabel: `Fiziksel ${page}. sayfa`,
    itemLabel,
    figures,
  }];
}

const rightTriangleRevisions = [
  ["06efa4b382ea05", "1bae31cdf409af"],
  ["1d5ad7a00eec5b", "13b2d40ccc4eec"],
  ["0e72fed7bbe1df", "028e078b9b857b"],
  ["037f5e4a7b412a", "18d869919a1b33"],
  ["1c0b81e78fd691", "084094651f691b"],
  ["0402e3a651e102", "1475ff94be98b1"],
  ["1098d69d515113", "1c52e6bdfe2a28"],
  ["0765b759139021", "1c2e0db946430f"],
  ["0c14bc43393f89", "000d3418ead420"],
] as const;

const rightTriangleOptionFigures = ["6, 8, 11", "7, 8, 10", "8, 15, 17", "4, 5, 6", "5, 6, 8"].map(schematicTriangleOption);

const mebiPhysicsSource = "https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf";
const bindings = new Map<string, FigureBinding>([
  ["cell-1", { stemRevision: "0ea02726e3dc20", helpRevision: "03286f5c860a4f", title: "Özgün öğretim sorusu", pageLabel: "TYT", itemLabel: "Hücre organelleri", figures: cellCards["cell-1"] }],
  ["cell-2", { stemRevision: "1c7276ef49f8e1", helpRevision: "1a3bc897e5a83a", title: "Özgün öğretim sorusu", pageLabel: "TYT", itemLabel: "Hücre organelleri", figures: cellCards["cell-2"] }],
  ["area-1", { stemRevision: "13cca649366d5a", helpRevision: "0f53e78f9f32b2", title: "Özgün öğretim sorusu", pageLabel: "TYT", itemLabel: "Üçgen ve paralelkenarda alan", figures: areaSetCards["area-1"] }],
  ["area-2", { stemRevision: "11e93ed4742dd8", helpRevision: "03b6819f70d641", title: "Özgün öğretim sorusu", pageLabel: "TYT", itemLabel: "Üçgen ve paralelkenarda alan", figures: areaSetCards["area-2"] }],
  ["area-3", { stemRevision: "0f03958ef0bb0d", helpRevision: "1954b9a94d0667", title: "Özgün öğretim sorusu", pageLabel: "TYT", itemLabel: "Üçgen ve paralelkenarda alan", figures: areaSetCards["area-3"] }],
  ["area-4", { stemRevision: "031cf35afcfeed", helpRevision: "113a22b7995a7a", title: "Özgün öğretim sorusu", pageLabel: "TYT", itemLabel: "Üçgen ve paralelkenarda alan", figures: areaSetCards["area-4"] }],
  ["area-5", { stemRevision: "16c8cd566b3db4", helpRevision: "1ba294fcfc4758", title: "Özgün öğretim sorusu", pageLabel: "TYT", itemLabel: "Üçgen ve paralelkenarda alan", figures: areaSetCards["area-5"] }],
  ["kumeler-014-5", { stemRevision: "168e1142e9cff5", helpRevision: "1f534fabec6ba1", title: "Özgün öğretim sorusu", pageLabel: "TYT", itemLabel: "Kümeler", figures: areaSetCards["kumeler-014-5"] }],
  ["kumeler-014-6", { stemRevision: "005ce278eaab07", helpRevision: "0962bd8e6c59e7", title: "Özgün öğretim sorusu", pageLabel: "TYT", itemLabel: "Kümeler", figures: areaSetCards["kumeler-014-6"] }],
  ["kumeler-014-9", { stemRevision: "134db6ac95d6e6", helpRevision: "1ca12d68135419", title: "Özgün öğretim sorusu", pageLabel: "TYT", itemLabel: "Kümeler", figures: areaSetCards["kumeler-014-9"] }],
  ["golge-yari-golge-q1", {
    stemRevision: "1158e49fe79d36",
    helpRevision: "0c3acc3cbd8ac9",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 172. sayfa, basılı 170",
    itemLabel: "Tek noktasal kaynak ve gölge boyu, özgün veriler",
    publicUrl: mebiPhysicsSource + "#page=172",
    figures: pointShadowQuestionFigures,
  }],
  ["golge-yari-golge-q4", {
    stemRevision: "0613a753b82237",
    helpRevision: "0742013add3242",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 173. sayfa, basılı 171",
    itemLabel: "İki gölgenin kısmi örtüşmesi, özgün çizgi kesiti ve veriler",
    publicUrl: mebiPhysicsSource + "#page=173",
    figures: overlappingShadowQuestionFigures,
  }],
  ["golge-yari-golge-q7", {
    stemRevision: "073479062874fc",
    helpRevision: "039f947022f93b",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 173. sayfa, basılı 171",
    itemLabel: "İki ayrı gölge aralığı, özgün çizgi kesiti ve veriler",
    publicUrl: mebiPhysicsSource + "#page=173",
    figures: separatedShadowQuestionFigures,
  }],
  ["golge-yari-golge-q8", {
    stemRevision: "1ea04df23d13de",
    helpRevision: "15a8c6e54b60e7",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 174. sayfa, basılı 172",
    itemLabel: "Kaynağın bir bölümünü gören gözlemci, özgün çizim",
    publicUrl: mebiPhysicsSource + "#page=174",
    figures: observerShadowQuestionFigures,
  }],
  ["dalgalara-giris-q3", {
    stemRevision: "155fe0d18f0fcc",
    helpRevision: "0e425408162ead",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 149. sayfa, basılı 147",
    itemLabel: "Komşu tepelerin yatay aralığı, özgün veriler",
    figures: wavePositionQuestionFigures,
  }],
  ["dalgalara-giris-q10", {
    stemRevision: "13ed798ad90b85",
    helpRevision: "0500c5b207e18c",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 150. sayfa, basılı 148",
    itemLabel: "Uzanım–zaman grafiğinde periyot ve frekans, özgün veriler",
    figures: waveTimeQuestionFigures,
  }],
  ...starlingQuestionBindings.map(({ id, stemRevision, helpRevision, figures }): [string, FigureBinding] => [
    id,
    {
      stemRevision, helpRevision, figures,
      title: "MEBİ AYT Biyoloji Konu Özetleri · Bölüm 1",
      pageLabel: "Fiziksel 87. sayfa, basılı 85",
      itemLabel: "Kılcal damarda iki basınç, özgün öğretim uygulaması",
    },
  ]),
  [summerRainQuestionId, {
    stemRevision: "1df72f68c7784e",
    helpRevision: "05fabf041ff4ef",
    title: "2018 TYT Sosyal Bilimler · iklim grafiği",
    pageLabel: "Fiziksel 17. sayfa, 8. soru",
    itemLabel: "Yağış sütunlarından mevsim toplamı, özgün veriler",
    figures: summerRainFigures,
  }],
  [northSlopeQuestionId, {
    stemRevision: "0b30a3e0ed18e1",
    helpRevision: "06c924b608d461",
    title: "TTKB 2026 · Türkiye’de iklim",
    pageLabel: "Fiziksel 113. sayfa, 9.1.13",
    itemLabel: "Rüzgâr önü ve yükselme, özgün öğretim sorusu",
    figures: northSlopeFigures,
  }],
  [parallelogramAreaCardId, {
    stemRevision: "00d8358327cbf9",
    helpRevision: "0e7d9629f18c66",
    title: "TTKB 2026 YKS Matematik kazanımları",
    pageLabel: "Fiziksel 137. sayfa · 10.5.3.1",
    itemLabel: "Paralelkenarda taban ve yükseklik, özgün öğretim sorusu",
    figures: parallelogramAreaCardFigures,
  }],
  ["f038-tyt-mat-mutlak-deger-kaynak-038-7", {
    stemRevision: "1d0bd64c4296fd",
    helpRevision: "05679149e16c7d",
    title: "TTKB 2026 YKS Matematik kazanımları",
    pageLabel: "Fiziksel 127. sayfa · 9.3.3.3",
    itemLabel: "Sayı doğrusunda iki konumun uzaklığı, özgün soru",
    figures: twoPositionDistanceFigures,
  }],
  ["f038-tyt-mat-mutlak-deger-kaynak-038-8", {
    stemRevision: "10aca4a992faf4",
    helpRevision: "073480b143b9aa",
    title: "TTKB 2026 YKS Matematik kazanımları",
    pageLabel: "Fiziksel 127. sayfa · 9.3.3.3",
    itemLabel: "Merkeze eşit uzaklıktaki iki nokta, özgün soru",
    figures: symmetricDistanceFigures,
  }],
  ...rightTriangleRevisions.map(([stemRevision, helpRevision], index): [string, FigureBinding] => [
    `f031-tyt-geo-dik-ucgen-031-${index + 2}`,
    {
      stemRevision, helpRevision, title: "MEBİ TYT Matematik Konu Özetleri",
      pageLabel: index === 7 ? "Fiziksel 130, basılı 128" : "Fiziksel 134–135, basılı 132–133",
      itemLabel: "Dik üçgen, özgün öğretim sorusu",
      figures: { ...rightTriangleQuestionFigures[index], optionFigures: index === 1 ? rightTriangleOptionFigures : undefined },
    },
  ]),
  [springSpeedQuestionId, {
    stemRevision: "0256a02372d631",
    helpRevision: "1853d0a3996ad7",
    title: "TTKB 2026 AYT Fizik · basit harmonik hareket",
    pageLabel: "Fiziksel 176. sayfa, 12.2.1.3",
    itemLabel: "İdeal yayda konuma bağlı sürat. Özgün öğretim sorusu.",
    figures: springSpeedQuestionFigures,
  }],
  [reactionPathQuestionId, {
    stemRevision: "0c16d53a9ed34f",
    helpRevision: "0289931f136472",
    title: "2026 AYT Fen Bilimleri · enerji grafiği",
    pageLabel: "Fiziksel 44. sayfa, 20. soru",
    itemLabel: "Ortak beceri enerji düzeyinden engeli okumak. Tek basamaklı grafik ve değerler özgün.",
    figures: reactionPathQuestionFigures,
  }],
  [freezingQuestionId, {
    stemRevision: "19a260d2369db5",
    helpRevision: "10d1fcb1986dc5",
    title: "2025 TYT Fen Bilimleri · donma sıcaklığı",
    pageLabel: "Fiziksel 40. sayfa, 13. soru",
    itemLabel: "Ortak beceri: tanecik derişimi. Bu soru özgün şeker ve tuz verilerini kullanır.",
    figures: freezingQuestionFigures,
  }],
  ["m1", {
    stemRevision: "0b80eb34e861ae",
    helpRevision: "1973d6e85e4c49",
    title: "MEBİ TYT Kimya Konu Özetleri",
    pageLabel: "Fiziksel 63 ve 65. sayfalar, basılı 61 ve 63",
    itemLabel: "Mol kütlesi tablosu ve mol hesabının özgün uygulaması",
    figures: molarMassQuestionFigures,
  }],
  [cornerDerivativeQuestionId, {
    stemRevision: "0cc2a348712538",
    helpRevision: "1eaf2379d0a835",
    title: "TTKB 2026 YKS Matematik kazanımları",
    pageLabel: "Fiziksel 147. sayfa · 12.5.2.2",
    itemLabel: "Köşede soldan ve sağdan türev, özgün öğretim sorusu",
    figures: cornerDerivativeFigures,
  }],
  [solarNoonQuestionId, {
    stemRevision: "1aa616daeb1dc3",
    helpRevision: "00c6c617eeb12b",
    title: "TTKB 2026 YKS Coğrafya kazanımları",
    pageLabel: "Fiziksel 112. sayfa · 9.1.4",
    itemLabel: "Yerel öğlede Güneş yüksekliği, özgün uygulama sorusu",
    figures: solarNoonFigures,
  }],
  [barFieldDirectionQuestion, {
    stemRevision: "017da9e30bf0eb",
    helpRevision: "008757e8315d2c",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 125. sayfa, basılı 123",
    itemLabel: "Çubuk mıknatısın alan çizgisi, özgün öğretim sorusu",
    publicUrl: "https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=125",
    figures: barFieldDirectionFigures,
  }],
  [compassDirectionQuestion, {
    stemRevision: "1e00bc546371ed",
    helpRevision: "07069bd05c246c",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 125. sayfa, basılı 123",
    itemLabel: "Verilen yerel alanda pusulanın N ucu, özgün öğretim sorusu",
    publicUrl: "https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=125",
    figures: compassDirectionFigures,
  }],
  [straightWireDirectionQuestion, {
    stemRevision: "18339783da51a0",
    helpRevision: "062e64ef73b7aa",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 128. sayfa, basılı 126",
    itemLabel: "Düz telde sağ tarafın alan yönü, özgün öğretim sorusu",
    publicUrl: "https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=128",
    figures: straightWireDirectionFigures,
  }],
  [straightWireStrengthQuestion, {
    stemRevision: "0eb7314a12516b",
    helpRevision: "067c6f9e8d8eb6",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 128. sayfa, basılı 126",
    itemLabel: "6 A ve 3 cm için alan büyüklüğü, özgün öğretim sorusu",
    publicUrl: "https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=128",
    figures: straightWireStrengthFigures,
  }],
  [straightWireRatioQuestion, {
    stemRevision: "165dbe84362659",
    helpRevision: "158d3f0e4211a8",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 128. sayfa, basılı 126",
    itemLabel: "Akım ve tele dik uzaklığın birlikte değişimi, özgün öğretim sorusu",
    publicUrl: "https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=128",
    figures: straightWireRatioFigures,
  }],
  [solenoidDensityQuestion, {
    stemRevision: "17846c14549f8f",
    helpRevision: "1226046a331605",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 129. sayfa, basılı 127",
    itemLabel: "Bobinde iki kat sarım ve uzunluk, özgün öğretim sorusu",
    publicUrl: "https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=129",
    figures: solenoidDensityQuestionFigures,
  }],
  [earthCompassQuestionId, {
    stemRevision: "0732769aadcf37",
    helpRevision: "0005a7568a8633",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 131. sayfa, basılı 129",
    itemLabel: "Coğrafi kuzey yakını ve pusula, özgün öğretim sorusu",
    publicUrl: "https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=131",
    figures: earthCompassQuestionFigures,
  }],
  [facingPolesQuestion, {
    stemRevision: "11814736e843bb",
    helpRevision: "0f4dd3d28074c4",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 126. sayfa, basılı 124",
    itemLabel: "Karşılıklı N kutupları, özgün öğretim sorusu",
    publicUrl: "https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=126",
    figures: facingPolesFigures,
  }],
  [unknownMagnetismQuestion, {
    stemRevision: "05aaeb59750cff",
    helpRevision: "002be6c8f98220",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 126. sayfa, basılı 124",
    itemLabel: "İki kutuptan da çekilme gözlemi, özgün öğretim sorusu",
    publicUrl: "https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=126",
    figures: unknownMagnetismFigures,
  }],
  [northNoonQuestionId, {
    stemRevision: "13744be45ce9e9",
    helpRevision: "01de9caf109563",
    title: "TTKB 2026 YKS Coğrafya kazanımları",
    pageLabel: "Fiziksel 112. sayfa · 9.1.4",
    itemLabel: "İdeal öğlede aynı yarım kürede yön ve yükseklik, özgün uygulama sorusu.",
    figures: northNoonFigures,
  }],
  [polarNoonQuestionId, {
    stemRevision: "094d8febe6aeb4",
    helpRevision: "160486b9a00c30",
    title: "TTKB 2026 YKS Coğrafya kazanımları",
    pageLabel: "Fiziksel 112. sayfa · 9.1.4",
    itemLabel: "Ufuk altı öğle Güneşi, özgün uygulama sorusu.",
    figures: polarNoonFigures,
  }],
  ogmTranslationBinding(inverseTranslationQuestion, 12, "Görüntünün grafiğinden başlangıç noktası", inverseTranslationFigures),
  ogmTranslationBinding(triangleTranslationQuestion, 13, "ABC üçgeninin üç köşesinin ötelenmesi", triangleTranslationFigures),
  ...ogmGridTranslationExamples.map(({ question, page, name, figures }) => ogmTranslationBinding(question, page, name, figures)),
  [bottomForceQuestionId, {
    stemRevision: "0516fd028cbe28",
    helpRevision: "0e743b10c35c90",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 138. sayfa, basılı 136",
    itemLabel: "Tabana dik kuvvet, özgün soru",
    figures: bottomForceQuestionFigures,
  }],
  [manometerQuestionId, {
    stemRevision: "019bb5131ffcd8",
    helpRevision: "02fed4f47140b9",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 142. sayfa, basılı 140",
    itemLabel: "Açık uçlu su manometresi, özgün soru",
    figures: manometerQuestionFigures,
  }],
  [barometerQuestionId, {
    stemRevision: "0c5601cee6731c",
    helpRevision: "10cdb4b4196308",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 139. sayfa, basılı 137",
    itemLabel: "Barometrede düşey yükseklik, özgün soru",
    figures: barometerQuestionFigures,
  }],
  [rigidGasQuestionId, {
    stemRevision: "1ba3bfbca1a448",
    helpRevision: "0cc974c21ed282",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 140. sayfa, basılı 138",
    itemLabel: "Rijit gaz kabında sıcaklık, özgün soru",
    figures: rigidGasQuestionFigures,
  }],
  [bernoulliChannelQuestionId, {
    stemRevision: "1cfe3de4d1ad0d",
    helpRevision: "17562fb99fc777",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 144. sayfa, basılı 142",
    itemLabel: "Daralan yatay boruda Bernoulli, özgün soru",
    figures: bernoulliChannelQuestionFigures,
  }],
  [archimedesQuestionId, {
    stemRevision: "1ff6f0a2eabb75",
    helpRevision: "01736023a9b8b8",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 146. sayfa, basılı 144",
    itemLabel: "Tam batık cismin kaldırma kuvveti, özgün soru",
    figures: archimedesQuestionFigures,
  }],
  [buoyancyFloatingQuestionId, {
    stemRevision: "08d6e5f31bb205",
    helpRevision: "05b17323d6d489",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 147. sayfa, basılı 145",
    itemLabel: "Serbest yüzen cismin batık hacmi, özgün soru",
    figures: buoyancyFloatingQuestionFigures,
  }],
  [balloonQuestion.id, {
    stemRevision: stemRevision(balloonQuestion),
    helpRevision: helpRevision(balloonQuestion, balloonQuestion.guidance),
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 148. sayfa, basılı 146",
    itemLabel: "K ve L balonlarının ilk hareketi, özgün öğretim sorusu",
    figures: airBuoyancyQuestionFigures,
  }],
  [floatsQuestion.id, {
    stemRevision: stemRevision(floatsQuestion),
    helpRevision: helpRevision(floatsQuestion, floatsQuestion.guidance),
    title: "MEBİ TYT Fizik Tarama Testi 7",
    pageLabel: "Fiziksel 58. sayfa, basılı 56",
    itemLabel: "28. sorudaki eş hacim bölmeleri, özgün çizim ve değerler",
    figures: dividedFloatsFigures,
  }],
  [overflowQuestion.id, {
    stemRevision: stemRevision(overflowQuestion),
    helpRevision: helpRevision(overflowQuestion, overflowQuestion.guidance),
    title: "MEBİ TYT Fizik Tarama Testi 7",
    pageLabel: "Fiziksel 58. sayfa, basılı 56",
    itemLabel: "26. sorudaki taşırma ve ağırlık ilişkisi, özgün ölçümler",
    figures: overflowComparisonFigures,
  }],
  [lewisQuestion.id, {
    stemRevision: stemRevision(lewisQuestion),
    helpRevision: helpRevision(lewisQuestion, lewisQuestion.guidance),
    title: "ÖSYM 2026 TYT Fen Bilimleri",
    pageLabel: "Fiziksel 40. sayfa, basılı 38",
    itemLabel: "10. sorunun görselli şık yapısı, özgün türler ve çizimler",
    figures: lewisChoiceFigures,
  }],
  [seriesCircuitQuestion.id, {
    stemRevision: stemRevision(seriesCircuitQuestion),
    helpRevision: helpRevision(seriesCircuitQuestion, seriesCircuitQuestion.guidance),
    title: "ÖSYM 2026 AYT Fen Bilimleri",
    pageLabel: "Fiziksel 41. sayfa, basılı 39",
    itemLabel: "7. sorunun seri devre ve sembollü şık yapısı, özgün elemanlar ve çizimler",
    publicUrl: seriesCircuitBookletUrl,
    figures: seriesCircuitChoiceFigures,
  }],
  ["chemical-species-5", {
    stemRevision: "0158171dd66823",
    helpRevision: "1239e12f35f542",
    title: "Kimyasal Türler ve Lewis Yapısı Kopya Kâğıdı",
    pageLabel: "Fiziksel 5 ve 11. sayfalar",
    itemLabel: "CO₂’de verilen tek bağ taslağı ve bütçeye uygun onarım",
    figures: carbonDioxideCardFigures,
  }],
  ["chemical-species-8", {
    stemRevision: "0d72fe6f438cc9",
    helpRevision: "0495d1f1b4d211",
    title: "Kimyasal Türler ve Lewis Yapısı Kopya Kâğıdı",
    pageLabel: "Fiziksel 7. sayfa",
    itemLabel: "Yük ve radikal ayrımının özgün NO uygulaması",
    figures: nitrogenMonoxideCardFigures,
  }],
  [pulseQuestion.id, {
    stemRevision: stemRevision(pulseQuestion),
    helpRevision: helpRevision(pulseQuestion, pulseQuestion.guidance),
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 151. sayfa, basılı 149",
    itemLabel: "Sabit uçlu yayda tek atma, özgün öğretim sorusu",
    figures: springPulseQuestionFigures,
  }],
  [directionsQuestion.id, {
    stemRevision: stemRevision(directionsQuestion),
    helpRevision: helpRevision(directionsQuestion, directionsQuestion.guidance),
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 152. sayfa, basılı 150",
    itemLabel: "Tel ve sarmal yayda titreşim doğrultuları, özgün öğretim sorusu",
    figures: waveDirectionsFigures,
  }],
  [overlapQuestion.id, {
    stemRevision: stemRevision(overlapQuestion),
    helpRevision: helpRevision(overlapQuestion, overlapQuestion.guidance),
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 157. sayfa, basılı 155",
    itemLabel: "Simetrik atmaların üst üste binmesi, özgün öğretim sorusu",
    figures: springOverlapQuestionFigures,
  }],
  [waterPassageSnapshot.id, {
    stemRevision: stemRevision(waterPassageSnapshot),
    helpRevision: "1c28336b69d3c2",
    title: "2026 TYT Fen Bilimleri · Su dalgaları",
    pageLabel: "Fiziksel 39. sayfa, basılı 37, 6. soru",
    itemLabel: "Ortak beceri: dalga sürati, kaynak frekansı ve tepe aralığı. Sayısal ek pratik, leğen çizimi ve ölçüler özgün.",
    figures: waterPassageFigures,
  }],
  [rumeliEvidenceQuestion.id, {
    stemRevision: stemRevision(rumeliEvidenceQuestion),
    helpRevision: helpRevision(rumeliEvidenceQuestion, rumeliEvidenceQuestion.guidance),
    title: "OGM Tarih 10 · Rumeli’de yerleşim ve Fetret Devri",
    pageLabel: "Fiziksel ve basılı 61–62, 68–69",
    itemLabel: "Özgün öğretim sorusu. Rumeli’de siyasi süreklilik ve sonradan kalan mimari izi tarihli verilerle karşılaştır.",
    publicUrl: rumeliContinuitySource,
    figures: rumeliContinuityFigures,
  }],
  [frontierQuestion.id, {
    stemRevision: stemRevision(frontierQuestion),
    helpRevision: helpRevision(frontierQuestion, frontierQuestion.guidance),
    title: "2026 AYT TDE–SB1 · Osmanlı Beyliği’nde farklı aktörler",
    pageLabel: "Fiziksel 11. sayfa, basılı 9, 29. soru",
    itemLabel: "Ortak beceri: yerel iş birliği ve farklı insan kaynaklarından çıkarım. Kayıt tablosu, alıştırma ve seçenekler özgün.",
    publicUrl: frontierEvidenceSource,
    figures: frontierEvidenceFigures,
  }],
  [settlementQuestion.id, {
    stemRevision: stemRevision(settlementQuestion),
    helpRevision: helpRevision(settlementQuestion, settlementQuestion.guidance),
    title: "OGM Tarih 10 · Rumeli’de iskân ve istimâlet",
    pageLabel: "Fiziksel ve basılı 61–62. sayfalar",
    itemLabel: "Ortak kavram: yerel halkla ilişki ve nüfus yerleştirme. Sicil örnekleri ve soru özgün.",
    publicUrl: settlementPolicySource,
    figures: settlementEvidenceFigures,
  }],
  [ottomanMapQuestion.id, {
    stemRevision: stemRevision(ottomanMapQuestion),
    helpRevision: helpRevision(ottomanMapQuestion, ottomanMapQuestion.guidance),
    title: "2018 TYT Sosyal Bilimler · Osmanlı kuruluş dönemi",
    pageLabel: "Fiziksel 16. sayfa, basılı 14, 3. soru",
    itemLabel: "Ortak beceri: kuruluş dönemi haritasında coğrafya ve kanıtın kapsamını okumak. Kıyı ve olay işaretleriyle hazırlanan soru özgün.",
    publicUrl: "https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=16",
    figures: ottomanStraitMapFigures,
  }],
  [mirrorReturnQuestion.id, {
    stemRevision: stemRevision(mirrorReturnQuestion),
    helpRevision: helpRevision(mirrorReturnQuestion, mirrorReturnQuestion.guidance),
    title: "2023 TYT Fen Bilimleri · Yansıma",
    pageLabel: "Fiziksel 37. sayfa, basılı 35, 7. soru",
    itemLabel: "Ortak beceri: iki yansıma ile ışını geri yönlendirme. Optik masa çizimi, açı ve soru özgün.",
    publicUrl: "https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf#page=37",
    figures: doubleMirrorReturnFigures,
  }],
  [waterQuestion.id, {
    stemRevision: stemRevision(waterQuestion),
    helpRevision: helpRevision(waterQuestion, waterQuestion.guidance),
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 159. sayfa, basılı 157",
    itemLabel: "Düz engelde cephe ve ilerleme açısı, özgün öğretim sorusu",
    figures: waterReflectionQuestionFigures,
  }],
  [densityQuestion.id, {
    stemRevision: stemRevision(densityQuestion),
    helpRevision: helpRevision(densityQuestion, densityQuestion.guidance),
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 154. sayfa, basılı 152",
    itemLabel: "Aynı gerilimde boyca kütle yoğunluğu, özgün öğretim sorusu",
    figures: springDensityQuestionFigures,
  }],
  [pistonQuestionId, {
    stemRevision: "122891ad73ac0c",
    helpRevision: "026adabb208057",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 136–137. sayfalar, basılı 134–135",
    itemLabel: "Su cenderesi, özgün soru",
    figures: pistonQuestionFigures,
  }],
  [equalDepthQuestionId, {
    stemRevision: "0115896f31ade7",
    helpRevision: "02990ecc0bf23c",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 135–136. sayfalar, basılı 133–134",
    itemLabel: "Aynı düşey derinlik, özgün soru",
    figures: equalDepthQuestionFigures,
  }],
  [solidPressureQuestionId, {
    stemRevision: "0e3fe1b74c953d",
    helpRevision: "11c406f4895ecb",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 132–134. sayfalar, basılı 130–132",
    itemLabel: "Dik yük ve temas alanı, özgün soru",
    figures: solidPressureQuestionFigures,
  }],
  [ohmGraphQuestionId, {
    stemRevision: "03e62ec70f5b19",
    helpRevision: "1852f6e609d14f",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 112. sayfa, basılı 110",
    itemLabel: "V–I eğimi, özgün ölçüm değerleri",
    figures: ohmGraphQuestionFigures,
  }],
  [wireDiameterQuestionId, {
    stemRevision: "0647144f869d04",
    helpRevision: "1d04a3863e2cfd",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 109. sayfa, basılı 107",
    itemLabel: "Telin kesit alanı ve çapı, özgün soru",
    figures: wireDiameterQuestionFigures,
  }],
  [groundingQuestionId, {
    stemRevision: "04f0132ea048cb",
    helpRevision: "095446dea4a790",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 99. sayfa, basılı 97",
    itemLabel: "Negatif iletken kürenin topraklanması, özgün soru",
    figures: groundingQuestionFigures,
  }],
  [inertElectrodeQuestionId, {
    stemRevision: "046ddac32c6f3f",
    helpRevision: "08996daae6ecde",
    title: "TTKB 2026 AYT Kimya · Elektrotlar ve elektrokimyasal hücreler",
    pageLabel: "Fiziksel 200. sayfa · 12.1.2.1(c)",
    itemLabel: "İnert elektrodun görevi, özgün Zn/Pt alıştırması",
    figures: inertElectrodeQuestionFigures,
  }],
  [populationNotchQuestionId, {
    stemRevision: "1888b723910b4e",
    helpRevision: "06c5a904bacde8",
    title: "2023 TYT Sosyal Bilimler · nüfus piramidi",
    pageLabel: "Fiziksel 17. sayfa, basılı 15, 8. soru",
    itemLabel: "Ortak beceri: tek piramidin gösterebildiği bilgiyi okumak. Öğretim kesiti ve değerleri özgün.",
    figures: populationNotchFigures,
  }],
  [sarcomereQuestionSnapshot.id, {
    stemRevision: stemRevision(sarcomereQuestionSnapshot),
    helpRevision: "05cb60a02640f8",
    title: "2026 AYT Fen Bilimleri · Sarkomer",
    pageLabel: "Fiziksel 46. sayfa, basılı 44, 28. soru",
    itemLabel: "Ortak beceri: A bandını ve sarkomer boyunu ayırmak. Çizim ve öğretim alıştırması özgün.",
    figures: sarcomereQuestionFigures,
  }],
  [torqueBeamQuestionSnapshot.id, {
    stemRevision: stemRevision(torqueBeamQuestionSnapshot),
    helpRevision: "0b7a982e66324b",
    title: "2026 AYT Fen Bilimleri · Tork",
    pageLabel: "Fiziksel 40. sayfa, basılı 38, 4. soru",
    itemLabel: "Ortak beceri: eksen seçimi ve moment dengesi. İki destekli çubuk alıştırması özgün öğretim sorusudur.",
    publicUrl: torqueBeamSourceUrl,
    figures: torqueBeamQuestionFigures,
  }],
  [vesicleTransportQuestionId, {
    stemRevision: "107a374c1814bb",
    helpRevision: "037c2f90abad18",
    title: "OGM Dört Dörtlük TYT Biyoloji",
    pageLabel: "Çevrimiçi ve basılı 95. sayfa",
    itemLabel: "Test 4, soru 2’deki kese ve yük yönü. Çizimler mevcut özgün alıştırmaya uyarlandı.",
    publicUrl: vesicleTransportSource,
    figures: vesicleTransportQuestionFigures,
  }],
  ["metin-tablo-gorsel-yorumlama-024-2", {
    stemRevision: "0a92b4c9e95b3d",
    helpRevision: "0582d50268eb39",
    title: "OGM 10. Sınıf Türk Dili ve Edebiyatı Beceri Temelli Etkinlikler",
    pageLabel: "Çevrimiçi 636, basılı 634",
    itemLabel: "Etkinlik 310, yönerge 2. Görselden dönem ve ölçü okuma, özgün su verilerine uyarlandı.",
    publicUrl: turkishInfographicSource,
    figures: readingLineQuestionFigures,
  }],
  ["metin-tablo-gorsel-yorumlama-024-3", {
    stemRevision: "01216995c8ba26",
    helpRevision: "0cba9f96bb2d22",
    title: "OGM 10. Sınıf Türk Dili ve Edebiyatı Beceri Temelli Etkinlikler",
    pageLabel: "Çevrimiçi 635–636, basılı 633–634",
    itemLabel: "Etkinlik 310. Ayrı nicelikleri doğru başlık altında okuma, özgün atölye verilerine uyarlandı.",
    publicUrl: turkishReadingDataSource,
    figures: readingCapacityQuestionFigures,
  }],
  ["f093-membrane-1", {
    stemRevision: "1194e46f206162",
    helpRevision: "10853bb371c163",
    title: "OGM Dört Dörtlük TYT Biyoloji",
    pageLabel: "Çevrimiçi ve basılı 90. sayfa",
    itemLabel: "Test 1, soru 7’deki derişim tablosu. Mevcut özgün alıştırmanın verileriyle karşılaştırıldı.",
    publicUrl: membraneConcentrationSource,
    figures: oxygenQuestionFigures,
  }],
  [carrierQuestionId, {
    stemRevision: "15164f1ccdb1e9",
    helpRevision: "0bd2d4c2c4d3df",
    title: "OGM Dört Dörtlük TYT Biyoloji",
    pageLabel: "Çevrimiçi ve basılı 90. sayfa",
    itemLabel: "Test 1, soru 7’deki tablo yapısı. Özgün glikoz verileri ve 2025 TYT Fen 15’teki taşıyıcı ayırımı birlikte gösterilir.",
    publicUrl: membraneConcentrationSource,
    figures: glucoseQuestionFigures,
  }],
  ["f093-membrane-3", {
    stemRevision: "0a7382e067f327",
    helpRevision: "10be6b6497e3ea",
    title: "OGM Dört Dörtlük TYT Biyoloji",
    pageLabel: "Çevrimiçi ve basılı 90. sayfa",
    itemLabel: "Test 1, soru 7’deki derişim tablosu. Mevcut özgün alıştırmanın verileriyle karşılaştırıldı.",
    publicUrl: membraneConcentrationSource,
    figures: sodiumQuestionFigures,
  }],
  [plantPlasmolysisQuestionId, {
    stemRevision: "0b2361c3d4287e",
    helpRevision: "0353e3b9db9821",
    title: "OGM Dört Dörtlük TYT Biyoloji",
    pageLabel: "Çevrimiçi ve basılı 95. sayfa",
    itemLabel: "Test 4, soru 3’teki çeper ve zar ayrımı. Çizim mevcut özgün alıştırmaya uyarlandı.",
    publicUrl: ogmCellTransportQuestionPage,
    figures: plantPlasmolysisQuestionFigures,
  }],
  [polysomeQuestionId, {
    stemRevision: stemRevision(polysomeQuestionSnapshot),
    helpRevision: "1b33f6eadd4c18",
    title: "MEBİ AYT Biyoloji Konu Özetleri · Bölüm 2",
    pageLabel: "Fiziksel 44. sayfa, basılı 164",
    itemLabel: "Bir mRNA üzerinde ayrı polipeptit zincirleri. Üç ribozomlu öğretim sorusu ve çizim özgündür.",
    figures: polysomeQuestionFigures,
  }],
  [rootTypeQuestionId, {
    stemRevision: "0f325dbefe292a",
    helpRevision: "08553e0df9565f",
    title: "MEBİ AYT Biyoloji Konu Özetleri · Bölüm 2",
    pageLabel: "Fiziksel 89. sayfa, basılı 209",
    itemLabel: "Ortak beceri: kök düzenini ana eksen ve köklerin bağlantısından okumak. Çizim ve soru özgündür.",
    figures: rootTypeQuestionFigures,
  }],
  [spinalRootQuestionId, {
    stemRevision: "0f490e03d49c38",
    helpRevision: "05a1aa4931de13",
    title: "MEBİ AYT Biyoloji Konu Özetleri · Bölüm 1",
    pageLabel: "Fiziksel 20. sayfa, basılı 18",
    itemLabel: "Arka kökte duyu girişi ve ön kökte motor çıkış. Kesinti içeren özgün öğretim sorusu.",
    figures: spinalRootQuestionFigures,
  }],
  [phaseQuestionId, {
    stemRevision: "06387638293406",
    helpRevision: "19ed5513bceacd",
    title: "MEBİ AYT Biyoloji Konu Özetleri · Bölüm 2",
    pageLabel: "Fiziksel 59–60. sayfalar, basılı 179–180",
    itemLabel: "Fotosentez evreleri ve taşıyıcıların bağlantısı, özgün soru",
    figures: phaseQuestionFigures,
  }],
  [nitrogenQuestionId, {
    stemRevision: "04500f004a856b",
    helpRevision: "10b0bd53972457",
    title: "MEBİ AYT Biyoloji Konu Özetleri · Bölüm 2",
    pageLabel: "Fiziksel 61. sayfa, basılı 181",
    itemLabel: "Karbon iskeleti ve azotlu ürünlere giden yol, özgün soru",
    figures: nitrogenQuestionFigures,
  }],
  [translationQuestionId, {
    stemRevision: "1616a8a36ab750",
    helpRevision: "0742676b2f632f",
    title: "OGM Materyal ve Dönüşümler Kopya Kâğıdı",
    pageLabel: "OGM fiziksel 3 ve 6–10, Kopya Kâğıdı fiziksel 2 ve 4",
    itemLabel: "Öteleme yönü ve iki eksende yer değiştirme, özgün veriler",
    figures: translationQuestionFigures,
  }],
  [springWorkQuestionId, {
    stemRevision: "0769df545d6ceb",
    helpRevision: "1f4a779297adca",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 51. sayfa, basılı 49. sayfa",
    itemLabel: "Geri çağırıcı kuvvet ve yayda depolanan enerji, özgün veriler",
    figures: springWorkFigures,
  }],
  [signedWorkQuestionId, {
    stemRevision: "1db6e0681c8d4c",
    helpRevision: "103046e3ea5ea8",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 47. sayfa, basılı 45. sayfa",
    itemLabel: "Aynı, zıt ve dik yönlerde kuvvet işi, özgün veriler",
    figures: signedWorkFigures,
  }],
  [crossingQuestionId, {
    stemRevision: "1da6511ade8341",
    helpRevision: "1ad2a3f75fda5a",
    title: "Geometrinin Dili ve Doğruda Açılar",
    pageLabel: "İçerik 5.1 · fiziksel 2 ve 4. sayfalar",
    itemLabel: "Ters ve komşu açı ilişkilerinin özgün uygulaması",
    figures: crossingFigures,
  }],
  ["f031-tyt-geo-dik-ucgen-031-1", {
    stemRevision: "1dc9e8c30b641d",
    helpRevision: "1fc542320eb0e2",
    title: "TTKB 2026 YKS Matematik kazanımları",
    pageLabel: "Fiziksel 131. sayfa · 9.4.4.1",
    itemLabel: "Dik üçgende Pisagor, özgün veriler",
    figures: rightTriangleFigures,
  }],
  ["n1", {
    stemRevision: "1091ad1048de51",
    helpRevision: "03d41b51841a37",
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 39, 41 ve 42. sayfalar",
    itemLabel: "Bileşke kuvvet ve ikinci yasanın özgün uygulaması",
    figures: forceFigures,
  }],
  [graphQuestion.id, {
    stemRevision: stemRevision(graphQuestion),
    helpRevision: helpRevision(graphQuestion, graphQuestion.guidance),
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 42. sayfa, basılı 40. sayfa",
    itemLabel: "Net kuvvet–ivme grafiğinden kütle okuma, özgün veriler",
    figures: forceAccelerationFigures,
  }],
  [velocityQuestion.id, {
    stemRevision: stemRevision(velocityQuestion),
    helpRevision: helpRevision(velocityQuestion, velocityQuestion.guidance),
    title: "MEBİ TYT Fizik Konu Özetleri",
    pageLabel: "Fiziksel 42. sayfa, basılı 40. sayfa",
    itemLabel: "Sabit kuvvet, ivme ve hız–zaman grafiklerinin özgün uygulaması",
    figures: forceVelocityFigureData,
  }],
  [balanceQuestion.id, {
    stemRevision: stemRevision(balanceQuestion),
    helpRevision: helpRevision(balanceQuestion, balanceQuestion.guidance),
    title: "OGM Dört Dörtlük Konu Pekiştirme · TYT Fizik",
    pageLabel: "Dijital sayfa 64, basılı 62",
    itemLabel: "12. sorudaki iki grafik ve denge becerisi, özgün çizimler",
    publicUrl: balancedGraphsSource,
    figures: balancedGraphsFigures,
  }],
  [greenWaveQuestion.id, {
    stemRevision: stemRevision(greenWaveQuestion),
    helpRevision: helpRevision(greenWaveQuestion, greenWaveQuestion.guidance),
    title: "OGM Dört Dörtlük Konu Pekiştirme · TYT Fizik",
    pageLabel: "Dijital sayfa 47, basılı 45",
    itemLabel: "22. sorudaki yeşil dalga levhasını okuma becerisi, özgün veriler",
    publicUrl: greenWavePracticeSource,
    figures: greenWaveTimingFigures,
  }],
  [travelSpeedQuestion.id, {
    stemRevision: stemRevision(travelSpeedQuestion),
    helpRevision: helpRevision(travelSpeedQuestion, travelSpeedQuestion.guidance),
    title: "2018 TYT Fen Bilimleri",
    pageLabel: "Fiziksel 34. sayfa, basılı 32. sayfa",
    itemLabel: "2. sorunun yol tablosu ve sürat–zaman şıkları, özgün sayısal veriler",
    figures: speedTableFigureData,
  }],
  [fleetAndArmyQuestionView.id, {
    stemRevision: stemRevision(fleetAndArmyQuestionView),
    helpRevision: helpRevision(fleetAndArmyQuestionView, fleetAndArmyQuestionView.guidance),
    title: "TTKB Tarih 10 · Donanma ve kara ordusu",
    pageLabel: "Fiziksel 27. sayfa, basılı 28",
    itemLabel: "Etkinlik 6, 4. soru. Eserlerle ilişkili özgün taşıma ve kanıt sorusu.",
    publicUrl: fleetAndArmySource,
    figures: fleetAndArmyFigures,
  }],
  [portEvidenceQuestionView.id, {
    stemRevision: stemRevision(portEvidenceQuestionView),
    helpRevision: helpRevision(portEvidenceQuestionView, portEvidenceQuestionView.guidance),
    title: "TTKB Tarih 10 · Kara ve deniz siyaseti",
    pageLabel: "Fiziksel 26. sayfa, basılı 27",
    itemLabel: "Etkinlik 6, iki şehirle ilgili özgün soru ve lisanslı hava fotoğrafları.",
    publicUrl: portActivitySource,
    figures: portEvidenceFigures,
  }],
  ...ottomanCampaignQuestionFigures.map(({ id, page, ...binding }): [string, FigureBinding] => [
    id,
    {
      ...binding,
      title: "OGM Tarih 10 · Dünya Gücü Osmanlı",
      pageLabel: `Fiziksel ve basılı ${page}. sayfa`,
      publicUrl: `https://ogmmateryal.eba.gov.tr/panel/upload/pdf/rw0hf3ajmga.pdf#page=${page}`,
    },
  ]),
  ...ottomanCentreQuestionFigures.map(({ id, ...binding }): [string, FigureBinding] => [id, binding]),
  ...ottomanOfficeQuestionFigures.map(({ id, ...binding }): [string, FigureBinding] => [
    id,
    {
      ...binding,
      title: "OGM Tarih 10 · Beylikten Devlete Osmanlı Medeniyeti",
      pageLabel: "Fiziksel 2. sayfa",
      publicUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/files/1cjgg2wctnl.pdf#page=2",
    },
  ]),
  [ottomanUrbanQuestionId, {
    stemRevision: "069fa80985852c",
    helpRevision: "03d7d8826b50f2",
    title: "OGM Tarih 10 · Beylikten Devlete Osmanlı Medeniyeti",
    pageLabel: "Fiziksel 3. sayfa",
    itemLabel: "İmar ile önceki mahallelerin kullanımını ayrı okuyabilme. Özgün soru ve özgün tablolar.",
    publicUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/files/1cjgg2wctnl.pdf#page=3",
    figures: ottomanUrbanQuestionFigures,
  }],
  [ottomanHierarchyQuestionId, {
    stemRevision: "05625ecfd462e5",
    helpRevision: "17f73ef4d111af",
    title: "OGM Tarih 10 · Devletleşme Sürecinde Savaşçılar ve Askerler",
    pageLabel: "Fiziksel 3. sayfa",
    itemLabel: "Kapıkulu, piyade ve süvari kolları. Özgün öğretim sorusu ve özgün şema.",
    publicUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/files/pzkck2hrdnn.pdf#page=3",
    figures: ottomanHierarchyQuestionFigures,
  }],
  [ottomanSharedCluesQuestionId, {
    stemRevision: "03b1d79cb2a81d",
    helpRevision: "0aaa11a6bc0cb5",
    title: "OGM Tarih 10 · Devletleşme Sürecinde Savaşçılar ve Askerler",
    pageLabel: "Fiziksel 3. sayfa",
    itemLabel: "Kapıkulu süvarileri ve ayırt edici görev. Özgün öğretim sorusu ve özgün tablolar.",
    publicUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/files/pzkck2hrdnn.pdf#page=3",
    figures: ottomanSharedCluesQuestionFigures,
  }],
  [ottomanCavalryQuestionId, {
    stemRevision: "196121d4a879e0",
    helpRevision: "0885f0a2fc8cb1",
    title: "OGM Tarih 10 · Devletleşme Sürecinde Savaşçılar ve Askerler",
    pageLabel: "Fiziksel 2. sayfa",
    itemLabel: "Bağlılık, ulufe ve dirlik gelirini ayırma. Özgün öğretim sorusu ve özgün tablolar.",
    publicUrl: "https://ogmmateryal.eba.gov.tr/panel/upload/files/pzkck2hrdnn.pdf#page=2",
    figures: ottomanCavalryQuestionFigures,
  }],
  [cardPairQuestion.id, {
    stemRevision: stemRevision(cardPairQuestion),
    helpRevision: helpRevision(cardPairQuestion, cardPairQuestion.guidance),
    title: "2019 TYT Temel Matematik",
    pageLabel: "Fiziksel 31. sayfa, basılı 29. sayfa",
    itemLabel: "30. sorudaki sayı kartları, özgün kart değerleri",
    figures: cardSumFigureData,
  }],
  ...forge1113FigureCards.map(({ question, figure }): [string, FigureBinding] => {
    const view = {
      id: question.id,
      prompt: question.prompt.tr,
      options: question.options.map(({ tr }) => tr),
      answer: question.answer,
      hint: question.hint.tr,
      explanation: question.explanation.tr,
      guidance: question.guidance!,
    };
    return [question.id, {
      stemRevision: stemRevision(view),
      helpRevision: helpRevision(view, view.guidance),
      title: "YKSMania özgün AYT Geometri soruları",
      pageLabel: "Özgün soru",
      itemLabel: "Analitik düzlem çizimi soru metnindeki verileri gösterir; özgün alıştırma.",
      figures: { figure, hintFigure: figure, stepFigures: [] },
    }];
  }),
]);

export function questionFigures043(question: QuestionForFigures) {
  const binding = bindings.get(question.id);
  if (!binding || stemRevision(question) !== binding.stemRevision) return undefined;
  const helpMatches = question.guidance && helpRevision(question, question.guidance) === binding.helpRevision;

  return {
    source: {
      shortLabel: binding.shortLabel ?? "Özgün öğretim soruları",
      title: binding.title,
      pageLabel: binding.pageLabel,
      itemLabel: binding.itemLabel,
      ...(binding.publicUrl ? { publicUrl: binding.publicUrl } : {}),
    },
    originalExerciseId: question.id,
    figure: binding.figures.figure,
    optionFigures: binding.figures.optionFigures,
    optionFigureRevision: binding.figures.optionFigures
      ? identityHash(JSON.stringify([binding.stemRevision, binding.figures.optionFigures]))
      : undefined,
    hintFigure: helpMatches ? binding.figures.hintFigure : undefined,
    stepFigures: helpMatches ? binding.figures.stepFigures : undefined,
  };
}
