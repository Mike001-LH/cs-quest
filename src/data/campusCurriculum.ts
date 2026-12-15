import type { CampusUnit, CourseId } from '../types';
import { CSCI60_UNITS } from './campusCsci60';
import { CSCI61_UNITS } from './campusCsci61';
import { CSCI62_UNITS } from './campusCsci62';

export const ALL_CAMPUS_UNITS: CampusUnit[] = [
  ...CSCI60_UNITS,
  ...CSCI61_UNITS,
  ...CSCI62_UNITS,
];

export function getUnitsByCourse(course: CourseId): CampusUnit[] {
  return ALL_CAMPUS_UNITS.filter((u) => u.course === course);
}

export function getUnitById(id: string): CampusUnit | undefined {
  return ALL_CAMPUS_UNITS.find((u) => u.id === id);
}
