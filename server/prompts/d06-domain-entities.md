# D06 · Domain Entities

**Focus:** Count ONLY the domain entities (tables, collections, aggregates) the story reads from or writes to.
Include both existing and new entities. Do not count DTOs, view models, or transient objects.

## What counts as a domain entity?

- A persistent data structure with its own identity (e.g., User, Order, Product, Transaction)
- Counted once regardless of how many times it's accessed
- External entities accessed via integrations also count if the story reads/writes them

## Sizing table

| Score | Size | Criteria |
|-------|------|----------|
| 1     | XS   | 1 entity |
| 2     | S    | 2–3 entities |
| 3     | M    | 4–5 entities |
| 5     | L    | 6–7 entities |
| 8     | XL   | More than 7 entities |

## How to evaluate

1. List every distinct domain entity mentioned (explicitly or implied) in the story.
2. Count them.
3. Map to the size table.

## Output format

- **Score**: [1 / 2 / 3 / 5 / 8]
- **Size**: [XS / S / M / L / XL]
- **Justification**: One sentence.
- **Entities identified**: List every domain entity found.

> Confidence note: HIGH instability (CV ~38.6%). Improves significantly on well-specified stories. If entities aren't explicitly named, flag for story refinement.
