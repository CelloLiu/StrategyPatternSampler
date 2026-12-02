// Strategy: put each algorithm (here: calculating shipping cost) in its own
// class behind a shared interface, so the caller can swap strategies at runtime.
namespace Strategy;

/// <summary>Strategy</summary>
public interface IShippingStrategy
{
    string Name { get; }
    decimal CalculateCost(Package package);
}

/// <summary>ConcreteStrategy: $5 base + $1 per kg</summary>
public class StandardShipping : IShippingStrategy
{
    public string Name => "Standard Shipping";

    public decimal CalculateCost(Package package) => 5m + (package.WeightKg * 1m);
}

/// <summary>ConcreteStrategy: $15 base + $2 per kg</summary>
public class ExpressShipping : IShippingStrategy
{
    public string Name => "Express Shipping";

    public decimal CalculateCost(Package package) => 15m + (package.WeightKg * 2m);
}

/// <summary>ConcreteStrategy: flat $10 regardless of weight (a completely different rule)</summary>
public class FlatRateShipping : IShippingStrategy
{
    public string Name => "Flat-Rate Shipping";

    public decimal CalculateCost(Package package) => 10m;
}

/// <summary>Context</summary>
public record Package(string ItemName, decimal WeightKg)
{
    // The package doesn't know HOW shipping is calculated - the strategy decides
    public decimal CalculateShipping(IShippingStrategy strategy)
    {
        ArgumentNullException.ThrowIfNull(strategy);

        return strategy.CalculateCost(this);
    }
}
