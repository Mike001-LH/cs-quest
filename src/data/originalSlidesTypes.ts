export type SlideVisualId =
  // CSCI 60 Visuals
  | 'compile-pipeline'
  | 'class-blueprint'
  | 'stack-heap-memory'
  | 'shallow-vs-deep'
  | 'linked-list-wiring'
  | 'inheritance-stl'
  // CSCI 61 Visuals
  | 'stack-queue-circular'
  | 'bst-anatomy'
  | 'heap-array-bridge'
  | 'btree-split'
  | 'hash-dijkstra'
  // CSCI 62 Visuals
  | 'bfs-rings-dag'
  | 'vtable-slicing'
  | 'qt-mvc-loop'
  | 'ml-confusion'
  | 'stack-frame-overflow';

export interface SlideSymbolNote {
  symbol: string;
  zh: string;
  en: string;
}

export interface SlideQuickCheck {
  questionZh: string;
  questionEn: string;
  hintZh?: string;
  hintEn?: string;
  answerZh: string;
  answerEn: string;
}

export interface OriginalSlide {
  badgeZh: string;
  badgeEn: string;
  titleZh: string;
  titleEn: string;
  bulletsZh: string[];
  bulletsEn: string[];
  /** Custom crisp inline SVG educational illustration */
  visualId?: SlideVisualId;
  /** Beginner-friendly explanations of C++/math symbols appearing on this slide */
  symbols?: SlideSymbolNote[];
  /** Concrete example code, pseudocode, or step-by-step worked trace */
  codeOrDiagram?: {
    labelZh: string;
    labelEn: string;
    content: string;
  };
  /** Interactive professor mid-slide question + click-to-reveal answer */
  quickCheck?: SlideQuickCheck;
  takeawayZh?: string;
  takeawayEn?: string;
}

export interface OriginalSlideDeck {
  unitId: string;
  deckTitleZh: string;
  deckTitleEn: string;
  subtitleZh: string;
  subtitleEn: string;
  slides: OriginalSlide[];
}
