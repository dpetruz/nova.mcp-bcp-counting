import dimensionsData from "../data/dimensions.json" with { type: "json" };

export interface DecompositionGuide {
  instructions: string;
  decomposition_principles: string[];
  dimension_hints: DimensionHint[];
  story_template: string;
  maturity_checklist: string[];
  output_format: string;
}

interface DimensionHint {
  id: number;
  name: string;
  question: string;
  split_signal: string;
}

/**
 * Returns guidance for Claude to decompose an epic into well-sized stories.
 * The LLM uses this to guide the decomposition conversation with the DEV.
 *
 * Design principle: stories should be sized so that no single dimension
 * dominates. A story scoring XL on 3+ dimensions is a candidate for splitting.
 */
export function getDecompositionGuide(): DecompositionGuide {
  const dimensionHints: DimensionHint[] = [
    {
      id: 1,
      name: "Business Rules",
      question: "Are there distinct business processes that can be delivered independently?",
      split_signal: "If business rules span multiple phases (L/XL), consider one story per phase.",
    },
    {
      id: 2,
      name: "Interface Elements",
      question: "Can the UI be delivered in layers (static first, dynamic later)?",
      split_signal: "Static UI + basic data display is one story; dynamic/interactive features are another.",
    },
    {
      id: 3,
      name: "Roles / Permissions",
      question: "Can you deliver the feature for one role first, then add others?",
      split_signal: "Multi-level role hierarchies often warrant a dedicated permissions story.",
    },
    {
      id: 4,
      name: "Solution Variabilities",
      question: "Can you deliver the base solution first, then add configurability?",
      split_signal: "XL variability almost always should be a separate configuration/multi-tenant story.",
    },
    {
      id: 5,
      name: "Boundaries",
      question: "Can the feature work with a stub/mock of external services first?",
      split_signal: "Integration with ethereal (XL) services should be its own story with dedicated error handling.",
    },
    {
      id: 8,
      name: "Background Processes",
      question: "Can the synchronous path be delivered first, with async processing added later?",
      split_signal: "Background/batch processes are natural candidates for separate stories.",
    },
    {
      id: 11,
      name: "Quality Attributes",
      question: "Are there performance or reliability requirements that require separate engineering work?",
      split_signal: "Non-standard performance targets (L/XL) often warrant a performance engineering story.",
    },
    {
      id: 12,
      name: "Security & Compliance",
      question: "Are there compliance requirements that span multiple features?",
      split_signal: "L/XL security controls (PKI, ABAC, audit pipelines) should be cross-cutting stories.",
    },
  ];

  return {
    instructions: `You are helping decompose an epic into well-sized user stories for BCP Plus counting.

Follow these steps:
1. Read the epic description carefully.
2. Identify the main user journeys or functional areas.
3. Apply the INVEST criteria: Independent, Negotiable, Valuable, Estimable, Small, Testable.
4. Use the dimension hints below to identify natural split points.
5. Each story should ideally score no higher than M(3) or L(5) on most dimensions.
6. Stories scoring XL(8) on 3+ dimensions are candidates for further splitting.
7. For each proposed story, describe: the actor, the action, the business value, and the key dimensions it will touch.`,

    decomposition_principles: [
      "Vertical slice: each story delivers end-to-end value, not a technical layer",
      "Size target: aim for stories in the 5–15 BCP range (median from the 43-story baseline is 12 BCP)",
      "Stories > 20 BCP should be reviewed for further decomposition",
      "Stories < 3 BCP may be too small — consider merging with related stories",
      "NFR stories: D11/D12/D13 requirements that are cross-cutting should be explicit stories",
      "Integration stories: each significant external boundary (D05) can be its own story",
      "Data model stories: significant new entities (D07 = L) are good candidates for separation",
    ],

    dimension_hints: dimensionHints,

    story_template: `## Story: [Title]

**As a** [actor/role]
**I want to** [action/feature]
**So that** [business value]

**Acceptance Criteria:**
- [ ] Given [context], when [action], then [outcome]
- [ ] ...

**Key dimensions (initial estimate):**
- D01 Business Rules: [XS/S/M/L/XL]
- D02 Interface Elements: [N/A or XS/S/M/L/XL]
- D05 Boundaries: [XS/M/L/XL]
- D06 Domain Entities: [XS/S/M/L/XL]
- [other relevant dimensions]

**Estimated BCP range:** [min]–[max]`,

    maturity_checklist: [
      "Actor is defined (who uses this story)",
      "Action is specific (what they do)",
      "Business value is stated (why it matters)",
      "Acceptance criteria are testable (Given/When/Then)",
      "Data fields or entities are named",
      "Out-of-scope is defined",
      "Dependencies on other stories are noted",
    ],

    output_format: `For the epic provided, respond with:
1. **Summary**: Brief description of the epic's scope
2. **Proposed stories**: Numbered list, each with title, actor, action, value, and key dimensions
3. **Splitting rationale**: Why each split point was chosen
4. **Dependencies**: Any ordering constraints between stories
5. **BCP estimate range**: Rough total BCP range for the full epic`,
  };
}
