// Your Cat's Name and Why It's Called That: One Line — entry program.
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+ standard library only. Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Angle: the name is the box she arrived in, and the habit never left —
// one small scene that paints this specific cat.
const LINE =
  "Miso — our grey kitten was found asleep inside the empty miso box we brought her home in; three years on, she still squeezes into shoeboxes half her size, tail spilling out.";

if (LINE.includes("\n")) throw new Error("entry must be one line");
if (LINE.trim() !== LINE) throw new Error("entry must not have leading or trailing spaces");
if (LINE.length < 1 || LINE.length > 280) throw new Error(`entry must be 1-280 chars, got ${LINE.length}`);

writeFileSync(join(outDir, "entry.txt"), LINE + "\n");
console.log(`wrote entry.txt (${LINE.length} chars)`);
