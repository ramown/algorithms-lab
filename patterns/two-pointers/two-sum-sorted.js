/**
 * Problema 2 — Encontrar dois números que somam um alvo
 * Dado um array ordenado e um número alvo, encontre dois índices cujos valores somem o alvo.
 */
export function twoSumSorted(nums, target) {
    let left = 0, right = nums.length - 1;
    while (left < right) {
        const sum = nums[left] + nums[right];
        if (sum > target) right--;
        else if (sum < target) left++;
        else return [left, right];
    }
    return null;
}