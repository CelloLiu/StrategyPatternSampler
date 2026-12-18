# Strategy

## The Story
Suppose your online store offers several ways to calculate shipping: **Standard** (`$5 + $1/kg`), **Express** (`$15 + $2/kg`), and **Flat-Rate** (`$10` no matter the weight). Instead of stuffing all three rules into one growing `if/else` block, Strategy puts each pricing rule in its own small class behind one shared `IShippingStrategy` interface. That way `Package.CalculateShipping(strategy)` can swap pricing rules at runtime without changing `Package`.

## Run It
From the `csharp/` folder:
```bash
dotnet run --project Strategy
```

Expected output:
```text
Board Game (3 kg) via Standard Shipping: $8
Board Game (3 kg) via Express Shipping: $21
Board Game (3 kg) via Flat-Rate Shipping: $10
```

## Try This
Add a `FreeAtFiveKgShipping` class implementing `IShippingStrategy` (both `Name` and `CalculateCost`) that returns `0m` when `package.WeightKg >= 5m` and `7m` otherwise. Add a test in `Sampler.Tests/StrategyTests.cs` and run `dotnet test --solution StrategyPatternSampler.slnx`. (Stuck? Check [SOLUTION.md](SOLUTION.md).)

## C# Tip
In C#, an interface (`IShippingStrategy`) with small concrete classes is the standard way to name and inject strategies (for example, via dependency injection). For a one-method strategy without a name property, a `Func<Package, decimal>` delegate works too — similar to how TypeScript uses typed functions.

## C# Syntax Used in the Video

| Syntax | Plain-English explanation |
| :--- | :--- |
| `record Package(...)` | A concise way to define our package and the data it holds. |
| `=>` | A shorter way to write a method or property using one expression. |
| `5m` | The `m` makes the number a `decimal`, commonly used for money. |
| `this` | The current object, which is our `Package` in this example. |
| `IShippingStrategy[]` | An array of shipping rules that implement the same interface. |
| `[ ... ]` | A collection expression used here to create the array. |
| `foreach` | Runs the same code once for each shipping rule. |
| `ThrowIfNull` | Stops execution with an exception if no strategy was supplied. |

## Next Lesson
Ready for a second C# pattern? Try the [Decorator Pattern in C# on Gumroad](https://celloist81.gumroad.com/l/decorator-pattern-csharp?utm_source=github&utm_medium=readme&utm_campaign=decorator-lesson&utm_content=lesson-readme) *(paid, from US$2.99 — video lesson, runnable `.NET 11` workbook code, or both)*.
