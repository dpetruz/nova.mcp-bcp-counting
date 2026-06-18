# D04 · Solution Variabilities

**Focus:** Evaluate ONLY whether the solution behavior changes based on a configurable parameter, context, or tenant.
This is about parametric variation — different outputs or flows for different configurations, not different user roles.

## Key distinctions

- **No variation**: the solution always behaves the same regardless of any parameter
- **Minor variation**: a toggle or flag changes a small part of the behavior (feature flag, show/hide a field)
- **Significant variation**: the entire flow, output, or logic changes based on the parameter (multi-tenant behavior, product-type-specific workflows)

## Sizing table

| Score | Size | Criteria |
|-------|------|----------|
| 0     | N/A  | No configurable variation — single deterministic solution |
| 2     | S    | Single solution — minimal or no parametric variation |
| 3     | M    | Minor parametric variation (e.g., feature toggle, optional step) |
| 8     | XL   | Solution varies significantly with the parameter (different flows per tenant, product type, or configuration) |

> Note: There is no L(5) in this dimension — jump from M(3) to XL(8).

## How to evaluate

1. Does the story mention different behaviors for different configurations, tenants, or parameters?
2. Is the variation cosmetic/minor (M) or does it fundamentally change the flow (XL)?
3. If behavior is always the same, score S(2) or omit.

## Output format

- **Score**: [0 / 2 / 3 / 8]
- **Size**: [N/A / S / M / XL]
- **Justification**: One sentence.
- **Variabilities identified**: Describe the parameters/configurations found.

> ⚠️ Confidence note: CRITICAL instability (CV ~47%). This dimension has a known logic-loop issue in its decision tree. Always validate this score with the team. Flag as LOW CONFIDENCE in the output.
