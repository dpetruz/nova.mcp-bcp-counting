export interface DimensionScore {
  dimension_id: number;
  score: number;
}

export interface BcpPlusResult {
  functional_bcp: number;       // sum of D01–D10
  nfr_bcp: number;              // sum of D11–D13
  total_bcp_plus: number;       // functional + NFR
  nfr_ratio_pct: number;        // (nfr_bcp / total) * 100
  nfr_risk_level: NfrRiskLevel;
  nfr_risk_label: string;
  nfr_risk_action: string;
  dimension_breakdown: DimensionBreakdown[];
  low_confidence_dimensions: number[];
  overall_confidence: "low" | "moderate" | "high";
}

export type NfrRiskLevel = "functional" | "balanced" | "nfr_heavy" | "extreme";

interface DimensionBreakdown {
  id: number;
  score: number;
  group: "functional" | "non-functional";
}

const NFR_DIMENSION_IDS = new Set([11, 12, 13]);
const CRITICAL_CV_DIMENSION_IDS = new Set([4, 5]); // D04, D05

/**
 * Calculate BCP Plus total from an array of dimension scores.
 * NFR ratio thresholds per the whitepaper:
 *   0–15%:  Primarily functional
 *   15–30%: Balanced
 *   30–50%: NFR-heavy → architectural spike recommended
 *   >50%:   Extreme → architectural review required
 */
export function calculateBcpPlus(scores: DimensionScore[]): BcpPlusResult {
  let functional_bcp = 0;
  let nfr_bcp = 0;
  const lowConfidenceDims: number[] = [];
  const breakdown: DimensionBreakdown[] = [];

  for (const { dimension_id, score } of scores) {
    if (score === 0) continue;

    const isNfr = NFR_DIMENSION_IDS.has(dimension_id);
    if (isNfr) {
      nfr_bcp += score;
    } else {
      functional_bcp += score;
    }

    if (CRITICAL_CV_DIMENSION_IDS.has(dimension_id)) {
      lowConfidenceDims.push(dimension_id);
    }

    breakdown.push({
      id: dimension_id,
      score,
      group: isNfr ? "non-functional" : "functional",
    });
  }

  const total_bcp_plus = functional_bcp + nfr_bcp;
  const nfr_ratio_pct =
    total_bcp_plus > 0
      ? Math.round((nfr_bcp / total_bcp_plus) * 1000) / 10
      : 0;

  const { nfr_risk_level, nfr_risk_label, nfr_risk_action } =
    classifyNfrRisk(nfr_ratio_pct);

  const overall_confidence: "low" | "moderate" | "high" =
    lowConfidenceDims.length >= 2
      ? "low"
      : lowConfidenceDims.length === 1
      ? "moderate"
      : "high";

  return {
    functional_bcp,
    nfr_bcp,
    total_bcp_plus,
    nfr_ratio_pct,
    nfr_risk_level,
    nfr_risk_label,
    nfr_risk_action,
    dimension_breakdown: breakdown.sort((a, b) => a.id - b.id),
    low_confidence_dimensions: lowConfidenceDims,
    overall_confidence,
  };
}

function classifyNfrRisk(nfrRatioPct: number): {
  nfr_risk_level: NfrRiskLevel;
  nfr_risk_label: string;
  nfr_risk_action: string;
} {
  if (nfrRatioPct > 50) {
    return {
      nfr_risk_level: "extreme",
      nfr_risk_label: "Extreme NFR load (>50%)",
      nfr_risk_action:
        "Architectural review required before sprint commitment. Consider splitting into functional + NFR spikes.",
    };
  }
  if (nfrRatioPct >= 30) {
    return {
      nfr_risk_level: "nfr_heavy",
      nfr_risk_label: "NFR-heavy (30–50%)",
      nfr_risk_action:
        "Architectural spike recommended. Validate non-functional requirements before committing.",
    };
  }
  if (nfrRatioPct >= 15) {
    return {
      nfr_risk_level: "balanced",
      nfr_risk_label: "Balanced (15–30%)",
      nfr_risk_action: "Normal planning. Monitor NFR delivery during the sprint.",
    };
  }
  return {
    nfr_risk_level: "functional",
    nfr_risk_label: "Primarily functional (0–15%)",
    nfr_risk_action: "Standard delivery. If in a regulated industry, verify NFR ratio isn't hiding requirements.",
  };
}
