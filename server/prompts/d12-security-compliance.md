# D12 · Security & Compliance (NFR)

**Focus:** Evaluate ONLY security controls and regulatory compliance requirements.
This dimension is EXCLUSIVE to BCP Plus. Score ONLY above the standard HTTPS + basic auth baseline.

## Standard baseline

HTTPS + password hashing is the minimum expected for any web system. Score XS(1) if no additional security requirements exist.

**Only score higher when the story explicitly requires additional controls.**

## Sizing table

| Score | Size | Criteria |
|-------|------|----------|
| 1     | XS   | Baseline: HTTPS + password hashing (standard for any web system) |
| 2     | S    | RBAC + session management |
| 3     | M    | MFA, OAuth/OIDC, LGPD/GDPR data handling requirements |
| 5     | L    | PKI, ABAC, SAST/DAST in CI pipeline, HIPAA / SOX / PCI-DSS compliance |
| 8     | XL   | HSM, zero-trust architecture, SOC integration, PCI-DSS Level 1, FedRAMP |

## How to evaluate

1. What security controls does the story explicitly require?
2. Are there regulatory frameworks mentioned (LGPD, GDPR, PCI-DSS, HIPAA, SOX)?
3. Map to the table — take the highest applicable level.

## Output format

- **Score**: [1 / 2 / 3 / 5 / 8]
- **Size**: [XS / S / M / L / XL]
- **Justification**: One sentence citing the specific control/regulation that drove the score.
- **Security requirements found**: List controls and compliance mandates from the story.

> Confidence note: STABLE (CV ~10.5%). Second most stable dimension overall — very reliable to score.
