# D07 · New Domain Entities

**Focus:** Count ONLY the net-new structural changes to the data model — new entities or significant new attributes/relationships on existing ones.
This dimension is ADDITIVE to D06 (Domain Entities). Score only what is NEW, not what already exists.

## What qualifies?

- A brand-new entity (new table, collection, or aggregate root)
- New attributes added to an existing entity that represent a structural change (not just a new column for a minor field)
- New relationships between entities (new foreign keys, embedded documents, join tables)

## What does NOT qualify?

- Reading from or updating values in existing attributes (covered by D06)
- Renaming or cosmetic changes
- Temporary/transient data structures

## Sizing table

| Score | Size | Criteria |
|-------|------|----------|
| 0     | N/A  | No new entities or structural model changes |
| 3     | M    | New attributes or relationships on up to 3 existing entities (no new tables) |
| 5     | L    | Up to 3 brand-new entities added to the domain model |

> Note: There is no XS, S, or XL in this dimension.

## How to evaluate

1. Does the story require creating new database tables, collections, or aggregates?
2. Does it require adding significant new fields/relationships to existing entities?
3. If neither, score 0.

## Output format

- **Score**: [0 / 3 / 5]
- **Size**: [N/A / M / L]
- **Justification**: One sentence.
- **New model changes identified**: Describe the structural additions.

> Confidence note: Moderate stability (CV ~24.8%).
