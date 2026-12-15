import type { OriginalSlideDeck } from './originalSlidesTypes';
import { ORIGINAL_SLIDES_60 } from './originalSlidesCsci60';
import { ORIGINAL_SLIDES_61 } from './originalSlidesCsci61';
import { ORIGINAL_SLIDES_62 } from './originalSlidesCsci62';

export const ALL_ORIGINAL_SLIDES: Record<string, OriginalSlideDeck> = {
  ...ORIGINAL_SLIDES_60,
  ...ORIGINAL_SLIDES_61,
  ...ORIGINAL_SLIDES_62,
};

export function getOriginalDeck(unitId: string): OriginalSlideDeck | undefined {
  return ALL_ORIGINAL_SLIDES[unitId];
}
