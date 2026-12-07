import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const entry = `Bitcoin trades near $47,160 on 7 December, up 6.8% in 24 hours after a V-bounce from the $40,833 low of 5-6 December. The 24-hour range of $43,420 to $47,510 shows buyers stepping in below $44,000 and reclaiming $46,000; price now presses $47,500.

Three drivers matter. First, the April 2024 halving keeps new supply tight while spot ETF flows have turned positive again after the washout. Second, exchange balances sit low after the sell-off, so thin holiday liquidity can amplify an upward grind. Third, macro liquidity is supportive as risk assets recover.

Assumes no fresh macro shock and no daily close below $43,000. Wrong if BTC loses $43,000, breaking the bounce, or ETF flows reverse.

Call: Bitcoin closes Christmas Day 2026 at $51,500, range $46,000-$56,000, confidence 55%.`;

if (entry.length < 1 || entry.length > 800) {
  throw new Error(`entry must be 1-800 characters, got ${entry.length}`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, entry, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // chmod is best-effort on filesystems that do not support it
}
