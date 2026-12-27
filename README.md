# Project-00-Calculator

A simple command-line calculator built with TypeScript and [Inquirer](https://github.com/SBoudrias/Inquirer.js).

## Features

- Add, subtract, multiply and divide numbers
- Input validation — non-numeric entries are rejected before calculating
- Friendly error message when dividing by zero instead of `Infinity`
- Handles `0` correctly as an operand
- Trims floating-point noise (`0.1 + 0.2` displays as `0.3`)
- Repeats calculations without restarting the program
- Unit tests for the calculation logic

## Getting started

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
# 1. Install dependencies
npm install

# 2. Build the TypeScript source
npm run build

# 3. Run the calculator
npm start
```

Or do the build and run in one step:

```bash
npm run dev
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run build` | Compiles `*.ts` into `dist/` |
| `npm start` | Runs the compiled calculator (`dist/main.js`) |
| `npm run dev` | Builds and runs the calculator |
| `npm test` | Builds and runs the unit tests |

## Example

```text
Simple CLI Calculator
? Enter your First Number: 12
? Enter your Second Number: 4
? Select your Operator: Division(/)

Result: 12 / 4 = 3

? Do another calculation? (Y/n)
```

## Project structure

```text
calculator.ts       Pure calculation logic (easily testable)
calculator.test.ts  Unit tests using Node's built-in test runner
main.ts             Command-line interface
```
