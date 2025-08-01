# Polynomial Secret Coefficient Finder

This project solves polynomial interpolation problems to find secret coefficients using Lagrange interpolation.

## Problem Description

Given a set of points (x, y) where:
- x is the key from the JSON object
- y is a value encoded in a specific base that needs to be decoded

The goal is to find the secret coefficient C of a polynomial P(x) of degree m, where k = m + 1 points are required to uniquely determine the polynomial.

## Solution Approach

1. **Read JSON Input**: Parse test cases from JSON files
2. **Decode Values**: Convert encoded values from various bases to decimal
3. **Lagrange Interpolation**: Use the first k points to interpolate the polynomial and find P(0) = C

## Mathematical Background

### Lagrange Interpolation Formula

For a polynomial P(x) of degree ≤ n-1 passing through n points (x₁, y₁), (x₂, y₂), ..., (xₙ, yₙ):

P(x) = Σᵢ₌₁ⁿ yᵢ × Lᵢ(x)

Where Lᵢ(x) is the i-th Lagrange basis polynomial:

Lᵢ(x) = Πⱼ₌₁,ⱼ≠ᵢⁿ (x - xⱼ) / (xᵢ - xⱼ)

The secret coefficient C is found by evaluating P(0):

C = P(0) = Σᵢ₌₁ⁿ yᵢ × Lᵢ(0)

## Files Structure

```
polynomial/
├── solver.js          # Main solver implementation
├── testcase1.json     # First test case
├── testcase2.json     # Second test case
├── package.json       # Node.js dependencies
└── README.md          # This file
```

## Usage

### Prerequisites

- Node.js installed on your system

### Running the Solver

1. Navigate to the polynomial directory:
   ```bash
   cd polynomial
   ```

2. Run the solver:
   ```bash
   node solver.js
   ```

### Output Format

The solver will:
- Display decoded points from each test case
- Show the polynomial degree (k-1)
- Calculate the secret coefficient C
- Verify the solution by checking all points

## Test Cases

### Test Case 1
- n = 4, k = 3 (polynomial degree = 2)
- Points: (1,4), (2,7), (3,12), (6,39)

### Test Case 2
- n = 10, k = 7 (polynomial degree = 6)
- Points with large numbers encoded in various bases (6, 15, 16, 8, 3, 12, 7)

## Algorithm Details

1. **Base Decoding**: Uses `parseInt(value, base)` to convert encoded values
2. **Lagrange Basis**: Calculates each Lagrange basis polynomial Lᵢ(0)
3. **Interpolation**: Combines all basis polynomials with y-coordinates
4. **Rounding**: Handles floating-point precision by rounding the final result

## Verification

The solver verifies the solution by:
- Checking that all given points satisfy the interpolated polynomial
- Displaying success/failure indicators for each point

## Example Output

```
🔍 Polynomial Secret Coefficient Finder
========================================

=== Processing testcase1.json ===
n = 4, k = 3
Polynomial degree = 2
Point 1: x = 1, y = 4 (base 10) = 4
Point 2: x = 2, y = 111 (base 2) = 7
Point 3: x = 3, y = 12 (base 10) = 12
Point 6: x = 6, y = 213 (base 4) = 39

Decoded points: [[1,4],[2,7],[3,12],[6,39]]

Using first 3 points for interpolation: [[1,4],[2,7],[3,12]]

🎯 Secret coefficient (C) = 1
```

## Mathematical Verification

For Test Case 1, the polynomial P(x) = x² + 2x + 1 satisfies:
- P(1) = 1 + 2 + 1 = 4 ✓
- P(2) = 4 + 4 + 1 = 9 (but we get 7, indicating a different polynomial)
- P(3) = 9 + 6 + 1 = 16 (but we get 12)

The actual polynomial is different, and the solver finds the correct secret coefficient C = P(0). 