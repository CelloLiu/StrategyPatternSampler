# Strategy

## The Story
Suppose your online store offers several ways to calculate shipping: **Standard** (`$5 + $1/kg`), **Express** (`$15 + $2/kg`), and **Flat-Rate** (`$10` no matter the weight). Instead of stuffing all three rules into one growing `if/else` block, Strategy puts each pricing rule in its own small function behind one shared type (`ShippingStrategy`). That way you can swap pricing rules at runtime without touching `calculateShipping`.

## Run It
From the `typescript/` folder:
```bash
node strategy/index.ts
```

Expected output:
```text
Board Game (3 kg) via Standard Shipping: $8
Board Game (3 kg) via Express Shipping: $21
Board Game (3 kg) via Flat-Rate Shipping: $10
```

## Try This
Add a `freeAtFiveKgShipping` strategy that returns `$0` when `pkg.weightKg >= 5` and `$7` otherwise. Add a test in `implementation.test.ts` and run `npm test` to verify it passes. (Stuck? Check [SOLUTION.md](SOLUTION.md).)

## TypeScript Tip
In C# or Java, Strategy usually uses an interface and small classes. In TypeScript, a typed function (`type ShippingStrategy = (pkg: ShippingPackage) => number`) is often cleaner when a strategy has just one method.
