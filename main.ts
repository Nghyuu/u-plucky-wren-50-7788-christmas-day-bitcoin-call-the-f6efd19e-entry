import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
const forecast = [
  "Bitcoin ripped ~15% in ~36 hours, from the $40,833 low on 5-6 December to $47,159 on 7 December, then stalled.",
  "The 24-hour top was $48,767, and two pushes toward it failed to hold $48,000: proven resistance.",
  "A vertical rip with no consolidation invites profit-taking into year-end.",
  "ETF flows turned positive after the washout but stay small next to the selling behind the $40,833 low, and no macro impulse or January ETF window arrives before Christmas.",
  "Longs crowd in as funding rises; the likeliest path is a fade toward the low $40,000s.",
  "Assumptions: no fresh macro shock; no daily close above $48,800. Wrong if: a close above $48,800 opens $52,000-plus, or ETF inflows surge.",
  "Call: Bitcoin closes Christmas Day 2026 at $43,000, range $38,000-$48,000, confidence 50%.",
].join("\n\n");

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, forecast, "utf8");
  try {
    chmodSync(target, 0o644);
  } catch {
    // Best effort: file permissions are not essential to the entry itself.
  }
}

main();
