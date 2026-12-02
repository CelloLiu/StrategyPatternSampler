import {
  calculateShipping,
  expressShipping,
  flatRateShipping,
  standardShipping,
  type ShippingPackage,
  type ShippingStrategy,
} from "./implementation.ts";

// Try changing weightKg or swapping strategies to see how the shipping price changes!
const pkg: ShippingPackage = { itemName: "Board Game", weightKg: 3 };

const options: ReadonlyArray<readonly [name: string, strategy: ShippingStrategy]> = [
  ["Standard Shipping", standardShipping],
  ["Express Shipping", expressShipping],
  ["Flat-Rate Shipping", flatRateShipping],
];

for (const [name, strategy] of options) {
  const cost = calculateShipping(pkg, strategy);
  console.log(`${pkg.itemName} (${pkg.weightKg} kg) via ${name}: $${cost}`);
}
