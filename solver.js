const fs = require('fs');

/**
 * Decode a value from a given base to decimal
 * @param {string} value - The value to decode
 * @param {number} base - The base of the value
 * @returns {number} - The decoded decimal value
 */
function decodeValue(value, base) {
    return parseInt(value, parseInt(base));
}

/**
 * Calculate the Lagrange basis polynomial for a given point
 * @param {number} x - The x-coordinate to evaluate at
 * @param {Array} xCoords - Array of x-coordinates
 * @param {number} j - Index of the current point
 * @returns {number} - The value of the Lagrange basis polynomial
 */
function lagrangeBasis(x, xCoords, j) {
    let numerator = 1;
    let denominator = 1;
    
    for (let i = 0; i < xCoords.length; i++) {
        if (i !== j) {
            numerator *= (x - xCoords[i]);
            denominator *= (xCoords[j] - xCoords[i]);
        }
    }
    
    return numerator / denominator;
}

/**
 * Perform Lagrange interpolation to find the polynomial value at x=0
 * @param {Array} points - Array of [x, y] coordinate pairs
 * @returns {number} - The interpolated value at x=0 (the secret coefficient)
 */
function lagrangeInterpolation(points) {
    const xCoords = points.map(p => p[0]);
    const yCoords = points.map(p => p[1]);
    
    let result = 0;
    
    for (let j = 0; j < points.length; j++) {
        const basis = lagrangeBasis(0, xCoords, j);
        result += yCoords[j] * basis;
    }
    
    return Math.round(result); // Round to handle floating point precision
}

/**
 * Process a test case and find the secret coefficient
 * @param {string} filename - The JSON file to process
 */
function processTestCase(filename) {
    try {
        console.log(`\n=== Processing ${filename} ===`);
        
        // Read and parse the JSON file
        const data = JSON.parse(fs.readFileSync(filename, 'utf8'));
        
        const n = data.keys.n;
        const k = data.keys.k;
        
        console.log(`n = ${n}, k = ${k}`);
        console.log(`Polynomial degree = ${k - 1}`);
        
        // Extract and decode the points
        const points = [];
        
        for (let i = 1; i <= n; i++) {
            if (data[i.toString()]) {
                const x = parseInt(i);
                const base = data[i.toString()].base;
                const value = data[i.toString()].value;
                const y = decodeValue(value, base);
                
                points.push([x, y]);
                console.log(`Point ${i}: x = ${x}, y = ${value} (base ${base}) = ${y}`);
            }
        }
        
        console.log(`\nDecoded points: ${JSON.stringify(points)}`);
        
        // Use only the first k points for interpolation (minimum required)
        const interpolationPoints = points.slice(0, k);
        console.log(`\nUsing first ${k} points for interpolation: ${JSON.stringify(interpolationPoints)}`);
        
        // Perform Lagrange interpolation to find the secret coefficient
        const secret = lagrangeInterpolation(interpolationPoints);
        
        console.log(`\n🎯 Secret coefficient (C) = ${secret}`);
        
        // Verify by checking if all points satisfy the polynomial
        console.log(`\nVerification:`);
        for (let i = 0; i < points.length; i++) {
            const [x, y] = points[i];
            const interpolatedY = lagrangeInterpolation(interpolationPoints.map((_, idx) => 
                idx < k ? interpolationPoints[idx] : [x, 0]
            ));
            console.log(`Point (${x}, ${y}): ${y === interpolatedY ? '✅' : '❌'} (interpolated: ${interpolatedY})`);
        }
        
        return secret;
        
    } catch (error) {
        console.error(`Error processing ${filename}:`, error.message);
        return null;
    }
}

/**
 * Main function to run the solver
 */
function main() {
    console.log("🔍 Polynomial Secret Coefficient Finder");
    console.log("========================================");
    
    // Process both test cases
    const testCases = ['testcase1.json', 'testcase2.json'];
    
    for (const testCase of testCases) {
        const secret = processTestCase(testCase);
        if (secret !== null) {
            console.log(`\n📋 Result for ${testCase}: Secret = ${secret}`);
        }
    }
    
    console.log("\n✨ All test cases processed!");
}

// Run the solver
if (require.main === module) {
    main();
}

module.exports = {
    decodeValue,
    lagrangeInterpolation,
    processTestCase
}; 