import { typography } from './index';

export type TypographySize = keyof typeof typography.sizes;
export type TypographyWeight = keyof typeof typography.weights;

export interface TypographyStyle {
  fontSize: number;
  fontWeight: TypographyWeight;
  lineHeight?: number;
}

export const createTypographyStyle = (
  size: TypographySize,
  weight: TypographyWeight = 'normal',
  lineHeight?: number
): TypographyStyle => ({
  fontSize: typography.sizes[size],
  fontWeight: typography.weights[weight] as any,
  lineHeight: lineHeight || typography.lineHeights.normal * typography.sizes[size],
});
