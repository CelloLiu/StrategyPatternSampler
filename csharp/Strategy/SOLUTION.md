# Strategy — Exercise Solution (C#)

Add `FreeAtFiveKgShipping` to `Strategy/Implementation.cs`:

```csharp
/// <summary>ConcreteStrategy: free for 5 kg or heavier, otherwise $7</summary>
public class FreeAtFiveKgShipping : IShippingStrategy
{
    public string Name => "Free at 5 kg+ Shipping";

    public decimal CalculateCost(Package package) => package.WeightKg >= 5m ? 0m : 7m;
}
```

Add a test in `Sampler.Tests/StrategyTests.cs`:

```csharp
[Fact]
public void FreeAtFiveKgShipping_ChargesSevenUnderFiveKg_AndZeroAtOrAbove()
{
    var light = new Package("Card Game", WeightKg: 2m);
    var heavy = new Package("Board Game Bundle", WeightKg: 5m);
    var strategy = new FreeAtFiveKgShipping();

    Assert.Equal(7m, light.CalculateShipping(strategy));
    Assert.Equal(0m, heavy.CalculateShipping(strategy));
}
```
