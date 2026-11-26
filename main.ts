import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// A proposal filed as paperwork.
const line = "I would like to marry you. I have already claimed you as a dependent on my taxes.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
