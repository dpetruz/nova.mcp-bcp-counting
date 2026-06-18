# D11 · Quality Attributes (NFR)

**Focus:** Evaluate ONLY non-functional quality requirements — performance, reliability, scalability, and availability.
This dimension is EXCLUSIVE to BCP Plus. Score ONLY when requirements EXCEED standard expectations.

## Standard baseline (score 0 / XS)

If the story has no explicit quality requirements beyond what any production system should have (~3s response, 99% uptime), score XS(1) as the baseline.

**Only score higher when the story explicitly states stricter requirements.**

## Sizing table

| Score | Size | Criteria |
|-------|------|----------|
| 1     | XS   | Standard: ~3s response time, 99% uptime — baseline production expectation |
| 2     | S    | <1s response, 99.5% uptime |
| 3     | M    | <500ms response, 99.9% uptime, distributed tracing required |
| 5     | L    | <200ms response, 99.95% uptime, chaos engineering validation required |
| 8     | XL   | <100ms response, 99.99%+ uptime, multi-region active-active deployment |

## How to evaluate

1. Does the story mention specific response time, uptime SLA, throughput, or scalability targets?
2. If yes, find the closest match in the table above.
3. If no explicit requirements, score XS(1) for baseline standard.

## Output format

- **Score**: [1 / 2 / 3 / 5 / 8]
- **Size**: [XS / S / M / L / XL]
- **Justification**: One sentence citing the specific requirement that drove the score.
- **NFR requirements found**: List explicit quality targets from the story.

> Confidence note: Moderate stability (CV ~22.5%). One of the more reliable NFR dimensions.
