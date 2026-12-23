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

## The Three Strategy Roles (plus the Client that uses them)

| Role | Class in Sampler | Responsibility |
| :--- | :--- | :--- |
| **Strategy** | `IShippingStrategy` | Shared interface (`Name` and `CalculateCost(Package package)`). |
| **Concrete Strategies** | `StandardShipping`, `ExpressShipping`, `FlatRateShipping` | Individual shipping formulas, each isolated in its own class. |
| **Context** | `Package` | Holds the item and weight, and delegates `CalculateShipping(strategy)` to `strategy.CalculateCost(this)`. |
| **Client** *(uses the pattern)* | `Program.cs` | Chooses which strategy object(s) to pass to `Package`. |

## Strategy in `.NET`: `List<T>.Sort(IComparer<T>)` *(Illustrative Example)*
You already use Strategy in `.NET` whenever you pass a custom comparer to `List<T>.Sort` *(below, `SortByPrice` and `SortByName` are illustrative classes — each is your own class implementing `IComparer<Product>`)*:

```csharp
products.Sort(new SortByPrice());
products.Sort(new SortByName());
```

`List<T>` stays completely unchanged — you swap the sorting rule by passing a different `IComparer<T>` strategy.

## Guided Video Example (`StorePickup`, `$0` — Illustrative)
In the video lesson, we add `StorePickup` (`$0`) as a quick guided example before the independent `FreeAtFiveKgShipping` exercise. To try it yourself, add `StorePickup` to `Strategy/Implementation.cs`:

```csharp
public class StorePickup : IShippingStrategy
{
    public string Name => "Store Pickup";
    public decimal CalculateCost(Package package) => 0m;
}
```

Then include `new StorePickup()` in the `strategies` array in `Strategy/Program.cs`:

```csharp
IShippingStrategy[] strategies =
[
    new StandardShipping(),
    new ExpressShipping(),
    new FlatRateShipping(),
    new StorePickup()
];
```

Expected output when running `dotnet run --project Strategy`:
```text
Board Game (3 kg) via Standard Shipping: $8
Board Game (3 kg) via Express Shipping: $21
Board Game (3 kg) via Flat-Rate Shipping: $10
Board Game (3 kg) via Store Pickup: $0
```

## Independent Exercise (`FreeAtFiveKgShipping`)
Implement `FreeAtFiveKgShipping` in `Strategy/Implementation.cs`. Shipping is free for packages weighing `5 kg` or more (`WeightKg >= 5m`) and costs **`$7`** for lighter packages.

The starter test suite does not automatically test this exercise — add your own xUnit v3 tests in `Sampler.Tests/StrategyTests.cs` covering **`4.99 kg`**, **`5.00 kg`**, and **`5.01 kg`** and run `dotnet test --solution StrategyPatternSampler.slnx` before checking `SOLUTION.md`.

## Next Lessons
Ready for another C# pattern? Try the [Decorator Pattern in C#](https://celloist81.gumroad.com/l/decorator-pattern-csharp?utm_source=github&utm_medium=readme&utm_campaign=decorator-lesson&utm_content=lesson-readme) or the [Factory Method Pattern in C#](https://celloist81.gumroad.com/l/factory-method-pattern-csharp?utm_source=github&utm_medium=readme&utm_campaign=factory-method-lesson&utm_content=lesson-readme) on Gumroad *(paid, from US$2.99 each — video lesson, runnable `.NET 11` workbook code, or both)*.
