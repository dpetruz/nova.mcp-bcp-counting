# D08 · Background Processes

**Focus:** Evaluate ONLY asynchronous or background processing — work that happens outside the synchronous request/response cycle.
Do not score synchronous logic here (that's D01 Business Rules).

## Key distinctions

- **Event-driven**: triggered by a domain event, message queue, or webhook (e.g., "when order is placed, process payment")
- **Scheduled/batch**: runs on a time schedule (e.g., "nightly report generation", "daily reconciliation job")
- **Manual / external independent**: triggered by an operator action or an external system that operates independently (e.g., ETL pipeline, file import triggered by ops team)

## Sizing table

| Score | Size | Criteria |
|-------|------|----------|
| 0     | N/A  | No background or asynchronous processing |
| 3     | M    | Event-driven process (message queue, webhook, domain event) |
| 5     | L    | Scheduled / batch process (cron job, time-based trigger) |
| 8     | XL   | Manually triggered or external independent process (operator ETL, file-based import) |

## How to evaluate

1. Does the story mention any async, background, batch, or scheduled processing?
2. What triggers it — an event, a time schedule, or a manual action?
3. If purely synchronous, score 0.

## Output format

- **Score**: [0 / 3 / 5 / 8]
- **Size**: [N/A / M / L / XL]
- **Justification**: One sentence.
- **Process identified**: Describe the background process and its trigger.

> Confidence note: Moderate stability (CV ~21.4%).
