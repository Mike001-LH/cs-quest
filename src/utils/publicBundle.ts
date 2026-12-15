import mikePublicIndexRaw from '../data/mikePublicIndex.json';
import type { CourseId, MaterialIndexEntry } from '../types';

export interface ArchiveDataset {
  stats: {
    totalFiles: number;
    byCourse: Record<CourseId, number>;
    totalCjkCommentLines: number;
  };
  entries: MaterialIndexEntry[];
}

export const MIKE_PUBLIC_DATA = mikePublicIndexRaw as ArchiveDataset & {
  publicUrlMap: Record<string, string>;
};

export const IS_PUBLIC_BUILD: boolean = import.meta.env.PROD;

/**
 * Returns the static `/mike-files/...` URL if `materialPath` is part of Mike's
 * 100% self-authored public bundle; otherwise returns null.
 */
export function getPublicStaticUrl(materialPath: string): string | null {
  if (!materialPath) return null;
  if (materialPath.startsWith('/mike-files/')) return materialPath;
  return MIKE_PUBLIC_DATA.publicUrlMap[materialPath] ?? null;
}

export function isPublicBundled(materialPath: string): boolean {
  return getPublicStaticUrl(materialPath) !== null;
}
