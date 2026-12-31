export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionOption {
  key: OptionKey;
  label: string;
}

export interface TableStatement {
  id: number;
  text: string;
  correct: boolean; // true = Ya, false = Tidak
}

export interface IRTParams {
  a: number; // discrimination (daya pembeda)
  b: number; // difficulty (tingkat kesulitan)
  c: number; // pseudo-guessing (tebakan semu)
}

export interface QuestionExplanation {
  correctKey: OptionKey;
  stimulusHighlights: string[];
  conceptSummary: string;
  formalSteps: string[];
  whyCorrect: string;
  distractorAnalysis: Array<{
    key: OptionKey;
    reason: string;
  }>;
  fastTrick: string;
  gacorTips: string;
  narrationText: string;
}

export type QuestionFormat = 'single_choice' | 'complex_table_choice';

export interface QuizQuestion {
  number: number; // 1..20
  groupId: string;
  topic: string;
  difficultyLabel: 'Menengah HOTS' | 'Tinggi HOTS' | 'Sangat Tinggi HOTS';
  format: QuestionFormat;
  language: 'id' | 'en';
  prompt: string;
  statements?: TableStatement[];
  statementComboMap?: Record<OptionKey, [boolean, boolean, boolean]>;
  options: QuestionOption[];
  correctKey: OptionKey;
  irt: IRTParams;
  explanation: QuestionExplanation;
  narrationText: string;
}

export type StimulusVisualType = 'none' | 'geometry_shadow' | 'dual_line_chart';

export interface SupplySalesDatum {
  day: string;
  pasokan: number;
  terjual: number;
}

export interface StimulusGroup {
  id: string;
  code: string; // "TEKS 1" .. "TEKS 5"
  title: string;
  topic: string;
  questionRangeLabel: string;
  language: 'id' | 'en';
  paragraphs: string[];
  visualType: StimulusVisualType;
  chartData?: SupplySalesDatum[];
  visualCaption?: string;
  narrationText: string;
  headerMotivation: string;
  footerMotivation: string;
  questions: QuizQuestion[];
}

export interface QuizAnswers {
  [questionNumber: number]: OptionKey;
}

export interface TableSelections {
  [questionNumber: number]: [boolean | null, boolean | null, boolean | null];
}

export interface FlaggedMap {
  [questionNumber: number]: boolean;
}

export type AppView = 'cover' | 'quiz' | 'result';

export interface PersistedQuizState {
  version: number;
  view: AppView;
  currentSlideIndex: number; // 0..4 (matching 5 stimulus groups)
  answers: QuizAnswers;
  tableSelections: TableSelections;
  flagged: FlaggedMap;
  submittedAt: string | null;
  elapsedSeconds: number;
}

export interface TopicStat {
  topic: string;
  groupCode: string;
  correct: number;
  wrong: number;
  unanswered: number;
  total: number;
  accuracy: number;
}

export interface IRTResult {
  theta: number;
  standardError: number;
  methodUsed: 'MLE' | 'EAP';
  score: number; // 200..800
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalCount: number;
  accuracyPercent: number;
  performanceCategory: string;
  performanceSummary: string;
  topicStats: TopicStat[];
  recommendations: string[];
  questionOutcomes: Array<{
    number: number;
    topic: string;
    groupCode: string;
    selected: OptionKey | null;
    correctKey: OptionKey;
    isCorrect: boolean;
    isUnanswered: boolean;
    difficultyB: number;
    discriminationA: number;
  }>;
}
