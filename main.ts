import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STATUS_LINE: string =
  "03:04 ALERT: P&L -12.6%. Moved stop-loss below support, then below rent; now praying to Tokyo open. Do not check phone.";

function main(): void {
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), STATUS_LINE, "utf8");
}

main();
