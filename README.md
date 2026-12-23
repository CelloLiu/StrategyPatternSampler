# Strategy Pattern Sampler (C# & TypeScript)

A free, hands-on **side-by-side Strategy pattern sampler** in modern **C# (.NET 11)** and **TypeScript (Node.js 24+)**. Possible future editions include JavaScript, Java, Go, Rust, and Python.

Both editions solve the exact same shipping-cost problem with the same inputs, exercise, and expected output so you can directly compare how each language expresses the **Strategy** pattern naturally (interfaces and concrete classes in C# vs. typed functions in TypeScript) — complete with runnable demos, focused unit tests, an exercise, and a worked solution (`SOLUTION.md`).

## Included Lesson

| Pattern | Category | Story | C# Edition | TypeScript Edition |
|---|---|---|---|---|
| **Strategy** | Behavioral | Swaps shipping cost rules (`Standard`, `Express`, `Flat-Rate`) on the same package. | [Guide](csharp/Strategy/README.md) · [Code](csharp/Strategy/Implementation.cs) · [Solution](csharp/Strategy/SOLUTION.md) | [Guide](typescript/strategy/README.md) · [Code](typescript/strategy/implementation.ts) · [Solution](typescript/strategy/SOLUTION.md) |

## Quick Start

### C# Edition (`.NET 11 SDK`)
```bash
cd csharp
dotnet run --project Strategy
dotnet test --solution StrategyPatternSampler.slnx
```

New to modern C# syntax (`record`, `=>`, `5m`, `[ ... ]`)? See the [C# syntax quick reference](csharp/Strategy/README.md#c-syntax-used-in-the-video) or watch the [4-minute C# video walkthrough](https://youtu.be/beoT-5JqScw).

### TypeScript Edition (`Node.js 24+`)
```bash
cd typescript
npm ci
npm run typecheck
node strategy/index.ts
npm test
```

## Ready to Learn Another Design Pattern?

### The Decorator Pattern in C# (Paid, from US$2.99)
How do you add new behavior to an existing object without changing its original class? Learn how to build an ice cream order, stack toppings one layer at a time, and see why wrapping order matters — with an animated walkthrough (4:26 core lesson + 7:42 extended cut bonus), runnable `.NET 11` code, an included xUnit v3 test, exercises, and worked solutions:

- **[Explore the Decorator Pattern in C# on Gumroad](https://celloist81.gumroad.com/l/decorator-pattern-csharp?utm_source=github&utm_medium=readme&utm_campaign=decorator-lesson)**
  - Workbook Code only — **US$2.99**
  - Video Only (4:26 core + 7:42 extended) — **US$3.99**
  - Video + Workbook Code — **US$5.99** *(Best Value)*

### The Factory Method Pattern in C# (Paid, from US$2.99)
How do you add a new notification channel (Email, SMS, Slack) without editing the shared `Send()` method? Learn how one base class keeps the sending steps in one place while each subclass decides which notification to create — with an animated walkthrough (4:35 core lesson + 7:08 extended cut bonus), runnable `.NET 11` code, an included xUnit v3 test, exercises, and worked solutions:

- **[Explore the Factory Method Pattern in C# on Gumroad](https://celloist81.gumroad.com/l/factory-method-pattern-csharp?utm_source=github&utm_medium=readme&utm_campaign=factory-method-lesson)**
  - Workbook Code only — **US$2.99**
  - Video Only (4:35 core + 7:08 extended) — **US$3.99**
  - Video + Workbook Code — **US$5.99** *(Best Value)*

## Want All 23 Gang of Four Patterns?
This free sampler includes 1 lesson from the full **23 Design Patterns Workbook (C# & TypeScript)**, covering every Creational, Structural, and Behavioral GoF pattern across three progressive difficulty tiers — with runnable demos, automated tests, lesson guides, and 23 worked `SOLUTION.md` files:

- **Get the full workbooks on Gumroad:** [23 Design Patterns Workbook (C# & TypeScript)](https://celloist81.gumroad.com/l/design-patterns-workbook)
  - C# Edition (.NET 11) — **US$29.99**
  - TypeScript Edition (Node.js 24+) — **US$29.99**
  - C# + TypeScript Bundle — **US$49.99** *(Save US$9.99 compared to buying both editions separately)*

## License
Free for personal study (download, run, and modify for your own learning). See [LICENSE](LICENSE) for full terms.
