export const OPERATORS = [
  "Addition(+)",
  "Subtraction(-)",
  "Multiplication(*)",
  "Division(/)",
] as const;

export type Operator = (typeof OPERATORS)[number];

export const OPERATOR_SYMBOLS: Record<Operator, string> = {
  "Addition(+)": "+",
  "Subtraction(-)": "-",
  "Multiplication(*)": "*",
  "Division(/)": "/",
};

export class DivisionByZeroError extends Error {
  constructor() {
    super("Cannot divide by zero.");
    this.name = "DivisionByZeroError";
  }
}

export function calculate(a: number, b: number, operator: Operator): number {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new RangeError("Both operands must be finite numbers.");
  }

  switch (operator) {
    case "Addition(+)":
      return a + b;
    case "Subtraction(-)":
      return a - b;
    case "Multiplication(*)":
      return a * b;
    case "Division(/)":
      if (b === 0) {
        throw new DivisionByZeroError();
      }
      return a / b;
    default: {
      // Compile-time exhaustiveness check: adding a new operator without
      // handling it here becomes a TypeScript error.
      const unreachable: never = operator;
      throw new Error(`Unsupported operator: ${String(unreachable)}`);
    }
  }
}

/**
 * Formats a result for display, trimming floating-point noise such as
 * `0.1 + 0.2 = 0.30000000000000004` down to `0.3`.
 */
export function formatResult(value: number): string {
  if (!Number.isFinite(value)) {
    return String(value);
  }
  return String(Number.parseFloat(value.toPrecision(12)));
}
