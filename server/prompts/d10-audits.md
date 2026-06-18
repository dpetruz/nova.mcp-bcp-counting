# D10 · Audits

**Focus:** Count ONLY entities whose changes must be tracked for audit trail, compliance, or traceability purposes.
Score XS = 1 point per audited entity.

## What qualifies?

- An entity whose create/update/delete operations must be logged with: who did it, when, and what changed
- Regulatory or compliance-driven audit trails
- Business-driven change history (e.g., "show history of all changes to this contract")

## What does NOT qualify?

- Application-level logging (errors, debug logs) — that's infrastructure
- Read operations — auditing typically tracks writes
- Generic event logging not tied to a specific entity

## Scoring rule

**Score = number of distinct entities that require an audit trail**

Each one adds XS = 1 point.

### Examples

| Scenario | Score |
|----------|-------|
| No audit requirements | 0 |
| Audit changes to User entity | 1 |
| Audit changes to User and Order entities | 2 |
| Audit User, Order, and Payment entities | 3 |

## How to evaluate

1. Does the story mention audit trail, change history, logging for compliance, or traceability?
2. List every entity that needs to be audited.
3. Count them.

## Output format

- **Score**: [0, 1, 2, 3, ...]
- **Justification**: "X entities require audit: [list them]"
- **Audited entities identified**: List each entity with the audit reason.

> Confidence note: STABLE (CV ~13.2%). Second most reliable dimension.
