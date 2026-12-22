module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  watchman: false,
  roots: ['<rootDir>'],
  testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts'],
  // Ambient .d.ts files live alongside tests but are not test suites.
  testPathIgnorePatterns: ['/node_modules/', '\\.d\\.ts$'],
  transform: {
    '^.+\\.tsx?$': 'ts-jest',
    // Audio assets required by hooks resolve to their path string so tests can
    // load the hook and distinguish inhale vs exhale sources.
    '\\.(wav|mp3|m4a|aac|ogg)$': '<rootDir>/jest/wavTransformer.js',
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
  collectCoverageFrom: [
    'hooks/**/*.ts',
    'lib/**/*.ts',
    '!**/*.d.ts',
  ],
};

