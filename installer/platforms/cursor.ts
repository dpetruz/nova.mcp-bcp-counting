import { writeFileSync, mkdirSync, existsSync, readFileSync } from "fs";
import { join } from "path";

/**
 * Installs the MCP server config for Cursor.
 * Writes to .cursor/mcp.json in the current working directory.
 */
export function installCursor(serverPath: string, projectDir: string): void {
  const cursorDir = join(projectDir, ".cursor");
  const configPath = join(cursorDir, "mcp.json");

  if (!existsSync(cursorDir)) {
    mkdirSync(cursorDir, { recursive: true });
  }

  let config: Record<string, unknown> = {};
  if (existsSync(configPath)) {
    try {
      config = JSON.parse(readFileSync(configPath, "utf-8"));
    } catch {
      config = {};
    }
  }

  if (!config.mcpServers) config.mcpServers = {};

  (config.mcpServers as Record<string, unknown>)["nova-bcp-counting"] = {
    command: "node",
    args: [serverPath],
    env: {},
  };

  writeFileSync(configPath, JSON.stringify(config, null, 2), "utf-8");

  console.log(`✅ Cursor: wrote MCP config to ${configPath}`);
  console.log(`   Restart Cursor to activate the server.`);
}
