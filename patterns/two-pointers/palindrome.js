/**
 * Problema 1 — Verificar se uma string é palíndroma
 * Verifique se uma string é igual lida de frente para trás, ignorando espaços e pontuação.
 */
export function isPalindrome(str) {
    const clean = str.replace(/[^a-z0-9]/gi, '').toLowerCase();
    let left = 0, right = clean.length - 1;

    while (left < right) {
        if (clean[left] !== clean[right]) return false;
        left++;
        right--;
    }
    return true;
}

