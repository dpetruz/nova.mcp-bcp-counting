import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join, resolve } from "path";
import dimensionsData from "../data/dimensions.json" with { type: "json" };

const __dirname = dirname(fileURLToPath(import.meta.url));

export interface DimensionGuide {
  id: number;
  code: string;
  name: string;
  group: string;
  cv_pct: number;
  cv_status: string;
  cv_note: string;
  when_to_apply: string;
  sizing: Array<{ size: string; score: number; criteria: string }>;
  prompt: string;
}

export function getDimensionGuide(dimensionId: number): DimensionGuide {
  const dim = dimensionsData.dimensions.find((d) => d.id === dimensionId);
  if (!dim) {
    throw new Error(
      `Dimension ${dimensionId} not found. Valid range: 1–13.`
    );
  }

  const promptPath = resolve(
    __dirname,
    `../prompts/d${String(dimensionId).padStart(2, "0")}-${dim.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")}.md`
  );

  let prompt = "";
  try {
    prompt = readFileSync(promptPath, "utf-8");
  } catch {
    prompt = `Prompt file not found for dimension ${dimensionId}.`;
  }

  return { ...dim, prompt };
}

export function listDimensions() {
  return dimensionsData.dimensions.map((d) => ({
    id: d.id,
    code: d.code,
    name: d.name,
    group: d.group,
    cv_pct: d.cv_pct,
    cv_status: d.cv_status,
  }));
}

export function getFibonacciValues() {
  return dimensionsData.fibonacci;
}
