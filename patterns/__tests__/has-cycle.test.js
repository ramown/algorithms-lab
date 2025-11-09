import test from 'node:test';
import assert from 'node:assert/strict';
import { hasCycle } from '../two-pointers/has-cycle.js';
import { createLinkedList, ListNode } from '../../utils/index.js';

test('Has Cycle', (t) => {
    t.test('Detecta ciclo simples na lista', () => {
        const head = createLinkedList([3, 2, 0, -4], 1);
        assert.equal(hasCycle(head), true);
    });

    t.test('Retorna falso quando não há ciclo', () => {
        const head = createLinkedList([1, 2, 3, 4, 5], -1);
        assert.equal(hasCycle(head), false);
    });

    t.test('Detecta ciclo começando no primeiro nó', () => {
        const head = createLinkedList([1, 2, 3], 0); // último nó aponta pro primeiro
        assert.equal(hasCycle(head), true);
    });

    t.test('Lista unitária sem ciclo', () => {
        const head = createLinkedList([1], -1);
        assert.equal(hasCycle(head), false);
    });

    t.test('Lista unitária com ciclo', () => {
        const single = new ListNode(1);
        single.next = single; // auto-referência
        assert.equal(hasCycle(single), true);
    });

    t.test('Lista longa sem ciclo', () => {
        const values = Array.from({ length: 10000 }, (_, i) => i);
        const head = createLinkedList(values);
        assert.equal(hasCycle(head), false);
    });

    t.test('Lista longa com ciclo no último nó', () => {
        const values = Array.from({ length: 10000 }, (_, i) => i);
        const head = createLinkedList(values, 5000);
        assert.equal(hasCycle(head), true);
    });
});