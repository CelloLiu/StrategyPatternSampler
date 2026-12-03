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
