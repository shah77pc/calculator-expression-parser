import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluate } from './calculator.mjs';

const validCases = [
  ['addition', '2 + 3', 5],
  ['subtraction', '8 - 3', 5],
  ['multiplication', '4 * 3', 12],
  ['division', '9 / 2', 4.5],
  ['multiplication before addition', '2 + 3 * 4', 14],
  ['division before subtraction', '10 - 8 / 2', 6],
  ['parentheses override precedence', '(2 + 3) * 4', 20],
  ['unary minus', '-3 * 2', -6],
  ['decimal operands', '1.25 + 2.5', 3.75],
];

for (const [name, expression, expected] of validCases) {
  test(name, () => assert.equal(evaluate(expression), expected));
}

for (const expression of ['2 +', '(2 + 3', '2 + @']) {
  test(`throws for malformed expression ${JSON.stringify(expression)}`, () => {
    assert.throws(() => evaluate(expression));
  });
}

test('throws for division by zero', () => {
  assert.throws(() => evaluate('5 / 0'));
});
