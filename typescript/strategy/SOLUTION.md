# Strategy — Exercise Solution (TypeScript)

1. Add `freeAtFiveKgShipping` to `strategy/implementation.ts`:

```ts
/** ConcreteStrategy: free for 5 kg or heavier, otherwise $7 */
export const freeAtFiveKgShipping: ShippingStrategy = (pkg) =>
  pkg.weightKg >= 5 ? 0 : 7;
```

2. Import `freeAtFiveKgShipping` at the top of `strategy/implementation.test.ts`:

```ts
import {
  calculateShipping,
  expressShipping,
  flatRateShipping,
  freeAtFiveKgShipping,
  standardShipping,
  type ShippingPackage,
} from "./implementation.ts";
```

3. Add a test at the bottom of `strategy/implementation.test.ts`:

```ts
test("Strategy: freeAtFiveKgShipping charges $7 under 5 kg and $0 at or above 5 kg", () => {
  const light: ShippingPackage = { itemName: "Card Game", weightKg: 2 };
  const heavy: ShippingPackage = { itemName: "Board Game Bundle", weightKg: 5 };

  assert.equal(calculateShipping(light, freeAtFiveKgShipping), 7);
  assert.equal(calculateShipping(heavy, freeAtFiveKgShipping), 0);
});
```
