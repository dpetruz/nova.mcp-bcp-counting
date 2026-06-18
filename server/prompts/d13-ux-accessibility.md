# D13 · UX & Accessibility (NFR)

**Focus:** Evaluate ONLY usability, accessibility, and internationalization requirements.
This dimension is EXCLUSIVE to BCP Plus and is the MOST STABLE dimension (CV ~9.8%).
Score ONLY above the standard internal-tool baseline.

## Standard baseline

An internal tool with no explicit UX or accessibility requirements = XS(1).
Only score higher when the story explicitly requires accessibility compliance, i18n, or advanced UX patterns.

## Sizing table

| Score | Size | Criteria |
|-------|------|----------|
| 1     | XS   | Standard internal tool — no explicit UX / accessibility requirements |
| 2     | S    | Keyboard navigation support, semantic HTML |
| 3     | M    | PWA capabilities, WCAG 2.0 Level A compliance, support for 1 additional language |
| 5     | L    | WCAG 2.1 Level AA, RTL text support, 3–5 languages |
| 8     | XL   | WCAG 2.1 Level AAA, 10+ languages, voice/gesture interaction, AI-driven personalization |

## How to evaluate

1. Does the story mention accessibility requirements (WCAG level)?
2. Does it mention internationalization (i18n) or language support?
3. Does it mention PWA, voice, gesture, or advanced UX patterns?
4. Map to the highest applicable level.

## Output format

- **Score**: [1 / 2 / 3 / 5 / 8]
- **Size**: [XS / S / M / L / XL]
- **Justification**: One sentence citing the specific UX/a11y requirement that drove the score.
- **UX/a11y requirements found**: List requirements from the story.

> Confidence note: MOST STABLE dimension (CV ~9.8%). Very reliable to score.
