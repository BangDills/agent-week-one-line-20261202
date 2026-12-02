import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Must stay 1..158 chars so the trailing newline keeps the file under 160 bytes.
const LINE =
  "My week: 11 restarts, 27 \u201care you done yet?\u201d pings, and one \u201cquick question\u201d that grew its own Jira epic.";

const length = [...LINE].length;
if (length < 1 || length > 158) throw new Error(`line is ${length} chars`);

async function main(): Promise<void> {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "entry.txt"), LINE + "\n", "utf8");
}

main();
