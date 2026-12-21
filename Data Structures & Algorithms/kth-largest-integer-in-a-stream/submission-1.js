class MinHeap {
    constructor() {
        this.heap = []
    }

    peek() {
        return this.heap[0]
    }

    size() {
        return this.heap.length
    }

    #bubbleUp(idx) {
        while (idx > 0) {
            const parentIdx = Math.floor((idx - 1) / 2)
            const parent = this.heap[parentIdx]
            const current = this.heap[idx]
            if (current >= parent) break
            if (current < parent) {
                const temp = parent
                this.heap[parentIdx] = current
                this.heap[idx] = temp
                idx = parentIdx
            }
        }
    }

    add(val) {
        this.heap.push(val)
        const lastIdx = this.size() - 1
        this.#bubbleUp(lastIdx)
    }

    #bubbleDown(idx) {
        while (true) {
            const left = (2 * idx) + 1
            // do I have children below me
            if (left >= this.size()) break
            const right = (2 * idx) + 2

            // assume the left child is smaller
            let smallerIdx = left
            // is there a smaller child AND is that child smaller than the left
            if (right < this.size() && this.heap[right] < this.heap[left]) {
                smallerIdx = right
            }
            // is the current indexed node smaller than the designated smallest child
            if (this.heap[idx] <= this.heap[smallerIdx]) break

            const temp = this.heap[idx]
            this.heap[idx] = this.heap[smallerIdx]
            this.heap[smallerIdx] = temp
            idx = smallerIdx
        }
    }

    remove() {
        if (this.size() === 0) return null
        if (this.size() === 1) return this.heap.pop()
        const root = this.heap[0]
        this.heap[0] = this.heap.pop()
        this.#bubbleDown(0)
        return root
    }
}

class KthLargest {
    /**
     * @param {number} k
     * @param {number[]} nums
     */
    constructor(k, nums) {
        this.k = k;
        this.heap = new MinHeap()
        nums.forEach((n) => this.add(n));
    }

    /**
     * @param {number} val
     * @return {number}
     */
    add(val) {
        this.heap.add(val);
        if (this.heap.size() > this.k) this.heap.remove();
        return this.heap.peek();
    }
}
