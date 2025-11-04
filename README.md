# Simple Math Functions

A minimal JavaScript repository containing basic mathematical utility functions with test coverage.

## Overview

This repository provides a simple, focused implementation of basic mathematical operations. Currently includes an addition function with comprehensive test cases.

## Files

- `add.js` - Core addition function implementation
- `test.js` - Test suite for the add function
- `bot-generated-changes.txt` - Development notes and implementation details

## Usage

### Running Tests
```bash
node test.js
```

### Using the Add Function
```javascript
const add = require('./add');

console.log(add(2, 3));        // Output: 5
console.log(add(-1, 1));       // Output: 0
console.log(add(10.5, 2.5));   // Output: 13
```

## Function Details

### `add(a, b)`
Returns the sum of two numbers.

**Parameters:**
- `a` (number): First number
- `b` (number): Second number

**Returns:**
- `number`: The sum of a and b

**Examples:**
```javascript
add(2, 3)        // 5
add(-1, 1)       // 0
add(0, 0)        // 0
add(10.5, 2.5)   // 13
```

## Test Coverage

The test suite verifies the function works correctly with:
- Positive integers
- Negative numbers
- Zero values
- Decimal numbers

## License

This project is open source and available under the MIT License.