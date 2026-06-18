# D05 · Boundaries

**Focus:** Evaluate ONLY the integration complexity — does this story communicate with systems, services, or devices outside its own module?
Count each distinct external boundary separately if the story touches multiple.

## Key distinctions

- **Self-contained**: no external calls — all data lives within the same module/service
- **Physical device**: integrates with hardware (card reader, printer, scanner, IoT sensor)
- **Remote service / perennial data**: calls an external API or service whose data is stable, cached, or always available (e.g., a reference data service, internal microservice with high availability)
- **Remote service / ethereal data**: calls an external service whose data is real-time, unreliable, or event-driven (e.g., payment gateway, third-party API with variable latency, streaming service)

## Sizing table

| Score | Size | Criteria |
|-------|------|----------|
| 1     | XS   | Self-contained — no external boundary |
| 3     | M    | Physical device integration |
| 5     | L    | Remote service with perennial (stable) data |
| 8     | XL   | Remote service with ethereal (real-time/unreliable) data |

> For multiple boundaries: score the most complex one, then add 1 point per additional boundary.

## How to evaluate

1. List every external system, API, service, or device the story mentions.
2. Classify each as physical device, perennial, or ethereal.
3. Score the highest, then add +1 per additional boundary.

## Output format

- **Score**: [1 / 3 / 5 / 8 or adjusted for multiple boundaries]
- **Size**: [XS / M / L / XL]
- **Justification**: One sentence.
- **Boundaries identified**: List each external system and its type.

> ⚠️ Confidence note: CRITICAL instability (CV ~44.6%). Known scale conflicts in scoring criteria. Always validate with the team. Flag as LOW CONFIDENCE in output.
