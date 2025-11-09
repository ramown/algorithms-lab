/**
 * Problema 3 — Remover duplicatas de um array ordenado
 * Dado um array ordenado, remova as duplicatas in-place e retorne o novo tamanho.
 */
export function removeDuplicates(nums) {
    if (nums.length === 0) return 0;
    
    let slow = 0;

    for (let fast = 1; fast < nums.length; fast++) {
        if (nums[fast] !== nums[slow]) {
            slow++;
            nums[slow] = nums[fast];
        }
    }

    return slow + 1;
}