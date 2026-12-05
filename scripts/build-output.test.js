import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Run after `npm run build`; checks the flat token inventories in build/.
const inventories = ['build/serp/tokens.json', 'build/static-pages/tokens.json'];
const readmeTokenNames = [...new Set(readFileSync('README.md', 'utf8').match(/(?<=`)ds-[a-z0-9-]+(?=`)/g))];

for (const file of inventories) {
    const tokens = JSON.parse(readFileSync(file, 'utf8'));

    test(`${file} is not empty`, () => {
        assert.ok(Object.keys(tokens).length > 0);
    });

    test(`${file} contains every token name used as an example in README.md`, () => {
        const missing = readmeTokenNames.filter((name) => !(name in tokens));
        assert.deepEqual(missing, []);
    });
}
