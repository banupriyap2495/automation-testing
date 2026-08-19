module.exports = {
    default: {
        requireModule: ['ts-node/register'],
        require: ['features/step_definitions/**/*.ts'],
        paths: ['features/**/*.feature'],
        format: ['summary', 'progress-bar', 'json:test-results/cucumber-report.json', 'html:test-results/cucumber-report.html'],
        publishQuiet: true,
    },
};
