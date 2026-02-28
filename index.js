class ArrayQueue {
  constructor(size) {
    this.queue = new Array(size);
    this.size = size;
    this.front = 0;
    this.rear = 0;
    this.count = 0;
  }

  enqueue(element) {
    if (this.count === this.size) {
      throw new Error("Queue is full");
    }
    this.queue[this.rear] = element;
    this.rear = (this.rear + 1) % this.size;
    this.count++;
  }

  dequeue() {
    if (this.isEmpty()) {
      throw new Error("Queue is empty");
    }
    const value = this.queue[this.front];
    this.front = (this.front + 1) % this.size;
    this.count--;
    return value;
  }

  peek() {
    if (this.isEmpty()) {
      return null;
    }
    return this.queue[this.front];
  }

  isEmpty() {
    return this.count === 0;
  }
}

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedListQueue {
  constructor() {
    this.front = null;
    this.rear = null;
  }

  enqueue(element) {
    const newNode = new Node(element);

    if (this.isEmpty()) {
      this.front = this.rear = newNode;
    } else {
      this.rear.next = newNode;
      this.rear = newNode;
    }
  }

  dequeue() {
    if (this.isEmpty()) {
      throw new Error("Queue is empty");
    }
    const value = this.front.value;
    this.front = this.front.next;

    if (!this.front) {
      this.rear = null;
    }

    return value;
  }

  peek() {
    return this.isEmpty() ? null : this.front.value;
  }

  isEmpty() {
    return this.front === null;
  }
}


class MinHeapPriorityQueue {
  constructor() {
    this.heap = [];
  }

  insert(element) {
    this.heap.push(element);
    this.heapifyUp();
  }

  extractMin() {
    if (this.isEmpty()) {
      throw new Error("Priority Queue is empty");
    }
    if (this.heap.length === 1) {
      return this.heap.pop();
    }

    const min = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.heapifyDown();
    return min;
  }

  peekMin() {
    return this.isEmpty() ? null : this.heap[0];
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  heapifyUp() {
    let index = this.heap.length - 1;

    while (index > 0) {
      let parent = Math.floor((index - 1) / 2);
      if (this.heap[index] >= this.heap[parent]) break;

      [this.heap[index], this.heap[parent]] =
        [this.heap[parent], this.heap[index]];
      index = parent;
    }
  }

  heapifyDown() {
    let index = 0;

    while (true) {
      let left = 2 * index + 1;
      let right = 2 * index + 2;
      let smallest = index;

      if (left < this.heap.length && this.heap[left] < this.heap[smallest]) {
        smallest = left;
      }
      if (right < this.heap.length && this.heap[right] < this.heap[smallest]) {
        smallest = right;
      }
      if (smallest === index) break;

      [this.heap[index], this.heap[smallest]] =
        [this.heap[smallest], this.heap[index]];
      index = smallest;
    }
  }
}


class OrderedArrayPriorityQueue {
  constructor() {
    this.queue = [];
  }

  insert(element) {
    let i = 0;
    while (i < this.queue.length && this.queue[i] < element) {
      i++;
    }
    this.queue.splice(i, 0, element);
  }

  extractMin() {
    if (this.isEmpty()) {
      throw new Error("Priority Queue is empty");
    }
    return this.queue.shift();
  }

  peekMin() {
    return this.isEmpty() ? null : this.queue[0];
  }

  isEmpty() {
    return this.queue.length === 0;
  }
}



// Queue tests
const aq = new ArrayQueue(3);
aq.enqueue(1);
aq.enqueue(2);
console.log(aq.dequeue()); // 1

const lq = new LinkedListQueue();
lq.enqueue("A");
lq.enqueue("B");
console.log(lq.peek()); // A

// Priority Queue tests
const heapPQ = new MinHeapPriorityQueue();
heapPQ.insert(5);
heapPQ.insert(2);
heapPQ.insert(8);
console.log(heapPQ.extractMin()); // 2

const arrayPQ = new OrderedArrayPriorityQueue();
arrayPQ.insert(5);
arrayPQ.insert(2);
arrayPQ.insert(8);
console.log(arrayPQ.extractMin()); // 2
