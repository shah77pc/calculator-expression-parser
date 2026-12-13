import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const evaluate = require('./calculator.js');

export { evaluate };
