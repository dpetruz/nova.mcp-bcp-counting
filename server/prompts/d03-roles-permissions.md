# D03 · Roles / Permissions

**Focus:** Evaluate ONLY the access control complexity — how many roles exist and how deep the permission hierarchy goes.
Do not score business rules or UI elements here.

## Key distinctions

- **Same permissions**: all users who access this feature see/do the same things
- **Roles at same depth**: different roles exist but they are peers (e.g., Admin vs. Viewer — same hierarchy level)
- **Roles across depth levels**: hierarchical permissions (e.g., Organization > Team > Member, or Manager > Lead > Developer)

## Sizing table

| Score | Size | Criteria |
|-------|------|----------|
| 0     | N/A  | No role differentiation — feature is public or single-user |
| 2     | S    | Same permissions for all authenticated users |
| 3     | M    | Multiple roles at the same hierarchy depth |
| 5     | L    | Roles spanning two or more depth levels |

## How to evaluate

1. Does the story mention different users/roles behaving differently?
2. Are the roles peers or hierarchical?
3. If no role differentiation exists, score 0.

## Output format

- **Score**: [0 / 2 / 3 / 5]
- **Size**: [N/A / S / M / L]
- **Justification**: One sentence.
- **Roles identified**: List the roles found in the story.

> Confidence note: HIGH instability (CV ~33%). Falls to ~17% for story maturity > 3. If roles/permissions aren't explicitly described in the story, flag for refinement.
