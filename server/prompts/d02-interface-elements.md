# D02 · Interface Elements

**Focus:** Evaluate ONLY the user interface complexity — screens, forms, components, and their interactivity.
Do not score business rules, integrations, or non-functional concerns here.

## Key distinctions

- **Static element**: displays or captures data without changing behavior based on user interaction (labels, simple inputs, read-only fields)
- **Dynamic element**: changes state, content, or visibility based on user actions or data (conditional rendering, real-time validation, interactive tables, wizards)
- **Existing context**: the UI is being added to a screen/component that already exists in the system
- **New context**: a new screen, page, or major component is being created from scratch

## Sizing table

| Score | Size | Criteria |
|-------|------|----------|
| 2     | S    | Up to 5 static elements in an **existing** UI context |
| 3     | M    | Up to 5 static elements in a **new** UI context |
| 5     | L    | Up to 5 dynamic elements in an **existing** UI context |
| 8     | XL   | Up to 5 dynamic elements in a **new** UI context |

> Note: Score 0 (omit dimension) if the story has no user interface (pure API, background job, etc.)

## How to evaluate

1. Is there a UI? If not, omit this dimension.
2. Count the elements the story describes (explicitly or implicitly).
3. Are they static or dynamic?
4. Is this an existing UI context or a new one?

## Output format

- **Score**: [0 / 2 / 3 / 5 / 8]
- **Size**: [N/A / S / M / L / XL]
- **Justification**: One sentence.
- **Elements identified**: Brief list of the UI elements found in the story.

> Confidence note: HIGH instability (CV ~40%). This score is most reliable when story maturity > 3 (CV drops to ~22%). If the story lacks detailed UI description, flag for refinement.
