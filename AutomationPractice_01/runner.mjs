import { writeFile } from 'node:fs/promises';
import { analyzeResults } from './analyzer.mjs';

function runTest(name, duration, shouldPass, shouldThrow) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldThrow) {
                reject(new Error('Execution failed'));
            } else {
                resolve({
                    name,
                    status: shouldPass ? 'passed' : 'failed',
                    duration
                });
            }
        }, duration);
    });
}

async function runWithRetry(test, maxRetries) {
    let attempts = 0;
    while (attempts <= maxRetries) {
        try {
            const result = await runTest(test.name, test.duration, test.shouldPass, test.shouldThrow);
            return result;
        }
        catch (error) {
            attempts++;
            if (attempts > maxRetries) {
                throw error;
            }
        }
    }
}

console.time('Execution');

const tests = [
    { name: 'Login', duration: 1000, shouldPass: true, shouldThrow: false },
    { name: 'Checkout', duration: 2000, shouldPass: false, shouldThrow: false },
    { name: 'Inventory', duration: 800, shouldPass: true, shouldThrow: true },
    { name: 'Logout', duration: 1500, shouldPass: true, shouldThrow: false }
];

const promises = tests.map(test => runWithRetry(test, 2));

const results = await Promise.allSettled(promises);

const normalizedTests = results.map((result, index) => {
    const test = tests[index];
    if (result.status === 'fulfilled') {
        return result.value;
    } else {
        return {
            name: test.name,
            status: 'error',
            duration: test.duration,
            error: result.reason?.message ?? 'Unknown error'            
        };
    }
});

console.timeEnd('Execution');

console.log(normalizedTests);

const summary = analyzeResults(normalizedTests);

// Export the results and the analyzer.mjs return value to a JSON file
await writeFile('test_results.json', JSON.stringify({ summary, results: normalizedTests }, null, 2));

process.exitCode = (summary.failed > 0 || summary.errors > 0) ? 1 : 0;