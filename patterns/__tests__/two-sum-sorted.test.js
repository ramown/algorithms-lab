import test from 'node:test';
import assert from 'node:assert/strict';
import { twoSumSorted } from '../two-pointers/two-sum-sorted.js';

test('Two Sum Sorted', (t) => {
    t.test('Verifica se encontra o alvo', () => {
        assert.deepEqual(twoSumSorted([1, 2, 3, 4, 5, 6, 7], 7), [0, 5]);
    });

    t.test('Verifica se não encontra o alvo', () => {
        assert.deepEqual(twoSumSorted([1, 2, 3, 4, 5, 6, 7], 50), null);
    });
})

