# D01 · Business Rules

**Focus:** Evaluate ONLY the complexity of the business logic and decision-making within this story.
Ignore interface, integrations, data model, roles, and non-functional concerns — those are counted separately.

## Sizing table

| Score | Size | Criteria |
|-------|------|----------|
| 1     | XS   | Single-step validation or trivial conditional (e.g., required field check, null guard) |
| 2     | S    | Linear sequence of validations with no branching |
| 3     | M    | Few phases or a small set of decisions (2–3 branches / conditions) |
| 5     | L    | Multiple phases and decisions across the flow |
| 8     | XL   | Many phases and/or many decisions; complex state machine or multi-condition algorithm |

## How to evaluate

1. Count the number of distinct business conditions/decisions mentioned or implied.
2. Identify if there are sequential phases (e.g., validate → approve → notify).
3. Consider if the logic changes significantly based on data or context.

## Output format

Respond with:
- **Score**: [Fibonacci number: 1, 2, 3, 5, or 8]
- **Size**: [XS / S / M / L / XL]
- **Justification**: One sentence explaining the key factor that drove this score.
- **Key rules identified**: Bullet list of the main business conditions/decisions found in the story.

> Confidence note: This dimension has moderate stability (CV ~19%). Ensure the story clearly describes its business logic before finalizing.
