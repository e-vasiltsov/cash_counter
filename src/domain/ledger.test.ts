import { describe, expect, it } from "vitest";
import { CURRENCIES } from "../data/currencies";
import {
  addDenomination,
  count,
  countedCurrencies,
  currenciesByLastEdited,
  decrement,
  denominations,
  emptyLedger,
  increment,
  removeDenomination,
  resetCounts,
  selectCurrency,
  setCount,
  total,
} from "./ledger";

describe("counting", () => {
  it("total is the sum of denomination × count for the currency", () => {
    let s = emptyLedger();
    s = increment(s, "USD", 20, 1);
    s = increment(s, "USD", 20, 2);
    s = increment(s, "USD", 0.25, 3);
    expect(total(s, "USD")).toBe(40.25);
    expect(total(s, "EUR")).toBe(0);
  });

  it("decrement never takes a count below zero", () => {
    let s = increment(emptyLedger(), "USD", 5, 1);
    s = decrement(s, "USD", 5, 2);
    s = decrement(s, "USD", 5, 3);
    expect(count(s, "USD", 5)).toBe(0);
  });

  it("decrementing a zero count is not an edit", () => {
    const s = decrement(emptyLedger(), "USD", 5, 7);
    expect(s.lastEdited.USD).toBeUndefined();
  });

  it("setCount clamps to 0…999,999,999", () => {
    let s = setCount(emptyLedger(), "USD", 1, 5_000_000_000, 1);
    expect(count(s, "USD", 1)).toBe(999_999_999);
    s = setCount(s, "USD", 1, -4, 2);
    expect(count(s, "USD", 1)).toBe(0);
  });

  it("resetCounts zeroes only that currency and marks it edited", () => {
    let s = increment(emptyLedger(), "USD", 5, 1);
    s = increment(s, "EUR", 5, 2);
    s = resetCounts(s, "USD", 3);
    expect(total(s, "USD")).toBe(0);
    expect(total(s, "EUR")).toBe(5);
    expect(s.lastEdited.USD).toBe(3);
  });
});

describe("selected currency", () => {
  it("starts on USD and can switch to a known currency without counting as an edit", () => {
    const s = selectCurrency(emptyLedger(), "EUR");
    expect(s.selectedCurrency).toBe("EUR");
    expect(s.lastEdited).toEqual({});
  });

  it("ignores unknown currency codes", () => {
    expect(selectCurrency(emptyLedger(), "XXX").selectedCurrency).toBe("USD");
  });
});

describe("currency registry", () => {
  it("matches the iOS app: 118 currencies with their default denominations", () => {
    expect(CURRENCIES).toHaveLength(118);
    expect(denominations(emptyLedger(), "USD")).toEqual([0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10, 20, 50, 100]);
    expect(denominations(emptyLedger(), "MXN")).toEqual([0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000]);
  });
});

describe("currency lists", () => {
  it("orders by last edited, most recent first, others in registry order", () => {
    let s = increment(emptyLedger(), "EUR", 1, 100);
    s = increment(s, "JPY", 1, 200);
    const codes = currenciesByLastEdited(s).map((c) => c.code);
    expect(codes.slice(0, 4)).toEqual(["JPY", "EUR", "USD", "CAD"]);
    expect(codes).toHaveLength(118);
  });

  it("counted currencies are those with a total above zero, most recent first", () => {
    let s = increment(emptyLedger(), "EUR", 1, 100);
    s = increment(s, "JPY", 1, 200);
    s = increment(s, "GBP", 1, 300);
    s = resetCounts(s, "GBP", 400);
    expect(countedCurrencies(s).map((c) => c.code)).toEqual(["JPY", "EUR"]);
  });
});

describe("denominations", () => {
  it("a currency starts with its default denominations", () => {
    expect(denominations(emptyLedger(), "CAD")).toEqual([0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10, 20, 50, 100]);
  });

  it("adding keeps the list sorted, ignores duplicates and non-positive values, and is an edit", () => {
    let s = addDenomination(emptyLedger(), "UAH", 3, 10);
    expect(denominations(s, "UAH")).toEqual([0.1, 0.25, 0.5, 1, 2, 3, 5, 10, 20, 50, 100, 200, 500, 1000]);
    expect(s.lastEdited.UAH).toBe(10);
    const before = s;
    s = addDenomination(s, "UAH", 3, 11);
    s = addDenomination(s, "UAH", 0, 12);
    s = addDenomination(s, "UAH", -1, 13);
    expect(s).toBe(before);
  });

  it("removing a denomination also deletes its count and is an edit", () => {
    let s = setCount(emptyLedger(), "USD", 100, 2, 1);
    s = increment(s, "USD", 1, 1);
    s = removeDenomination(s, "USD", 100, 5);
    expect(denominations(s, "USD")).not.toContain(100);
    expect(total(s, "USD")).toBe(1);
    s = addDenomination(s, "USD", 100, 6);
    expect(count(s, "USD", 100)).toBe(0);
    expect(s.lastEdited.USD).toBe(6);
  });

  it("customising one currency leaves the others on defaults", () => {
    const s = removeDenomination(emptyLedger(), "USD", 1, 1);
    expect(denominations(s, "CAD")).toContain(1);
  });
});
