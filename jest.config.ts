import { createDefaultPreset } from 'ts-jest';

const tsJestPreset = createDefaultPreset();

export default {
  ...tsJestPreset,
  testEnvironment: 'node',
  extensionsToTreatAsEsm: ['.ts', '.tsx'],
  clearMocks: true,
  preset: 'ts-jest/presets/default-esm', // Mudança aqui
  transform: {
    '^.+\\.ts?$': [
      'ts-jest',
      {
        useESM: true,
      },
    ],
  },
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
    '^@/app/db/prisma$': '<rootDir>/src/app/db/prisma.ts'
  }
};