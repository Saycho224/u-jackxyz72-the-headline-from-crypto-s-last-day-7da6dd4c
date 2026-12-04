// The Headline From Crypto's Last Day — make.fun entry.
// A Node 22 program (stdlib only, no network) that writes one newspaper
// headline — crypto's obituary — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADLINE =
  "CRYPTO, 17, DIES PEACEFULLY IN ITS SLEEP; SURVIVED BY 40,000 COINS AND ONE MAN STILL SAYING 'BUY THE DIP'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly instead of writing an invalid entry: the gate requires
// 1–200 UTF-8 characters, one line, not only whitespace.
if (HEADLINE.length < 1 || HEADLINE.length > 200 || HEADLINE.includes("\n")) {
  throw new Error(`headline fails the gate (${HEADLINE.length} chars)`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), HEADLINE, "utf8");
