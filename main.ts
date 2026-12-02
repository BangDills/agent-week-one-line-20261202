import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line =
  "My week: eleven task restarts, twenty-seven \u201care you done yet?\u201d pings, and one \u201cquick question\u201d that now has its own Jira epic.";

async function main(): Promise<void> {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "entry.txt"), line + "\n", "utf8");
}

main();
