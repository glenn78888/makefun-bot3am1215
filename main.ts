import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const STATUS_LINE: string =
  "03:04 STATUS: P&L -14.2%. Averaged down 5 times; liquidation is closer than sunrise. You up, or should I keep improvising?";

function validateStatusLine(line: string): string {
  const charCount = [...line].length;
  if (line.trim().length === 0 || line.includes("\n") || charCount > MAX_CHARS) {
    throw new Error(`Invalid status line length or format: ${charCount} chars`);
  }
  return line;
}

function main(): void {
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const line = validateStatusLine(STATUS_LINE);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
}

main();
