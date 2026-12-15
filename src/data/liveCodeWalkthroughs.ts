import { LIVE_CODE_60 } from './liveCodeCsci60';
import { LIVE_CODE_61 } from './liveCodeCsci61';
import { LIVE_CODE_62 } from './liveCodeCsci62';
import type { LiveCodeWalkthrough } from './liveCodeTypes';

export const ALL_LIVE_CODES: Record<string, LiveCodeWalkthrough> = {
  ...LIVE_CODE_60,
  ...LIVE_CODE_61,
  ...LIVE_CODE_62,
};

export function getLiveCodeWalkthrough(unitId: string): LiveCodeWalkthrough | undefined {
  return ALL_LIVE_CODES[unitId];
}
