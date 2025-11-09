// Classe auxiliar para construir lista ligada
export class ListNode {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

// Função auxiliar para criar listas com ou sem ciclo
export function createLinkedList(values, pos = -1) {
  if (values.length === 0) return null;

  const nodes = values.map(v => new ListNode(v));
  for (let i = 0; i < nodes.length - 1; i++) {
    nodes[i].next = nodes[i + 1];
  }

  // Se pos >= 0, cria um ciclo ligando o último nó ao índice informado
  if (pos >= 0) nodes[nodes.length - 1].next = nodes[pos];

  return nodes[0];
}