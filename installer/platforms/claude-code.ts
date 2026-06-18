import { execSync } from "child_process";

/**
 * Installs the MCP server for Claude Code via `claude mcp add`.
 */
export function installClaudeCode(serverPath: string): void {
  const command = `claude mcp add nova-bcp-counting node "${serverPath}"`;

  try {
    execSync(command, { stdio: "inherit" });
    console.log(`✅ Claude Code: MCP server registered as "nova-bcp-counting"`);
    console.log(`   Use it in any Claude Code session — tools are available automatically.`);
  } catch (err) {
    console.error(`❌ Claude Code install failed. Is 'claude' CLI installed?`);
    console.error(`   Run manually: ${command}`);
    throw err;
  }
}
