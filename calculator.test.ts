import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { calculate, DivisionByZeroError, formatResult } from "./calculator.js";

describe("calculate", () => {
  it("adds two numbers", () => {
    assert.equal(calculate(2, 3, "Addition(+)"), 5);
  });

  it("subtracts two numbers", () => {
    assert.equal(calculate(10, 4, "Subtraction(-)"), 6);
  });

  it("multiplies two numbers", () => {
    assert.equal(calculate(6, 7, "Multiplication(*)"), 42);
  });

  it("divides two numbers", () => {
    assert.equal(calculate(9, 2, "Division(/)"), 4.5);
  });

  it("handles zero as an operand", () => {
    assert.equal(calculate(0, 5, "Addition(+)"), 5);
    assert.equal(calculate(5, 0, "Multiplication(*)"), 0);
  });

  it("throws a DivisionByZeroError when dividing by zero", () => {
    assert.throws(() => calculate(5, 0, "Division(/)"), DivisionByZeroError);
  });

  it("rejects non-finite operands", () => {
    assert.throws(() => calculate(Number.NaN, 1, "Addition(+)"), RangeError);
    assert.throws(() => calculate(1, Number.POSITIVE_INFINITY, "Addition(+)"), RangeError);
  });
});

describe("formatResult", () => {
  it("hides floating-point noise", () => {
    assert.equal(formatResult(0.1 + 0.2), "0.3");
  });

  it("keeps whole numbers clean", () => {
    assert.equal(formatResult(0), "0");
    assert.equal(formatResult(-12), "-12");
  });
});
