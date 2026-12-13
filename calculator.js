'use strict';

function evaluateCalculator(input) {
  const tokens = /\s*(?:(\d+(?:\.\d*)?|\.\d+)|([()+*/-]))/y;
  let position = 0;
  let token;
  function advance() {
    tokens.lastIndex = position;
    const match = tokens.exec(input);
    if (!match) {
      if (input.slice(position).trim()) throw new SyntaxError('Invalid expression.');
      token = undefined;
      return;
    }
    position = tokens.lastIndex;
    token = match[1] === undefined ? match[2] : Number(match[1]);
  }
  function primary(depth) {
    let sign = 1;
    while (token === '+' || token === '-') {
      if (token === '-') sign = -sign;
      advance();
    }
    if (typeof token === 'number') {
      const value = token;
      advance();
      return sign * value;
    }
    if (token !== '(') throw new SyntaxError('Expected a number or opening parenthesis.');
    if (depth >= 256) throw new SyntaxError('Too many nested parentheses.');
    advance();
    const value = sum(depth + 1);
    if (token !== ')') throw new SyntaxError('Expected a closing parenthesis.');
    advance();
    return sign * value;
  }
  function product(depth) {
    let value = primary(depth);
    while (token === '*' || token === '/') {
      const op = token;
      advance();
      const right = primary(depth);
      if (op === '/' && right === 0) throw new RangeError('Cannot divide by zero.');
      value = op === '*' ? value * right : value / right;
    }
    return value;
  }
  function sum(depth) {
    let value = product(depth);
    while (token === '+' || token === '-') {
      const op = token;
      advance();
      const right = product(depth);
      value = op === '+' ? value + right : value - right;
    }
    return value;
  }
  advance();
  const value = sum(0);
  if (token !== undefined) throw new SyntaxError('Unexpected input.');
  if (!Number.isFinite(value)) throw new RangeError('Result is out of range.');
  return value;
}

if (typeof module !== 'undefined' && module.exports) module.exports = evaluateCalculator;
