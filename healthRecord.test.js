const { createLinkedList, isHealthRecordSymmetric } = require('./healthRecord');

describe('isHealthRecordSymmetric - Normal Cases', () => {

    test('Symmetric odd-length list returns true', () => {
        const list = createLinkedList([80, 90, 100, 90, 80]);
        expect(isHealthRecordSymmetric(list)).toBe(true);
    });

    test('Symmetric even-length list returns true', () => {
        const list = createLinkedList([70, 85, 85, 70]);
        expect(isHealthRecordSymmetric(list)).toBe(true);
    });

    test('Non-Symmetric list returns false', () => {
        const list = createLinkedList([80, 90, 100, 85, 80]);
        expect(isHealthRecordSymmetric(list)).toBe(false);
    });
});

describe('isHealthRecordSymmetric - Edge Cases', () => {

    test('Single node list returns true', () => {
        const list = createLinkedList([100]);
        expect(isHealthRecordSymmetric(list)).toBe(true);
    });

    test('Empty list (null head) returns true', () => {
        expect(isHealthRecordSymmetric(null)).toBe(true);
    });

    test('Two identical nodes returns true', () => {
        const list = createLinkedList([95, 95]);
        expect(isHealthRecordSymmetric(list)).toBe(true);
    });

    test('Two different nodes returns false', () => {
        const list = createLinkedList([80, 90]);
        expect(isHealthRecordSymmetric(list)).toBe(false);
    });
});