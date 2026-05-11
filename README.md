# Patient Health Record Symmetry Analysis

A JavaScript implementation that analyzes a patient's health record, represented as a singly linked list, and determines whether the sequence of health metrics exhibits a symmetrical pattern (palindrome).

## Author
- Eric Cashman
- AD312

## Built With
- JavaScript (ES6+)
- Jest (Unit Testing)
- Node.js

## How to Run

1. Clone the repository:
   git clone https://github.com/Eric-Cashman/patient-health-record.git

2. Navigate into the project folder:
   cd patient-health-record

3. Install dependencies:
   npm install

4. Run the tests:
   npm test

## Features

- **ListNode Class**: Defines each node in the linked list with a value and next pointer
- **createLinkedList**: Helper function to build a linked list from an array for testing
- **isHealthRecordSymmetric**: Main function that checks if the health record sequence is a palindrome

## Test Cases

### Normal Cases
1. **Symmetric odd-length list**: [80, 90, 100, 90, 80] → returns true
2. **Symmetric even-length list**: [70, 85, 85, 70] → returns true
3. **Non-symmetric list**: [80, 90, 100, 85, 80] → returns false

### Edge Cases
4. **Single node**: [100] → returns true
5. **Empty list (null head)**: null → returns true
6. **Two identical nodes**: [95, 95] → returns true
7. **Two different nodes**: [80, 90] → returns false

## Time and Space Complexity

### Time Complexity: O(n)
- Traverse the list once to build the array: O(n)
- Two-pointer comparison: O(n/2) = O(n)
- Total: O(n)

### Space Complexity: O(n)
- We store all n node values in an array

### Optimized Solution (O(1) Space)
An optimized solution exists using slow/fast pointers to find
the middle of the list, reversing the second half, and comparing
both halves. This reduces space complexity to O(1) but temporarily
modifies the original list.

### Trade-off
The array approach is simpler, more readable, and never modifies
the original list. The optimized solution saves memory but adds
implementation complexity.

## Clarifying Questions

1. What should the function return for an empty list? → true
2. What should the function return for a single node? → true
3. Are health metric values always integers? → Assumed yes
4. Should the function modify the original linked list? → No
5. Is there a space complexity constraint? → Basic solution uses O(n) space