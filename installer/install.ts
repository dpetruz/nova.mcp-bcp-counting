#!/usr/bin/env node
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { existsSync } from "fs";
import { installVscode } from "./platforms/vscode.js";
import { installClaudeCode } from "./platforms/claude-code.js";
import { installCursor } from "./platforms/cursor.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Path to the compiled server entry point
const SERVER_DIST = resolve(__dirname, "../server/index.js");
const PROJECT_DIR = process.cwd();

function detectPlatform(): string | null {
  // Check for --platform flag
  const flag = process.argv.find((a) => a.startsWith("--platform="));
  if (flag) return flag.split("=")[1];

  const platformArg = process.argv.indexOf("--platform");
  if (platformArg !== -1 && process.argv[platformArg + 1]) {
    return process.argv[platformArg + 1];
  }

  // Auto-detect from environment
  if (existsSync(resolve(PROJECT_DIR, ".vscode"))) return "vscode";
  if (existsSync(resolve(PROJECT_DIR, ".cursor"))) return "cursor";

  return null;
}

function printUsage() {
  console.log(`
nova.mcp-bcp-counting — BCP Plus MCP Server Installer

Usage:
  npx nova.mcp-bcp-counting --platform <platform>

Platforms:
  vscode       Install for VSCode (.vscode/mcp.json)
  claude-code  Install for Claude Code (via 'claude mcp add')
  cursor       Install for Cursor (.cursor/mcp.json)

Examples:
  npx nova.mcp-bcp-counting --platform vscode
  npx nova.mcp-bcp-counting --platform claude-code
  npx nova.mcp-bcp-counting --platform cursor
`);
}

async function main() {
  console.log("\n🧮 nova.mcp-bcp-counting — BCP Plus Counting MCP Server\n");

  if (!existsSync(SERVER_DIST)) {
    console.error(`❌ Server not built. Run 'npm run build' first.`);
    process.exit(1);
  }

  let platform = detectPlatform();

  if (!platform) {
    // Interactive prompt if no platform specified
    const { createInterface } = await import("readline");
    const rl = createInterface({ input: process.stdin, output: process.stdout });

    platform = await new Promise<string>((resolve) => {
      rl.question(
        "Which platform?\n  [1] VSCode\n  [2] Claude Code\n  [3] Cursor\n  [4] All\n\nChoice: ",
        (answer) => {
          rl.close();
          const map: Record<string, string> = {
            "1": "vscode",
            "2": "claude-code",
            "3": "cursor",
            "4": "all",
          };
          resolve(map[answer.trim()] ?? "vscode");
        }
      );
    });
  }

  try {
    if (platform === "vscode" || platform === "all") {
      installVscode(SERVER_DIST, PROJECT_DIR);
    }
    if (platform === "claude-code" || platform === "all") {
      installClaudeCode(SERVER_DIST);
    }
    if (platform === "cursor" || platform === "all") {
      installCursor(SERVER_DIST, PROJECT_DIR);
    }

    console.log(`\n🎉 Installation complete!`);
    console.log(`\nUsage in Claude:`);
    console.log(`  1. Open a story or epic in your editor`);
    console.log(`  2. Ask Claude: "Count the BCP Plus for this story"`);
    console.log(`  3. Claude will: assess maturity → count each dimension → calculate total → save result\n`);

  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`\n❌ Installation failed: ${message}`);
    printUsage();
    process.exit(1);
  }
}

main();
