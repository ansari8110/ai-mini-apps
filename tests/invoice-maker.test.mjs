// Run with: node --test tests/*.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { computeTotals, localDate } from "../apps/invoice-maker/totals.js";
import { amountInWords } from "../apps/invoice-maker/words.js";

const items = [{ qty: 3, rate: 600 }, { qty: 1, rate: 2500 }, { qty: "1", rate: "450.50" }];

test("splits GST into equal CGST and SGST within a state", () => {
  const t = computeTotals(items, 18, false);
  assert.equal(t.sub, 475050);
  assert.deepEqual(t.lines, [["CGST @ 9%", 42755], ["SGST @ 9%", 42755]]);
  assert.equal(t.grand, 560600);
  assert.equal(t.round, 40);
});

test("charges IGST for another state", () => {
  const t = computeTotals([{ qty: 1, rate: 1000 }], 40, true);
  assert.deepEqual(t.lines, [["IGST @ 40%", 40000]]);
  assert.equal(t.grand, 140000);
});

test("adds no tax lines at 0% and ignores blank rows", () => {
  const t = computeTotals([{ qty: 1, rate: "" }, { qty: 2, rate: 99.99 }], 0, false);
  assert.deepEqual(t, { sub: 19998, lines: [], round: 2, grand: 20000 });
});

test("handles the 3% jewellery rate", () => {
  assert.deepEqual(computeTotals([{ qty: 1, rate: 50000 }], 3, false).lines,
    [["CGST @ 1.5%", 75000], ["SGST @ 1.5%", 75000]]);
});

test("writes amounts in Indian words", () => {
  assert.equal(amountInWords(125000), "Rupees One Lakh Twenty Five Thousand Only");
  assert.equal(amountInWords(10000001.5), "Rupees One Crore One and Fifty Paise Only");
});

test("uses the local date just after midnight", () => {
  assert.equal(localDate(new Date(2026, 11, 26, 0, 30)), "2026-12-26");
});
