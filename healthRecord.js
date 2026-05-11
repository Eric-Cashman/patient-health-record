class ListNode {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

function createLinkedList (values) {
    if (values.length === 0) return null;
    const head = new ListNode(values[0]);
    let current = head;
    for (let i = 1; i < values.length; i++) {
        current.next = new ListNode(values[i]);
        current = current.next;
    }
    return head;
}

function isHealthRecordSymmetric(head) {
    if (!head || !head.next) return true;

    const values = [];
    let current = head;
    while (current) {
        values.push(current.value);
        current = current.next;
    }

    let left = 0;
    let right = values.length - 1;

    while (left < right) {
        if (values[left] !== values[right]) {
            return false;
        }
        left++;
        right--;
    }

    return true;
}

module.exports = { ListNode, createLinkedList, isHealthRecordSymmetric };