import { writeFileSync, mkdirSync, existsSync, readFileSync } from "fs";
import { join, resolve } from "path";

/**
 * Installs the MCP server config for VSCode (GitHub Copilot / MCP-compatible extensions).
 * Writes to .vscode/mcp.json in the current working directory.
 */
export function installVscode(serverPath: string, projectDir: string): void {
  const vscodeDir = join(projectDir, ".vscode");
  const configPath = join(vscodeDir, "mcp.json");

  if (!existsSync(vscodeDir)) {
    mkdirSync(vscodeDir, { recursive: true });
  }

  let config: Record<string, unknown> = {};
  if (existsSync(configPath)) {
    try {
      config = JSON.parse(readFileSync(configPath, "utf-8"));
    } catch {
      config = {};
    }
  }

  if (!config.servers) config.servers = {};

  (config.servers as Record<string, unknown>)["nova-bcp-counting"] = {
    type: "stdio",
    command: "node",
    args: [serverPath],
    env: {},
  };

  writeFileSync(configPath, JSON.stringify(config, null, 2), "utf-8");

  console.log(`✅ VSCode: wrote MCP config to ${configPath}`);
  console.log(`   Restart VSCode and ensure GitHub Copilot or a MCP-compatible extension is active.`);
}
