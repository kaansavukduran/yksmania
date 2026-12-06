/*
 * Ortak öğrenme etkileşimleri (F2). Her bileşen veriyle sürülür, Türkçe
 * varsayılan etiketleri `labels` ile değiştirilebilir ve hiçbir şeyi
 * kaydetmez: sonuçlar geri çağrılarla bildirilir, kanıt kararı çağıranındır.
 */
export { Predict, predictLabels } from "./Predict";
export type { PredictProps, PredictChoiceProps, PredictNumberProps, PredictResult, PredictLabels } from "./Predict";
export { MicroQuiz, microQuizLabels } from "./MicroQuiz";
export type { MicroQuizProps, MicroQuizResult, MicroQuizLabels } from "./MicroQuiz";
export { StepPlayer, stepPlayerLabels } from "./StepPlayer";
export type { StepPlayerProps, StepPlayerResult, StepPlayerLabels, StepDef, StepChoice } from "./StepPlayer";
export { DragOrder, dragOrderLabels } from "./DragOrder";
export type { DragOrderProps, DragOrderResult, DragOrderLabels, OrderItem } from "./DragOrder";
export { DragMatch, dragMatchLabels } from "./DragMatch";
export type { DragMatchProps, DragMatchResult, DragMatchLabels, MatchPair, MatchDistractor } from "./DragMatch";
export { Timeline, timelineLabels } from "./Timeline";
export type { TimelineProps, TimelineEvent, TimelinePlaceResult, TimelineLabels } from "./Timeline";
export { NumberInput, numberInputLabels } from "./NumberInput";
export type { NumberInputProps, NumberInputResult, NumberInputLabels } from "./NumberInput";
export { Cloze, clozeLabels } from "./Cloze";
export type { ClozeProps, ClozeResult, ClozeLabels } from "./Cloze";
export { FlipCard, flipCardLabels } from "./FlipCard";
export type { FlipCardProps, FlipCardLabels, RecallRating } from "./FlipCard";
export { Feedback } from "./Feedback";
export type { FeedbackProps, FeedbackTone } from "./Feedback";
export { Slider } from "./Slider";
export type { SliderProps } from "./Slider";
export { useFlip } from "./useFlip";
export type { AttemptPolicy, NumberSpec } from "./core";
