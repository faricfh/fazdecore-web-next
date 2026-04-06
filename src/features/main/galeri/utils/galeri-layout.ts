export const GALERI_PATTERN = [5, 3, 4, 4, 4, 4];

export function getColSpan(index: number): number {
  return GALERI_PATTERN[index % GALERI_PATTERN.length];
}