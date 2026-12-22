import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeResults } from './analyzer.mjs';

test('Empty results return zero metrics', () => {
    const report = analyzeResults([]);

    assert.equal(report.total, 0);
    assert.equal(report.passRate, 0);
    assert.equal(report.averageDuration, 0);
    assert.equal(report.slowestTest, null);
});

test('Skipped tests do not affect execution metrics', () => {
    // Arrange
    const results = [
        { name: 'Login', status: 'passed', duration: 100 },
        { name: 'Logout', status: 'failed', duration: 300 },
        { name: 'Checkout', status: 'skipped', duration: 900 }
    ];

    // Act
    const report = analyzeResults(results);

    // Assert
    const expected = {
        total: 3,
        passed: 1,
        failed: 1,
        skipped: 1,
        errors: 0,
        passRate: 50,
        averageDuration: 200,
        totalDuration: 400,
        failedTests: ['Logout'],
        slowestTest: 'Logout'
    };

    assert.deepEqual(report, expected);
});

test('Execution errors count as unsuccessful executions', () => {
    // Arrange
    const results = [
        { name: 'Login', status: 'passed', duration: 100 },
        { name: 'Checkout', status: 'failed', duration: 200 },
        { name: 'Inventory', status: 'error', duration: 300 },
        { name: 'Logout', status: 'skipped', duration: 400 }
    ]

    // Act
    const report = analyzeResults(results);

    // Assert
    const expected = {
        total: 4,
        passed: 1,
        failed: 1,
        skipped: 1,
        errors: 1,
        passRate: (1 / 3) * 100, // Only passed and failed count
        totalDuration: 600,
        averageDuration: 200,
        failedTests: ['Checkout'],
        slowestTest: 'Inventory'
    };

    assert.deepEqual(report, expected);
});


const cases = [
    { statuses: ['passed'], expected: 100 },
    { statuses: ['failed'], expected: 0 },
    { statuses: ['passed', 'failed'], expected: 50 },
    { statuses: ['skipped', 'passed'], expected: 100 },
    { statuses: ['skipped', 'skipped'], expected: 0 }
];

for (const { statuses, expected } of cases) {
    test(`Pass rate for ${statuses.join(', ')} is ${expected}%`, () => {

        // Arrange
        const results = statuses.map((status, index) => ({
            name: `Test ${index + 1}`,
            status,
            duration: 100 * (index + 1)
        }));

        // Act
        const report = analyzeResults(results);

        // Assert
        assert.equal(report.passRate, expected);
    });
}