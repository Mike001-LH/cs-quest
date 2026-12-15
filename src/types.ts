export type CourseId = 'csci60' | 'csci61' | 'csci62';

export type AppView = 'home' | 'campus' | 'lab' | 'leetcode' | 'archive';

export interface MaterialIndexEntry {
  id: string;
  course: CourseId;
  name: string;
  folder: string;
  path: string;
  ext: string;
  kind: 'slides' | 'doc' | 'code' | 'image' | 'video' | 'other';
  size: number;
  cjkComments: number;
}

export interface MaterialRef {
  title: string;
  path: string;
  badge?: string;
  note?: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  mikeTip?: string;
}

export interface LabTaskStep {
  title: string;
  instruction: string;
  commandOrHint: string;
  verifyQuestion?: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface HomeworkChallenge {
  title: string;
  scenario: string;
  specPath?: string;
  solutionPaths: MaterialRef[];
  pitfallSummary: string;
  codeSnippet: string;
  challengePrompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CampusUnit {
  id: string;
  course: CourseId;
  weekLabel: string;
  title: string;
  englishTitle: string;
  summary: string;
  linkedLabId?: string;
  keyTakeaways: string[];
  mikeNotes: string[];
  lectureMaterials: MaterialRef[];
  practiceCodeRefs: MaterialRef[];
  practiceQuestions: QuizQuestion[];
  lab: {
    title: string;
    description: string;
    materialRefs: MaterialRef[];
    steps: LabTaskStep[];
  };
  homework: HomeworkChallenge;
  exam: {
    title: string;
    durationMinutes: number;
    sourceRef?: MaterialRef;
    questions: QuizQuestion[];
  };
}

export interface CourseMeta {
  id: CourseId;
  code: string;
  title: string;
  englishTitle: string;
  professor: string;
  tagline: string;
  accent: 'indigo' | 'emerald' | 'rose';
  credits: number;
}

export interface InteractiveLabMeta {
  id: string;
  course: CourseId;
  worldTitle: string;
  number: string;
  title: string;
  englishTitle: string;
  kind: 'engine' | 'clinic';
  difficulty: '入门' | '进阶' | '硬核' | '终极';
  estimatedMinutes: number;
  summary: string;
  mikeMemory: string;
  linkedUnitId: string;
  sourceMaterials: MaterialRef[];
}

export interface ProgressState {
  completedLectures: string[];
  completedPractices: string[];
  completedLabs: string[];
  completedHomeworks: string[];
  examScores: Record<string, { score: number; total: number; bestPct: number }>;
  completedGameLabs: Record<string, { stars: number; completedAt: string }>;
  bookmarkedMaterials: string[];
  solvedLeetCode: number[];
  starredLeetCode: number[];
}
