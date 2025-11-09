/**
 * Problema 4 — Detectar ciclo em lista ligada
 * Usando ponteiro lento e rápido (Floyd’s Cycle Detection), detecte se existe ciclo
 */
export function hasCycle(head) {
    let slow = head, fast = head;

    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;

        if (slow === fast) return true;
    }
    return false;
}