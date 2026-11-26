import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line (revised): tighter, no comma — the confession lands on the first read,
// and "between floors" is ground only an elevator can stand on.
const LINE =
  "I've heard more confessions between floors than the priest on the ground floor.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
