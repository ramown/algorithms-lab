/**
 * Problema 5 — Interseção de dois arrays ordenados
 * Dado dois arrays ordenados, retorne os elementos comuns entre eles
 */
export function intersection(nums1, nums2) {
    const arr = [];
    let a = 0, b = 0;

    while (a < nums1.length && b < nums2.length) {
        if (nums1[a] < nums2[b]) a++;
        else if (nums1[a] > nums2[b]) b++;
        else {
            if (arr[arr.length - 1] !== nums1[a]) {
                arr.push(nums1[a]);
            }
            a++;
            b++;
        }
    }
    return arr;
}