# Calculator

A small browser calculator with a hand-written arithmetic parser. It evaluates expressions from an editable input or on-screen keypad, displays errors in the page, and runs without a build step or third-party packages. The parser uses numeric tokens and explicit precedence rules; it never passes the expression to JavaScript `eval` or `Function`.

## Features

- Addition, subtraction, multiplication, and division with conventional precedence.
- Parentheses, unary plus/minus, decimal operands, and chained operations.
- Keyboard entry, Enter to calculate, Escape to clear, keypad insertion at the cursor, selection-aware backspace, and an accessible result output.
- Parser errors for invalid characters, missing operands or parentheses, division by zero, out-of-range results, and excessive nesting.

## Architecture

| File | Role |
| --- | --- |
| `calculator.js` | Shared expression parser and evaluator. It exposes `evaluateCalculator` in the browser and a CommonJS export in Node. |
| `index.html` | Single-page interface, styling, and event handlers for the form and keypad. |
| `calculator.mjs` | Node ESM adapter for importing the CommonJS evaluator in tests. |
| `calculator.test.mjs` | Built-in Node test runner cases for valid expressions and common errors. |

The evaluator scans one token at a time with a sticky regular expression. `primary` handles numbers, signs, and parenthesized expressions; `product` consumes `*` and `/`; `sum` consumes `+` and `-`. This recursive-descent structure gives multiplication/division precedence over addition/subtraction and lets parentheses override it. The parser requires complete consumption of the input so trailing non-whitespace characters cannot be ignored.

The browser UI prevents form navigation, calls the evaluator on submit, and writes either a numeric result or an error message through `textContent`. Button clicks alter the input at its current selection, clear the previous result, and return focus to the input. The result uses an `aria-live` output region, and keypad controls have labels where their visual symbols may be ambiguous.

## Run

Open `index.html` in a browser. No installation or network service is required. Type an expression such as `(2 + 3) * 4` and press Enter, or use the keypad.

For the Node tests, use a Node.js release with the built-in `node:test` runner:

```powershell
node --test calculator.test.mjs
```

The staged source passes all 13 included tests on Node 26.13.0. The original local ESM adapter imported a default export from a plain browser/CommonJS script and failed under that Node version; this repository uses `createRequire` in the adapter, leaving the browser evaluator unchanged.

## Limits

The grammar intentionally covers basic arithmetic only. It does not provide exponentiation, functions, variables, memory, scientific notation, locale-specific decimal separators, or arbitrary-precision arithmetic. Results use JavaScript `Number`, so floating-point rounding applies (for example, `0.1 + 0.2`), and sufficiently large results are rejected when non-finite. Parenthesis depth is capped at 256; this is a safeguard against runaway recursion, not a general complexity limit. The test suite exercises the parser but does not include automated browser interaction tests.
