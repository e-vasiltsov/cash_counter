import { describe, expect, it } from "vitest";
import { addDenomination, count, denominations, emptyLedger, increment, setCount } from "./ledger";
import { parseLedger, serializeLedger } from "./persistence";

describe("ledger persistence", () => {
  it("round-trips counts, last edited, custom denominations and selected currency", () => {
    let s = setCount(emptyLedger(), "EUR", 0.5, 7, 100);
    s = addDenomination(s, "EUR", 3, 200);
    s = increment(s, "EUR", 3, 300);
    s = { ...s, selectedCurrency: "EUR" };
    const restored = parseLedger(serializeLedger(s));
    expect(restored.selectedCurrency).toBe("EUR");
    expect(count(restored, "EUR", 0.5)).toBe(7);
    expect(count(restored, "EUR", 3)).toBe(1);
    expect(denominations(restored, "EUR")).toContain(3);
    expect(restored.lastEdited.EUR).toBe(300);
  });

  it("falls back to an empty ledger when nothing or garbage is stored", () => {
    expect(parseLedger(null)).toEqual(emptyLedger());
    expect(parseLedger("{not json")).toEqual(emptyLedger());
    expect(parseLedger("42")).toEqual(emptyLedger());
  });

  it("drops unknown currency codes and invalid values", () => {
    const raw = JSON.stringify({
      selectedCurrency: "XXX",
      counts: { ZZZ: { "1": 4 }, USD: { "5": 2, "10": "lots", "20": -3 } },
      lastEdited: { ZZZ: 9, USD: 5 },
      customDenominations: { ZZZ: [1], GBP: [1, "x", 0, 5] },
    });
    const s = parseLedger(raw);
    expect(s.selectedCurrency).toBe("USD");
    expect(s.counts).toEqual({ USD: { "5": 2 } });
    expect(s.lastEdited).toEqual({ USD: 5 });
    expect(s.customDenominations).toEqual({ GBP: [1, 5] });
  });
});
