// Strategy: put each algorithm (here: calculating shipping cost) behind a shared
// contract so the caller can swap strategies at runtime.
// In TypeScript, a typed function is the cleanest way to express a single-method strategy.

export interface ShippingPackage {
  readonly itemName: string;
  readonly weightKg: number;
}

/** Strategy: any function that calculates a shipping price for a package. */
export type ShippingStrategy = (pkg: ShippingPackage) => number;

/** ConcreteStrategy: $5 base + $1 per kg */
export const standardShipping: ShippingStrategy = (pkg) => 5 + pkg.weightKg * 1;

/** ConcreteStrategy: $15 base + $2 per kg */
export const expressShipping: ShippingStrategy = (pkg) => 15 + pkg.weightKg * 2;

/** ConcreteStrategy: flat $10 regardless of weight (a completely different rule) */
export const flatRateShipping: ShippingStrategy = () => 10;

/** Context: delegates the calculation to whichever strategy is passed in. */
export function calculateShipping(
  pkg: ShippingPackage,
  strategy: ShippingStrategy,
): number {
  return strategy(pkg);
}
