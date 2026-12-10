// Shared check: is the apprentice output style the one in effect?
// Settings precedence (highest first): project local, project shared, user.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

function styleIn(path) {
  try { return JSON.parse(readFileSync(path, "utf8")).outputStyle; } catch { return undefined; }
}

export function apprenticeActive() {
  const project = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const home = process.env.CLAUDE_CONFIG_DIR || join(homedir(), ".claude");
  const style =
    styleIn(join(project, ".claude", "settings.local.json")) ??
    styleIn(join(project, ".claude", "settings.json")) ??
    styleIn(join(home, "settings.json"));
  return typeof style === "string" && /apprentice/i.test(style);
}
