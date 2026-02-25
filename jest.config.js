module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    testMatch: ['<rootDir>/backend/__test__/**/*.test.ts'],
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/backend/$1',
    },
    transform: {
        '^.+\\.tsx?$': ['ts-jest', {
            tsconfig: 'tsconfig.json'
        }],
    },
};
