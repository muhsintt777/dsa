// --- Directions
// Implement classes Node and Linked Lists
// See 'directions' document

class Node {
  constructor(rec, next = null) {
    this.data = rec;
    this.next = next;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.count = 0;
    this.tail = null;
  }

  removeAt(index) {
    if (!this.head) return;

    if (index === 0) {
      this.head = this.head.next;
    } else {
      const prevNode = this.getAt(index - 1);
      prevNode.next = prevNode.next?.next || null;
    }
  }

  getAt(index) {
    let c = 0;
    let curr = this.head;
    while (curr) {
      if (c === index) {
        return curr;
      }
      curr = curr.next;
      c++;
    }
    return null;
  }

  insertLast(rec) {
    const node = new Node(rec, null);
    const last = this.tail;
    if (last) {
      last.next = node;
      this.tail = node;
    } else {
      this.head = node;
      this.tail = node;
    }
    this.count = this.count + 1;
  }

  removeLast() {
    if (!this.head) return;

    let prev = null;
    let curr = this.head;
    while (curr.next) {
      prev = curr;
      curr = curr.next;
    }

    if (prev) {
      prev.next = null;
      this.tail = prev;
    } else {
      this.head = null;
      this.tail = null;
    }
    this.count = this.count - 1;
  }

  removeFirst() {
    if (!this.head) return;
    this.head = this.head.next;
    this.count = this.count - 1;
    if (this.count === 0) this.tail = null;
  }

  insertFirst(rec) {
    const node = new Node(rec, this.head);
    this.head = node;
    this.count = this.count + 1;
    if (!this.tail) this.tail = node;
  }

  size() {
    return this.count;
  }

  getFirst() {
    return this.head;
  }

  getLast() {
    return this.tail;
  }

  clear() {
    this.head = null;
    this.count = 0;
    this.tail = null;
  }
}
