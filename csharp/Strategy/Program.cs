using Strategy;

var package = new Package("Board Game", WeightKg: 3m);

// Swap strategies on the same package to compare calculated prices
IShippingStrategy[] strategies =
[
    new StandardShipping(),
    new ExpressShipping(),
    new FlatRateShipping()
];

foreach (var strategy in strategies)
{
    var cost = package.CalculateShipping(strategy);
    Console.WriteLine($"{package.ItemName} ({package.WeightKg} kg) via {strategy.Name}: ${cost}");
}
