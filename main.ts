import inquirer from "inquirer";
import {
  calculate,
  DivisionByZeroError,
  formatResult,
  OPERATOR_SYMBOLS,
  OPERATORS,
  type Operator,
} from "./calculator.js";

type CalculationAnswers = {
  numberOne: number;
  numberTwo: number;
  operator: Operator;
};

const isFiniteNumber = (value: unknown): boolean =>
  typeof value === "number" && Number.isFinite(value);

async function runCalculation(): Promise<void> {
  const { numberOne, numberTwo, operator } = await inquirer.prompt<CalculationAnswers>([
    {
      name: "numberOne",
      type: "number",
      message: "Enter your First Number:",
      validate: (value) => isFiniteNumber(value) || "Please enter a valid number.",
    },
    {
      name: "numberTwo",
      type: "number",
      message: "Enter your Second Number:",
      validate: (value) => isFiniteNumber(value) || "Please enter a valid number.",
    },
    {
      name: "operator",
      type: "list",
      choices: OPERATORS,
      message: "Select your Operator:",
    },
  ]);

  try {
    const result = calculate(numberOne, numberTwo, operator);
    console.log(
      `\nResult: ${formatResult(numberOne)} ${OPERATOR_SYMBOLS[operator]} ${formatResult(numberTwo)} = ${formatResult(result)}\n`,
    );
  } catch (error) {
    if (error instanceof DivisionByZeroError) {
      console.log("\nCannot divide by zero. Please try a different calculation.\n");
      return;
    }
    throw error;
  }
}

async function main(): Promise<void> {
  console.log("Simple CLI Calculator");

  do {
    await runCalculation();
  } while (
    (
      await inquirer.prompt<{ again: boolean }>([
        { name: "again", type: "confirm", message: "Do another calculation?", default: true },
      ])
    ).again
  );

  console.log("Goodbye!");
}

main().catch((error) => {
  console.error("Something went wrong:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
