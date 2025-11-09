import test from "node:test";
import assert from "node:assert/strict";
import { removeDuplicates } from "../two-pointers/remove-duplicates.js";

test('Remove Duplicates', (t) => {
    t.test('Remove duplicatas de [1, 1, 2, 3, 3, 4]', () => {
        const nums = [1, 1, 2, 3, 3, 4];
        const len = removeDuplicates(nums);
        assert.equal(len, 4);
        assert.deepEqual(nums.slice(0, len), [1, 2, 3, 4]);
    });

    t.test('Array sem duplicatas permanece igual', () => {
        const nums = [1, 2, 3, 4];
        const len = removeDuplicates(nums);
        assert.equal(len, 4);
        assert.deepEqual(nums.slice(0, len), [1, 2, 3, 4]);
    });

    t.test('Array com todos elementos iguais', () => {
        const nums = [5, 5, 5, 5];
        const len = removeDuplicates(nums);
        assert.equal(len, 1);
        assert.deepEqual(nums.slice(0, len), [5]);
    });

    t.test('Array com um único elemento', () => {
        const nums = [7];
        const len = removeDuplicates(nums);
        assert.equal(len, 1);
        assert.deepEqual(nums.slice(0, len), [7]);
    });

    t.test('Array vazio retorna 0', () => {
        const nums = [];
        const len = removeDuplicates(nums);
        assert.equal(len, 0);
    });

    t.test('Remove duplicatas incluindo negativos', () => {
        const nums = [-2, -2, -1, 0, 0, 1, 1, 2];
        const len = removeDuplicates(nums);
        assert.equal(len, 5);
        assert.deepEqual(nums.slice(0, len), [-2, -1, 0, 1, 2]);
    });

    t.test('Remove duplicatas em grande array repetido', () => {
        const arr = Array(1000).fill(5);
        const len = removeDuplicates(arr);
        assert.equal(len, 1);
        assert.deepEqual(arr.slice(0, len), [5]);
    });
});