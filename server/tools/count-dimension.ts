import { getDimensionGuide } from "./get-dimension-guide.js";

export interface DimensionCountResult {
  dimension_id: number;
  dimension_code: string;
  dimension_name: string;
  group: string;
  score: number;
  size: string;
  cv_pct: number;
  cv_status: string;
  low_confidence: boolean;
  prompt: string;         // the per-dimension prompt for the LLM to use
  sizing_table: Array<{ size: string; score: number; criteria: string }>;
  when_to_apply: string;
  cv_note: string;
}

const SIZE_LABELS: Record<number, string> = {
  0: "N/A",
  1: "XS",
  2: "S",
  3: "M",
  5: "L",
  8: "XL",
};

const VALID_SCORES = new Set([0, 1, 2, 3, 5, 8]);

/**
 * Returns everything the LLM needs to count a single BCP Plus dimension.
 * The LLM uses the returned `prompt` to evaluate the story, then submits
 * the score back via save-story-count.
 */
export function getCountingContext(dimensionId: number): DimensionCountResult {
  if (dimensionId < 1 || dimensionId > 13) {
    throw new Error(`Invalid dimension ID ${dimensionId}. Must be 1–13.`);
  }

  const guide = getDimensionGuide(dimensionId);
  const lowConfidence = guide.cv_status === "critical";

  return {
    dimension_id: guide.id,
    dimension_code: guide.code,
    dimension_name: guide.name,
    group: guide.group,
    score: 0,           // placeholder — LLM fills this in
    size: "TBD",
    cv_pct: guide.cv_pct,
    cv_status: guide.cv_status,
    low_confidence: lowConfidence,
    prompt: guide.prompt,
    sizing_table: guide.sizing,
    when_to_apply: guide.when_to_apply,
    cv_note: guide.cv_note,
  };
}

export function validateScore(score: number): boolean {
  return VALID_SCORES.has(score);
}

export function scoreToSize(score: number): string {
  return SIZE_LABELS[score] ?? "Unknown";
}
