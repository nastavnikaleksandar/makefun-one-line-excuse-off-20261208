import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry frozen after the anchor line was witnessed in this session.
const ENTRY =
  "I fed Kafka a single poison-pill event, retention replayed it to every consumer for 30 days, and we rebranded the outage eventual consistency.";

const MAX_CHARS = 180;
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry length ${ENTRY.length} outside 1..${MAX_CHARS}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
