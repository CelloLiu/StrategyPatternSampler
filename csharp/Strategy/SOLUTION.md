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
public void FreeAtFiveKgShipping_ChargesSevenBelowFiveKg_AndZeroAtOrAbove()
{
    var strategy = new FreeAtFiveKgShipping();

    Assert.Equal(7m, new Package("Just Under", WeightKg: 4.99m).CalculateShipping(strategy));
    Assert.Equal(0m, new Package("Exact Cutoff", WeightKg: 5.00m).CalculateShipping(strategy));
    Assert.Equal(0m, new Package("Just Over", WeightKg: 5.01m).CalculateShipping(strategy));
}
```
