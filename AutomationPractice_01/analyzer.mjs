export function analyzeResults(results) {
    let passed = 0;
    let failed = 0;
    let skipped = 0;
    let errors = 0;
    let totalDuration = 0;

    const failedTests = [];

    let slowestTest = null;

    for (const result of results) {
        // We skip the skipped tests
        if (result.status === 'skipped') {
            skipped++;
            continue;
        }
        // Assign slowest test as quick as possible
        if (slowestTest === null || result.duration > slowestTest.duration) {
            slowestTest = result;
        }
        totalDuration += result.duration;
        switch (result.status) {
            case 'passed':
                passed++;
                break;
            case 'failed':
                failed++;
                failedTests.push(result.name);
                break;
            case 'error':
                errors++;
                break;
            default:
                throw new Error(`Unknown test status: ${result.status}`);
        }
    }

    const executed = passed + failed + errors; // Only count executed tests for pass rate and average duration

    const averageDuration = executed > 0 ? totalDuration / executed : 0;

    const passRate = executed > 0 ? (passed / executed) * 100 : 0;

    return {
        total: results.length,
        passed,
        failed,
        skipped,
        errors,
        passRate,
        averageDuration,
        totalDuration,
        failedTests,
        slowestTest: slowestTest?.name ?? null
    };
}