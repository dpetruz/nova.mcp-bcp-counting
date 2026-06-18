import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { join, resolve } from "path";

export interface StoryCount {
  story_id: string;
  story_title: string;
  story_text: string;
  maturity_score: number;
  dimension_scores: Array<{ dimension_id: number; score: number; size: string; justification?: string }>;
  functional_bcp: number;
  nfr_bcp: number;
  total_bcp_plus: number;
  nfr_ratio_pct: number;
  overall_confidence: string;
  low_confidence_dimensions: number[];
  counted_at: string;
  counted_by?: string;
  project?: string;
  sprint?: string;
  notes?: string;
}

export interface ProjectMetrics {
  project: string;
  stories: StoryCount[];
  summary: {
    story_count: number;
    total_bcp: number;
    avg_bcp_per_story: number;
    avg_nfr_ratio_pct: number;
    last_updated: string;
  };
}

/**
 * Save a story BCP Plus count to the local project metrics file.
 * Creates .bcp/counts.json in the current working directory if it doesn't exist.
 */
export function saveStoryCount(
  story: StoryCount,
  outputDir?: string
): { saved: boolean; file_path: string; project_total_bcp: number } {
  const dir = resolve(outputDir ?? process.cwd(), ".bcp");
  const filePath = join(dir, "counts.json");

  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }

  let metrics: ProjectMetrics;

  if (existsSync(filePath)) {
    const raw = readFileSync(filePath, "utf-8");
    metrics = JSON.parse(raw) as ProjectMetrics;
  } else {
    metrics = {
      project: story.project ?? "unnamed-project",
      stories: [],
      summary: {
        story_count: 0,
        total_bcp: 0,
        avg_bcp_per_story: 0,
        avg_nfr_ratio_pct: 0,
        last_updated: new Date().toISOString(),
      },
    };
  }

  // Replace existing story if same ID
  const existingIdx = metrics.stories.findIndex((s) => s.story_id === story.story_id);
  if (existingIdx >= 0) {
    metrics.stories[existingIdx] = story;
  } else {
    metrics.stories.push(story);
  }

  // Recalculate summary
  const stories = metrics.stories;
  const totalBcp = stories.reduce((sum, s) => sum + s.total_bcp_plus, 0);
  const avgNfr =
    stories.length > 0
      ? Math.round((stories.reduce((sum, s) => sum + s.nfr_ratio_pct, 0) / stories.length) * 10) / 10
      : 0;

  metrics.summary = {
    story_count: stories.length,
    total_bcp: totalBcp,
    avg_bcp_per_story: stories.length > 0 ? Math.round((totalBcp / stories.length) * 10) / 10 : 0,
    avg_nfr_ratio_pct: avgNfr,
    last_updated: new Date().toISOString(),
  };

  writeFileSync(filePath, JSON.stringify(metrics, null, 2), "utf-8");

  return {
    saved: true,
    file_path: filePath,
    project_total_bcp: totalBcp,
  };
}

/**
 * Read the project metrics file and return a summary.
 */
export function readProjectMetrics(outputDir?: string): ProjectMetrics | null {
  const dir = resolve(outputDir ?? process.cwd(), ".bcp");
  const filePath = join(dir, "counts.json");

  if (!existsSync(filePath)) return null;

  const raw = readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as ProjectMetrics;
}
