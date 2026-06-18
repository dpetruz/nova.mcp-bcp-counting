# D09 · Notifications

**Focus:** Count ONLY outbound notifications — messages sent to users or systems as a result of an event or action.
Each unique combination of (notification type × triggering event) = 1 point.

## What counts as a notification?

- Email sent to user after an action
- Push notification to mobile device
- SMS message
- In-app notification / alert
- Webhook call to an external system
- System-to-system notification (e.g., event published to a topic)

## Scoring rule

**Score = number of distinct (notification type × event) pairs**

Each one adds XS = 1 point.

### Examples

| Scenario | Score |
|----------|-------|
| No notifications | 0 |
| 1 email sent on order confirmation | 1 |
| Email + push notification on order confirmation | 2 |
| Email on order placed + email on order shipped | 2 |
| Email + push on order placed + email on order shipped | 3 |

## How to evaluate

1. List every notification mentioned or implied in the story.
2. For each, identify: what type (email/push/SMS/etc.) and what triggers it.
3. Count distinct pairs.

## Output format

- **Score**: [0, 1, 2, 3, ...]
- **Justification**: "X notifications: [list them]"
- **Notifications identified**: Table with Type | Trigger for each.

> Confidence note: STABLE (CV ~13.5%). One of the most reliable dimensions to score.
