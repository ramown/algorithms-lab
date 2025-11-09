import test from 'node:test';
import assert from 'node:assert/strict';
import { intersection } from '../two-pointers/intersection.js';

test('Interseção de Dois Arrays Ordenados', (t) => {
    t.test('Interseção básica', () => {
        const nums1 = [1, 2, 4, 5];
        const nums2 = [2, 4, 6];

        assert.deepEqual(intersection(nums1, nums2), [2, 4]);
    });

    t.test('Nenhum elemento em comum', () => {
        const nums1 = [1, 2, 3];
        const nums2 = [4, 5, 6];

        assert.deepEqual(intersection(nums1, nums2), []);
    });

    t.test('Um array é subconjunto do outro', () => {
        const nums1 = [2, 3, 4];
        const nums2 = [1, 2, 3, 4, 5];

        assert.deepEqual(intersection(nums1, nums2), [2, 3, 4]);
    });

    t.test('Arrays idênticos', () => {
        const nums1 = [2, 3, 4];
        const nums2 = [2, 3, 4];

        assert.deepEqual(intersection(nums1, nums2), [2, 3, 4]);
    });

    t.test('Um dos arrays vazio', () => {
        const nums1 = [];
        const nums2 = [2, 3, 4];

        assert.deepEqual(intersection(nums1, nums2), []);
    });

    t.test('Elementos repetidos em ambos', () => {
        const nums1 = [1, 2, 2, 3, 4, 4, 5];
        const nums2 = [2, 2, 4, 4, 6];

        assert.deepEqual(intersection(nums1, nums2), [2, 4]);
    });

    t.test('Interseção no início e no fim', () => {
        const nums1 = [1, 3, 5, 7, 9];
        const nums2 = [1, 2, 4, 6, 9];

        assert.deepEqual(intersection(nums1, nums2), [1, 9]);
    });

    t.test('Valores negativos', () => {
        const nums1 = [-2, -1, 0, 5, 7, 9];
        const nums2 = [-1, 2, 4, 5, 9];

        assert.deepEqual(intersection(nums1, nums2), [-1, 5, 9]);
    });

    t.test('Arrays de tamanhos muito diferentes', () => {
        const nums1 = [50];
        const nums2 = [1, 10, 20, 30, 40, 50, 60, 70, 80];

        assert.deepEqual(intersection(nums1, nums2), [50]);
    });
});