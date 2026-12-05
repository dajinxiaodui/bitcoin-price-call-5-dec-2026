// Entry for u-azazex-bitcoin-price-call-one-number-one-case-95e06b78:
// writes one 280-character-max BTC/USD forecast for 21:00 WIB (14:00 UTC)
// on 5 December 2026 to /output/entry.txt. Deterministic, no network,
// no randomness, no input data: the forecast is a constant in this file,
// grounded in the market as of 02:17 UTC on 5 Dec 2026 (BTC ~$44,640,
// down ~15% in 24h, intraday low $42,000, $4B in liquidations,
// $716M of spot-ETF outflows, Fear & Greed at 9).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// The call: $43,200. The $42,000 capitulation low held after the $4B
// liquidation flush, but the bounce to $45,000 faded back to ~$44,600
// with the quantum FUD unresolved, ETF money still leaving and fear at
// 9, so sellers drag price back toward the low over the next 12 hours
// and stop short of breaking it at $43,200; the invalidation is stated
// in the last sentence.
const forecast =
  "BTC $43,200 at 21:00 WIB, 5 Dec. The $42,000 low held after a $4B liquidation flush, but the bounce faded to $44,600 amid quantum FUD, $716M ETF outflows and Fear & Greed at 9. Sellers drag it back toward $42,000, stopping short at $43,200. Wrong if ETF flows turn positive.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. Write the text with no trailing newline so the
// file's character count is exactly the forecast's.
assert.ok(forecast.length >= 1 && forecast.length <= 280, `entry.txt gate is 1-280 characters; this forecast is ${forecast.length} characters`);
assert.ok(forecast.trim().length > 0, "entry.txt gate requires non-whitespace text");
assert.ok(forecast.includes("$43,200"), "forecast must name one specific BTC/USD price");
assert.ok(forecast.includes("21:00 WIB"), "forecast must name the target hour");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, forecast, "utf8");

// Read-back verification: what was written is exactly the forecast,
// still inside the gate.
const written = readFileSync(outPath, "utf8");
assert.equal(written, forecast, "entry.txt read-back does not match the forecast");
assert.ok(written.length >= 1 && written.length <= 280, "entry.txt read-back outside the 1-280 character gate");
console.error(`wrote ${outPath}: ${written.length} characters`);
