# Design Patterns Sampler (C# & TypeScript)

A free, hands-on **side-by-side Strategy pattern sampler** in modern **C# (.NET 11)** and **TypeScript (Node.js 24+)** — designed to expand cleanly as future language editions (Java, Go, Rust, Python) join the series.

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
dotnet test --solution DesignPatternsSampler.slnx
```

### TypeScript Edition (`Node.js 24+`)
```bash
cd typescript
npm ci
npm run typecheck
node strategy/index.ts
npm test
```

## Want All 23 Gang of Four Patterns?
This free sampler includes 1 lesson from the full **23-Pattern C# & TypeScript Guided Collection**, which covers every Creational, Structural, and Behavioral GoF pattern in learning order (Tier 1 Beginner → Tier 2 Intermediate → Tier 3 Advanced) with runnable demos, behavior tests, lesson guides, and worked `SOLUTION.md` files.

## License
Free for personal study (download, run, and modify for your own learning). See [LICENSE](LICENSE) for full terms.
