export interface CodeTokenNote {
  token: string;
  zh: string;
  en: string;
}

export interface LiveCodeStep {
  stepTitleZh: string;
  stepTitleEn: string;
  explainZh: string;
  explainEn: string;
  /** Full file content at this step — grows progressively from minimal skeleton to complete program */
  code: string;
  /** Beginner-friendly breakdown of every new keyword, symbol, or idiom introduced in this step */
  tokenNotes: CodeTokenNote[];
  trapZh?: string;
  trapEn?: string;
  /** Optional simulated terminal command + output when compiled & run */
  terminalOutput?: string;
}

export interface LiveCodeWalkthrough {
  unitId: string;
  fileName: string;
  language: 'cpp' | 'python';
  titleZh: string;
  titleEn: string;
  goalZh: string;
  goalEn: string;
  /** Short pseudocode recap bridging Concept Slides -> Live Coding */
  pseudocodeRecap: string;
  steps: LiveCodeStep[];
}
