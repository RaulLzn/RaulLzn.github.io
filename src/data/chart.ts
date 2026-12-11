import type { L } from '../i18n';

export type Series = { name: L | string; tone: 'accent' | 'gold' | 'sky' | 'rose' | 'muted'; points: [number, number][]; dashed?: boolean };
export type ChartData = {
  title: L; x: L; y: L; series: Series[];
  ideal?: boolean; baseline?: number; yMax?: number; yMin?: number; unit?: string; note?: L; decimals?: number;
};
