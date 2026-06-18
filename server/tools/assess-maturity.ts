export interface MaturityResult {
  score: number;           // 1–5
  label: string;
  confidence: "low" | "moderate" | "high";
  expected_cv: string;
  warning: string | null;
  signals: MaturitySignal[];
  recommendation: string;
}

interface MaturitySignal {
  signal: string;
  present: boolean;
  description: string;
}

/**
 * Assess the maturity of a user story using heuristic signals.
 * Maturity is a strong predictor of counting reliability:
 *   - mat < 3:  CV ~39.5% (unreliable)
 *   - mat = 3:  CV ~15.5% (moderate)
 *   - mat > 3:  CV ~12.2% (reliable)
 */
export function assessStoryMaturity(storyText: string): MaturityResult {
  const text = storyText.toLowerCase();

  const signals: MaturitySignal[] = [
    {
      signal: "has_actor",
      present: /\b(as a|as an|como um|como uma|user|usuário|admin|developer|manager)\b/.test(text),
      description: "Story has a defined actor/role",
    },
    {
      signal: "has_acceptance_criteria",
      present: /\b(acceptance criteria|critério|given|when|then|dado que|quando|então|should|deve|must|precisa)\b/.test(text),
      description: "Story has acceptance criteria or testable conditions",
    },
    {
      signal: "has_business_context",
      present: /\b(so that|in order to|para que|porque|business|negócio|objetivo|goal|value|valor)\b/.test(text),
      description: "Story explains the business value or 'why'",
    },
    {
      signal: "has_defined_scope",
      present: /\b(should not|must not|out of scope|não deve|fora do escopo|exclud|exclu)\b/.test(text),
      description: "Story defines what is out of scope",
    },
    {
      signal: "has_data_details",
      present: /\b(field|campo|attribute|atributo|entity|entidade|table|tabela|data|dado|model|modelo)\b/.test(text),
      description: "Story references specific data fields or entities",
    },
  ];

  const presentCount = signals.filter((s) => s.present).length;

  // Score 1–5 based on signals present
  const score = Math.max(1, Math.min(5, presentCount + 1));

  const maturityLabels: Record<number, string> = {
    1: "Very immature — rough idea only",
    2: "Immature — missing most details",
    3: "Moderate — usable but incomplete",
    4: "Mature — well-specified",
    5: "Very mature — fully detailed",
  };

  let confidence: "low" | "moderate" | "high";
  let expected_cv: string;
  let warning: string | null = null;

  if (score < 3) {
    confidence = "low";
    expected_cv = "~39.5%";
    warning =
      "⚠️ Story maturity is below 3. BCP counting at this stage has ~3× more variance than mature stories. " +
      "Strongly recommended: refine the story before counting, or treat the result as a rough estimate only.";
  } else if (score === 3) {
    confidence = "moderate";
    expected_cv = "~15.5%";
    warning =
      "Story maturity is acceptable but not optimal. Consider adding acceptance criteria and data details before sprint commitment.";
  } else {
    confidence = "high";
    expected_cv = "~12.2%";
    warning = null;
  }

  const recommendations: Record<number, string> = {
    1: "Define the actor, the action, and the business value before counting.",
    2: "Add acceptance criteria and define the key entities involved.",
    3: "Add out-of-scope definition and specific data field details to reach maturity 4.",
    4: "Story is ready for BCP counting. Minor improvements can reduce variance further.",
    5: "Story is fully mature. BCP count will be highly reliable.",
  };

  return {
    score,
    label: maturityLabels[score],
    confidence,
    expected_cv,
    warning,
    signals,
    recommendation: recommendations[score],
  };
}
