export interface StudyPlanStep {
  step: string;
  duration: string;
  action: string;
}

export interface TopicSummary {
  heading: string;
  pageRef: string;
  hapBilgiler: string[];
  dailyLifeConnection: string;
  examWarning: string;
}

export interface KeyConcept {
  term: string;
  explanation: string;
  example: string;
}

export interface OyssStrategyTip {
  actionVerb: string;
  howToAnswer: string;
}

export interface WorkedExample {
  number: number;
  difficulty: "Kolay" | "Orta" | "Zor";
  points: number;
  learningOutcome: string;
  question: string;
  modelAnswer: string;
  rubricSteps: string[];
}

export interface PracticeQuestion {
  number: number;
  difficulty: "Kolay" | "Orta" | "Zor";
  points: number;
  learningOutcome: string;
  question: string;
  answerLines: number;
  answerKey: string;
  scoringNotes: string;
}

export interface StudyBooklet {
  title: string;
  subject: string;
  grade: string;
  pageRange: string;
  studentName?: string;
  estimatedStudyMinutes: number;
  motivationMessage: string;
  studyPlan: StudyPlanStep[];
  learningOutcomes: string[];
  topicSummaries: TopicSummary[];
  keyConcepts: KeyConcept[];
  oyssStrategyTips: OyssStrategyTip[];
  workedExamples: WorkedExample[];
  practiceExam: PracticeQuestion[];
  closingCheer: string;
}

export interface GenerateFormInput {
  subject: string;
  grade: string;
  startPage: number;
  endPage: number;
  studentName: string;
  extraNotes: string;
  model: string;
  customApiKey: string;
}
