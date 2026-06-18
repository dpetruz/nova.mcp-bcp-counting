#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";

import { assessStoryMaturity } from "./tools/assess-maturity.js";
import { getCountingContext, scoreToSize } from "./tools/count-dimension.js";
import { calculateBcpPlus } from "./tools/calculate-bcp-plus.js";
import { getDimensionGuide, listDimensions } from "./tools/get-dimension-guide.js";
import { getDecompositionGuide } from "./tools/decompose-epic.js";
import { saveStoryCount, readProjectMetrics } from "./tools/save-story-count.js";

// ── Tool definitions ─────────────────────────────────────────────────────────

const TOOLS: Tool[] = [
  {
    name: "assess_story_maturity",
    description:
      "Assess the maturity of a user story before BCP counting. " +
      "Returns a maturity score (1–5), confidence level, and expected CV%. " +
      "Stories below maturity 3 have ~3× more counting variance — surface this before committing to a sprint.",
    inputSchema: {
      type: "object",
      properties: {
        story_text: {
          type: "string",
          description: "The full text of the user story, including title, description, and acceptance criteria if available.",
        },
      },
      required: ["story_text"],
    },
  },
  {
    name: "get_dimension_guide",
    description:
      "Get the sizing criteria, per-dimension prompt, and CV stability data for a specific BCP Plus dimension (1–13). " +
      "Use this to understand how to score a dimension before counting. " +
      "Dimensions 1–10 are functional; 11–13 are non-functional (BCP Plus exclusive).",
    inputSchema: {
      type: "object",
      properties: {
        dimension_id: {
          type: "number",
          description: "Dimension number (1–13). D1–D10 functional, D11–D13 non-functional.",
        },
      },
      required: ["dimension_id"],
    },
  },
  {
    name: "list_dimensions",
    description:
      "List all 13 BCP Plus dimensions with their name, group (functional/non-functional), and CV stability status. " +
      "Use this to get an overview before starting a counting session.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "count_dimension",
    description:
      "Get the counting context for a specific dimension — the per-dimension prompt, sizing table, and stability metadata. " +
      "After calling this, use the returned prompt to evaluate the story and determine the score. " +
      "Call this once per dimension, in order from D01 to D13. Skip dimensions that do not apply.",
    inputSchema: {
      type: "object",
      properties: {
        dimension_id: {
          type: "number",
          description: "Dimension number (1–13).",
        },
      },
      required: ["dimension_id"],
    },
  },
  {
    name: "calculate_bcp_plus",
    description:
      "Calculate the BCP Plus total from an array of dimension scores. " +
      "Returns functional BCP, NFR BCP, total BCP Plus, NFR ratio%, and risk classification. " +
      "Call this after scoring all applicable dimensions.",
    inputSchema: {
      type: "object",
      properties: {
        scores: {
          type: "array",
          description: "Array of dimension scores.",
          items: {
            type: "object",
            properties: {
              dimension_id: { type: "number", description: "Dimension ID (1–13)" },
              score: { type: "number", description: "Fibonacci score: 0, 1, 2, 3, 5, or 8" },
            },
            required: ["dimension_id", "score"],
          },
        },
      },
      required: ["scores"],
    },
  },
  {
    name: "decompose_epic",
    description:
      "Get guidance for decomposing an epic or large feature into well-sized user stories before BCP counting. " +
      "Returns decomposition principles, dimension-based split signals, a story template, and maturity checklist. " +
      "Use this at the start of a planning session when the input is an epic, not yet individual stories.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "save_story_count",
    description:
      "Persist the BCP Plus count for a story to the local project metrics file (.bcp/counts.json). " +
      "Updates project summary (total BCP, avg BCP/story, avg NFR ratio). " +
      "Call this after calculate_bcp_plus to record the result.",
    inputSchema: {
      type: "object",
      properties: {
        story_id: { type: "string", description: "Unique identifier for the story (e.g., PROJ-123)" },
        story_title: { type: "string", description: "Short title of the story" },
        story_text: { type: "string", description: "Full story text" },
        maturity_score: { type: "number", description: "Maturity score from assess_story_maturity (1–5)" },
        dimension_scores: {
          type: "array",
          description: "Array of dimension scores with justifications",
          items: {
            type: "object",
            properties: {
              dimension_id: { type: "number" },
              score: { type: "number" },
              size: { type: "string" },
              justification: { type: "string" },
            },
            required: ["dimension_id", "score", "size"],
          },
        },
        functional_bcp: { type: "number" },
        nfr_bcp: { type: "number" },
        total_bcp_plus: { type: "number" },
        nfr_ratio_pct: { type: "number" },
        overall_confidence: { type: "string" },
        low_confidence_dimensions: { type: "array", items: { type: "number" } },
        project: { type: "string", description: "Project name or code (optional)" },
        sprint: { type: "string", description: "Sprint identifier (optional)" },
        notes: { type: "string", description: "Additional notes (optional)" },
      },
      required: [
        "story_id", "story_title", "story_text", "maturity_score",
        "dimension_scores", "functional_bcp", "nfr_bcp",
        "total_bcp_plus", "nfr_ratio_pct", "overall_confidence",
        "low_confidence_dimensions",
      ],
    },
  },
  {
    name: "get_project_metrics",
    description:
      "Read the current project BCP metrics from .bcp/counts.json. " +
      "Returns all story counts, project totals, and H/BCP tracking data.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];

// ── Server setup ─────────────────────────────────────────────────────────────

const server = new Server(
  { name: "nova.mcp-bcp-counting", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "assess_story_maturity": {
        const { story_text } = args as { story_text: string };
        const result = assessStoryMaturity(story_text);
        return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
      }

      case "get_dimension_guide": {
        const { dimension_id } = args as { dimension_id: number };
        const guide = getDimensionGuide(dimension_id);
        return { content: [{ type: "text", text: JSON.stringify(guide, null, 2) }] };
      }

      case "list_dimensions": {
        const dims = listDimensions();
        return { content: [{ type: "text", text: JSON.stringify(dims, null, 2) }] };
      }

      case "count_dimension": {
        const { dimension_id } = args as { dimension_id: number };
        const ctx = getCountingContext(dimension_id);
        return { content: [{ type: "text", text: JSON.stringify(ctx, null, 2) }] };
      }

      case "calculate_bcp_plus": {
        const { scores } = args as { scores: Array<{ dimension_id: number; score: number }> };
        const result = calculateBcpPlus(scores);
        return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
      }

      case "decompose_epic": {
        const guide = getDecompositionGuide();
        return { content: [{ type: "text", text: JSON.stringify(guide, null, 2) }] };
      }

      case "save_story_count": {
        const story = args as unknown as Parameters<typeof saveStoryCount>[0];
        story.counted_at = new Date().toISOString();
        const result = saveStoryCount(story);
        return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
      }

      case "get_project_metrics": {
        const metrics = readProjectMetrics();
        if (!metrics) {
          return {
            content: [{ type: "text", text: JSON.stringify({ message: "No BCP counts found. Run a counting session first." }) }],
          };
        }
        return { content: [{ type: "text", text: JSON.stringify(metrics, null, 2) }] };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return {
      content: [{ type: "text", text: JSON.stringify({ error: message }) }],
      isError: true,
    };
  }
});

// ── Start ─────────────────────────────────────────────────────────────────────

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  // Server running — communicates via stdio
}

main().catch((err) => {
  process.stderr.write(`Fatal error: ${err.message}\n`);
  process.exit(1);
});
