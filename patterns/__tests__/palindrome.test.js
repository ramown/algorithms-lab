import test from 'node:test';
import assert from 'node:assert/strict';
import { isPalindrome } from '../palindrome.js';

test('Is Palindrome', (t) => {
    t.test('Verifica se string é palíndroma', () => {
        assert.equal(isPalindrome('A man, a plan, a canal: Panama'), true);
    });

    t.test('Retorna falso para string não palíndroma', () => {
        assert.equal(isPalindrome('Hello'), false);
    });

    t.test('Ignora caracteres não alfanuméricos', () => {
        assert.equal(isPalindrome('!a@b#b@a!'), true);
    });
})