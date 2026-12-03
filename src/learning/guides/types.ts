export interface GuideSection {
  title: string;
  paragraphs: string[];
  table?: { headers: string[]; rows: string[][]; layout?: "table"; rowHeaders?: true };
  figureTitle?: string;
  prediction?: RecallEntry;
}
export interface WorkedExample {
  title: string;
  scopeNote?: string;
  prompt: string;
  strategy: string;
  steps: { label: string; explanation: string; expression?: string; figureTitle?: string }[];
  answer: string;
  check: string;
  pitfall: string;
}
export interface RecallEntry {
  prompt: string;
  answer: string;
  group?: string;
}
export interface LessonGuide {
  id: string;
  minutes: number;
  objectives: string[];
  sections: GuideSection[];
  quickReference?: GuideSection;
  examples: WorkedExample[];
  recall: RecallEntry[];
  source: string;
}
