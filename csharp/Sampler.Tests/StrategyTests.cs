using Strategy;

namespace Sampler.Tests;

public class StrategyTests
{
    [Fact]
    public void Package_CalculatesDifferentPricesPerShippingStrategy()
    {
        var package = new Package("Board Game", WeightKg: 3m);

        Assert.Equal(8m, package.CalculateShipping(new StandardShipping()));
        Assert.Equal(21m, package.CalculateShipping(new ExpressShipping()));
        Assert.Equal(10m, package.CalculateShipping(new FlatRateShipping()));
    }

    [Fact]
    public void Package_ThrowsWhenStrategyIsNull()
    {
        var package = new Package("Board Game", WeightKg: 3m);

        Assert.Throws<ArgumentNullException>(() => package.CalculateShipping(null!));
    }
}
